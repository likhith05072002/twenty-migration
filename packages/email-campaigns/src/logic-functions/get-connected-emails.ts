import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_CONNECTED_EMAILS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type GetConnectedEmailsPayload = {
  includeInactive?: boolean;
};

const handler = async (event: RoutePayload<GetConnectedEmailsPayload>) => {
  const { includeInactive } = event.body ?? {};
  const client = new CoreApiClient();

  const result = await client.query({
    connectedEmails: {
      __args: { first: 100 },
      edges: {
        node: {
          id: true,
          accountName: true,
          emailAddress: true,
          smtpHost: true,
          smtpPort: true,
          smtpUser: true,
          smtpPass: true,
          imapHost: true,
          imapPort: true,
          provider: true,
          isActive: true,
        },
      },
    },
  });

  const allAccounts = (result?.connectedEmails?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => e.node,
  );

  const accounts = includeInactive
    ? allAccounts
    : allAccounts.filter((a) => a.isActive);

  return { accounts };
};

export default defineLogicFunction({
  universalIdentifier: GET_CONNECTED_EMAILS_LF_IDENTIFIER,
  name: 'get-connected-emails',
  description: 'Returns all connected email accounts. Pass includeInactive=true to include disabled accounts.',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/get-connected-emails',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
