import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SAVE_CAMPAIGN_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type SaveCampaignPayload = {
  id?: string;
  name: string;
  subject: string;
  htmlTemplate: string;
  fromName?: string;
  fromEmail?: string;
  recipientSource?: string;
  recipientCount?: number;
};

const handler = async (event: RoutePayload<SaveCampaignPayload>) => {
  const body = event.body ?? {};
  const client2 = new CoreApiClient();

  // Handle connected email CRUD
  if ((body as Record<string, unknown>).connectedEmailMode === true) {
    const b = body as Record<string, unknown>;
    if (b.action === 'delete' && b.id) {
      await client2.mutation({ deleteConnectedEmail: { __args: { id: String(b.id) }, id: true } });
      return { success: true, action: 'deleted' };
    }
    const data: Record<string, unknown> = {
      accountName: b.accountName ?? '',
      emailAddress: b.emailAddress ?? '',
      smtpHost: b.smtpHost ?? 'smtp.gmail.com',
      smtpPort: Number(b.smtpPort ?? 587),
      smtpUser: b.smtpUser ?? b.emailAddress ?? '',
      smtpPass: b.smtpPass ?? '',
      imapHost: b.imapHost ?? 'imap.gmail.com',
      imapPort: Number(b.imapPort ?? 993),
      provider: b.provider ?? 'GMAIL',
      isActive: b.isActive !== undefined ? Boolean(b.isActive) : true,
    };
    if (b.id) {
      await client2.mutation({ updateConnectedEmail: { __args: { id: String(b.id), data }, id: true } });
      return { success: true, action: 'updated' };
    }
    const created = await client2.mutation({ createConnectedEmail: { __args: { data }, id: true } });
    return { success: true, action: 'created', id: (created as Record<string, Record<string, unknown>>)?.createConnectedEmail?.id };
  }

  const {
    id,
    name,
    subject,
    htmlTemplate,
    fromName,
    fromEmail,
    recipientSource,
    recipientCount,
  } = event.body ?? {};

  if (!name || !subject) {
    throw new Error('Campaign name and subject are required.');
  }

  const client = new CoreApiClient();

  const campaignData: Record<string, unknown> = {
    name,
    subject,
    htmlTemplate: htmlTemplate ?? '',
    fromName: fromName ?? process.env.DEFAULT_FROM_NAME ?? '',
    fromEmail: fromEmail ?? process.env.DEFAULT_FROM_EMAIL ?? '',
    recipientSource: recipientSource ?? 'people',
    recipientCount: recipientCount ?? 0,
    status: 'DRAFT',
  };

  if (id) {
    await client.mutation({
      updateEmailCampaign: {
        __args: { id, data: campaignData },
        id: true,
      },
    });
    return { success: true, campaignId: id, action: 'updated' };
  }

  const created = await client.mutation({
    createEmailCampaign: {
      __args: { data: campaignData },
      id: true,
    },
  });
  const campaignId = created?.createEmailCampaign?.id ?? null;

  return { success: true, campaignId, action: 'created' };
};

export default defineLogicFunction({
  universalIdentifier: SAVE_CAMPAIGN_LF_IDENTIFIER,
  name: 'save-campaign',
  description:
    'Creates or updates an email campaign record. Pass an id to update, omit to create.',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/save-campaign',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
