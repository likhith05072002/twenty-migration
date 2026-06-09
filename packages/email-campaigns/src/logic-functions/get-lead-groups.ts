import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_LEAD_GROUPS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const handler = async (_event: RoutePayload) => {
  const client = new CoreApiClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.query as any)({
    leadLists: {
      __args: { first: 100, orderBy: { createdAt: 'AscNullsLast' } },
      edges: {
        node: {
          id: true,
          name: true,
          description: true,
          color: true,
          createdAt: true,
        },
      },
    },
    leads: {
      __args: { first: 1000 },
      edges: {
        node: {
          id: true,
          leadListId: true,
        },
      },
    },
  });

  const leadCountMap: Record<string, number> = {};
  for (const { node } of (result?.leads?.edges ?? []) as Array<{ node: { id: string; leadListId: string } }>) {
    if (node.leadListId) {
      leadCountMap[node.leadListId] = (leadCountMap[node.leadListId] ?? 0) + 1;
    }
  }

  const groups = (result?.leadLists?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => ({
      id: e.node.id,
      name: e.node.name,
      description: e.node.description,
      color: e.node.color,
      leadCount: leadCountMap[e.node.id as string] ?? 0,
      createdAt: e.node.createdAt,
    }),
  );

  return { groups };
};

export default defineLogicFunction({
  universalIdentifier: GET_LEAD_GROUPS_LF_IDENTIFIER,
  name: 'get-lead-groups',
  description: 'Fetch all lead list groups with lead counts',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/leads/get-lead-groups',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
