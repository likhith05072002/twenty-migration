import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SAVE_DRAFT_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type SaveDraftPayload = {
  subject?: string;
  html?: string;
  fromName?: string;
  fromEmail?: string;
  senderEmail?: string;
  selectedEmails?: string[];
  recipientSource?: string;
};

// Route through port 3002 (Docker host) — logic functions can't reach external internet directly
const DRAFT_URL = 'http://172.17.0.1:3002/draft';

const GRAPH_CONFIG = {
  tenantId: '4d697dcb-0842-41ce-aaea-f39a3bb49a4e',
  clientId: 'a6209bed-47d1-43df-b37e-5dc6d40b8742',
  clientSecret: 'UoW8Q~M.JP6et7VJNR_fWzCbd6KLE64KAHCg3bGM',
  senderEmail: 'likhith@cocoleviotest.onmicrosoft.com',
};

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

function personalize(template: string, data: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] ?? '');
}

async function saveDraft(subject: string, html: string, fromName: string, toEmail?: string, graphConfig = GRAPH_CONFIG): Promise<void> {
  const res = await fetch(DRAFT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, html, fromName, toEmail, ...graphConfig }),
  });
  const json = (await res.json()) as { success: boolean; error?: string };
  if (!json.success) throw new Error(json.error ?? 'Failed to save draft');
}

const handler = async (event: RoutePayload<SaveDraftPayload>) => {
  const {
    subject = 'Draft',
    html = '',
    fromName = 'Cocolevio',
    senderEmail,
    selectedEmails = [],
    recipientSource = 'people',
  } = event.body ?? {};

  // Allow per-account override; fall back to default
  const graphConfig = { ...GRAPH_CONFIG, ...(senderEmail ? { senderEmail } : {}) };

  // If no recipients selected, save raw template as one draft
  if (selectedEmails.length === 0) {
    await saveDraft(subject, html, fromName, undefined, graphConfig);
    return { success: true, savedCount: 1 };
  }

  const client = new CoreApiClient();
  type Recipient = { email: string; firstName: string; lastName: string; companyName: string; coldEmailMessage: string };
  const recipientMap: Map<string, Recipient> = new Map();

  if (recipientSource === 'companies') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (client.query as any)({
      companies: {
        __args: { first: 500 },
        edges: { node: { id: true, name: true, companyEmail: true, coldEmailMessage: true } },
      },
    });
    for (const { node } of (result?.companies?.edges ?? []) as Array<{ node: Record<string, unknown> }>) {
      const email = String(node.companyEmail ?? '');
      if (!email || email === 'null') continue;
      recipientMap.set(email, {
        email,
        firstName: '',
        lastName: '',
        companyName: String(node.name ?? ''),
        coldEmailMessage: String(node.coldEmailMessage ?? ''),
      });
    }
  } else {
    const result = await client.query({
      people: {
        __args: { first: 500 },
        edges: { node: { name: { firstName: true, lastName: true }, emails: { primaryEmail: true } } },
      },
    });
    for (const { node } of (result?.people?.edges ?? []) as Array<{ node: Record<string, unknown> }>) {
      const emails = node.emails as Record<string, string> | undefined;
      const email = emails?.primaryEmail ?? '';
      if (!email || email === 'null') continue;
      const name = node.name as Record<string, string> | undefined;
      recipientMap.set(email, {
        email,
        firstName: String(name?.firstName ?? ''),
        lastName: String(name?.lastName ?? ''),
        companyName: '',
        coldEmailMessage: '',
      });
    }
  }

  let savedCount = 0;
  for (const email of selectedEmails) {
    const r = recipientMap.get(email);
    const personalizedHtml = r
      ? personalize(html, {
          firstName: r.firstName,
          lastName: r.lastName,
          companyName: r.companyName,
          name: r.companyName || `${r.firstName} ${r.lastName}`.trim(),
          email: r.email,
          coldEmailMessage: toHtml(r.coldEmailMessage),
        })
      : html;
    await saveDraft(subject, personalizedHtml, fromName, email, graphConfig);
    savedCount++;
  }

  return { success: true, savedCount };
};

export default defineLogicFunction({
  universalIdentifier: SAVE_DRAFT_LF_IDENTIFIER,
  name: 'save-draft',
  description: 'Saves personalized email drafts in Outlook via Microsoft Graph API',
  timeoutSeconds: 60,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/save-draft',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
