import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_LEADS_IN_GROUP_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = { groupId: string };

const handler = async (event: RoutePayload<Payload>) => {
  const { groupId } = event.body ?? {};
  if (!groupId) return { leads: [] };

  const client = new CoreApiClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.query as any)({
    leads: {
      __args: {
        first: 1000,
        filter: { leadList: { id: { eq: groupId } } },
        orderBy: { createdAt: 'AscNullsLast' },
      },
      edges: {
        node: {
          id: true,
          url: true,
          category: true,
          status: true,
          intent: true,
          foundDate: true,
          createdAt: true,
        },
      },
    },
  });

  const leads = (result?.leads?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => e.node,
  );

  return { leads };
};

export default defineLogicFunction({
  universalIdentifier: GET_LEADS_IN_GROUP_LF_IDENTIFIER,
  name: 'get-leads-in-group',
  description: 'Fetch all leads in a specific lead list group',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/leads/get-leads-in-group',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
