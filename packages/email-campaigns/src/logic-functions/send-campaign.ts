import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SEND_CAMPAIGN_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type SendCampaignPayload = {
  campaignId?: string;
  selectedEmails?: string[];
  name?: string;
  subject?: string;
  htmlTemplate?: string;
  fromName?: string;
  fromEmail?: string;
  senderEmail?: string;
  recipientSource?: string;
};

// Route through port 3002 (Docker host) — logic functions can't reach external internet directly
const SEND_GRAPH_URL = 'http://172.17.0.1:3002/send-graph';

const GRAPH_CONFIG = {
  tenantId: '4d697dcb-0842-41ce-aaea-f39a3bb49a4e',
  clientId: 'a6209bed-47d1-43df-b37e-5dc6d40b8742',
  clientSecret: 'UoW8Q~M.JP6et7VJNR_fWzCbd6KLE64KAHCg3bGM',
  senderEmail: 'likhith@cocoleviotest.onmicrosoft.com',
};

async function sendViaProxy(
  to: string,
  subject: string,
  html: string,
  fromName: string,
  graphConfig = GRAPH_CONFIG,
): Promise<void> {
  const res = await fetch(SEND_GRAPH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, subject, html, fromName, ...graphConfig }),
  });

  const json = (await res.json()) as { success: boolean; error?: string };
  if (!json.success) throw new Error(json.error ?? res.statusText);
}

function personalize(template: string, data: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] ?? '');
}

function toHtml(text: string): string {
  const style = 'font-size:15px;color:#333;line-height:1.8;margin:0 0 12px;padding:0;';
  return (text || '')
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map((p) => `<p style="${style}">${p.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const handler = async (event: RoutePayload<SendCampaignPayload>) => {
  const body = event.body ?? {};
  const client = new CoreApiClient();

  // Use body data directly — UI sends everything we need
  const htmlTemplate = body.htmlTemplate || '';
  const subject = body.subject || 'No Subject';
  const fromName = body.fromName || 'Cocolevio';
  const campaignName = body.name || 'Campaign';
  const recipientSource = body.recipientSource || 'people';
  const campaignId = body.campaignId || '';
  const graphConfig = { ...GRAPH_CONFIG, ...(body.senderEmail ? { senderEmail: body.senderEmail } : {}) };

  // Fetch recipients from CRM
  type Recipient = { email: string; firstName: string; lastName: string; companyName: string; coldEmailMessage?: string };
  let allRecipients: Recipient[] = [];

  if (recipientSource === 'companies') {
    const basic = await client.query({
      companies: {
        __args: { first: 500 },
        edges: { node: { id: true, name: true, companyEmail: true } },
      },
    });
    let customMap: Record<string, Record<string, string>> = {};
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const customResult = await (client.query as any)({
        companies: {
          __args: { first: 500 },
          edges: { node: { id: true, coldEmailMessage: true, linkedinMessage: true } },
        },
      });
      for (const edge of (customResult?.companies?.edges ?? []) as Array<{ node: Record<string, unknown> }>) {
        const n = edge.node;
        customMap[String(n.id ?? '')] = {
          coldEmailMessage: String(n.coldEmailMessage ?? ''),
          linkedinMessage: String(n.linkedinMessage ?? ''),
        };
      }
    } catch { /* custom fields not available */ }

    const edges = (basic?.companies?.edges ?? []) as Array<{ node: Record<string, unknown> }>;
    for (const { node } of edges) {
      const email = String(node.companyEmail ?? '');
      if (!email || email === 'null') continue;
      const id = String(node.id ?? '');
      allRecipients.push({
        email,
        firstName: '',
        lastName: '',
        companyName: String(node.name ?? ''),
        coldEmailMessage: customMap[id]?.coldEmailMessage ?? '',
      });
    }
  } else {
    const result = await client.query({
      people: {
        __args: { first: 500 },
        edges: { node: { id: true, name: { firstName: true, lastName: true }, emails: { primaryEmail: true } } },
      },
    });
    const edges = (result?.people?.edges ?? []) as Array<{ node: Record<string, unknown> }>;
    for (const { node } of edges) {
      const emails = node.emails as Record<string, string> | undefined;
      const email = emails?.primaryEmail ?? '';
      if (!email || email === 'null') continue;
      const name = node.name as Record<string, string> | undefined;
      allRecipients.push({
        email,
        firstName: String(name?.firstName ?? ''),
        lastName: String(name?.lastName ?? ''),
        companyName: '',
      });
    }
  }

  const selectedEmails = body.selectedEmails;
  const recipients = selectedEmails && selectedEmails.length > 0
    ? allRecipients.filter((r) => selectedEmails.includes(r.email))
    : allRecipients;

  let sentCount = 0;
  let failedCount = 0;

  for (const recipient of recipients) {
    const personalizedHtml = personalize(htmlTemplate, {
      firstName: recipient.firstName,
      lastName: recipient.lastName,
      companyName: recipient.companyName,
      name: recipient.companyName,
      email: recipient.email,
      coldEmailMessage: toHtml(recipient.coldEmailMessage ?? ''),
    });

    const recipientName = (`${recipient.firstName} ${recipient.lastName}`.trim()) || recipient.companyName || recipient.email;
    try {
      await sendViaProxy(recipient.email, subject, personalizedHtml, fromName, graphConfig);
      sentCount++;
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (client.mutation as any)({
          createCampaignLog: {
            __args: {
              data: {
                recipientEmail: recipient.email,
                recipientName,
                senderEmail: graphConfig.senderEmail,
                subject,
                campaignName,
                status: 'SENT',
                sentAt: new Date().toISOString(),
                error: '',
              },
            },
            id: true,
          },
        });
      } catch { /* log failure should not break campaign */ }
    } catch (err) {
      failedCount++;
      const errMsg = err instanceof Error ? err.message : String(err);
      console.error(`[send-campaign] Failed for ${recipient.email}:`, errMsg);
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (client.mutation as any)({
          createCampaignLog: {
            __args: {
              data: {
                recipientEmail: recipient.email,
                recipientName,
                senderEmail: graphConfig.senderEmail,
                subject,
                campaignName,
                status: 'FAILED',
                sentAt: new Date().toISOString(),
                error: errMsg,
              },
            },
            id: true,
          },
        });
      } catch { /* log failure should not break campaign */ }
    }

    // Rate limit: avoid Graph API throttling
    await sleep(500);
  }

  if (campaignId) {
    try {
      await client.mutation({
        updateEmailCampaign: {
          __args: {
            id: campaignId,
            data: {
              sentCount, failedCount,
              recipientCount: recipients.length,
              status: failedCount === recipients.length ? 'FAILED' : 'SENT',
              sentAt: new Date().toISOString(),
            },
          },
          id: true,
        },
      });
    } catch (e) {
      console.error('[send-campaign] Failed to update campaign:', e);
    }
  }

  return {
    success: true,
    sentCount,
    failedCount,
    totalRecipients: recipients.length,
    status: failedCount === recipients.length ? 'FAILED' : 'SENT',
  };
};

export default defineLogicFunction({
  universalIdentifier: SEND_CAMPAIGN_LF_IDENTIFIER,
  name: 'send-campaign',
  description: 'Sends email campaign via Microsoft Graph API',
  timeoutSeconds: 600,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/send-campaign',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
