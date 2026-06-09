import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SAVE_CONNECTED_EMAIL_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type SaveConnectedEmailPayload = {
  action?: string;
  id?: string;
  accountName?: string;
  emailAddress?: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPass?: string;
  imapHost?: string;
  imapPort?: number;
  provider?: string;
  isActive?: boolean;
};

const handler = async (event: RoutePayload<SaveConnectedEmailPayload>) => {
  const body = event.body ?? {};
  const client = new CoreApiClient();

  // Delete action
  if (body.action === 'delete' && body.id) {
    await client.mutation({
      deleteConnectedEmail: {
        __args: { id: body.id },
        id: true,
      },
    });
    return { success: true, action: 'deleted' };
  }

  const data: Record<string, unknown> = {
    accountName: body.accountName ?? '',
    emailAddress: body.emailAddress ?? '',
    smtpHost: body.smtpHost ?? 'smtp.gmail.com',
    smtpPort: body.smtpPort ?? 587,
    smtpUser: body.smtpUser ?? body.emailAddress ?? '',
    smtpPass: body.smtpPass ?? '',
    imapHost: body.imapHost ?? 'imap.gmail.com',
    imapPort: body.imapPort ?? 993,
    provider: body.provider ?? 'GMAIL',
    isActive: body.isActive !== undefined ? body.isActive : true,
  };

  if (body.id) {
    await client.mutation({
      updateConnectedEmail: {
        __args: { id: body.id, data },
        id: true,
      },
    });
    return { success: true, action: 'updated', id: body.id };
  }

  const created = await client.mutation({
    createConnectedEmail: {
      __args: { data },
      id: true,
    },
  });

  return { success: true, action: 'created', id: created?.createConnectedEmail?.id };
};

export default defineLogicFunction({
  universalIdentifier: SAVE_CONNECTED_EMAIL_LF_IDENTIFIER,
  name: 'save-connected-email',
  description: 'Creates, updates, or deletes a connected email account. Pass id to update, action=delete to delete.',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/save-connected-email',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
