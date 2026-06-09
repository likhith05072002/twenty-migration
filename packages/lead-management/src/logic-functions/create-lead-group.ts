import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { CREATE_LEAD_GROUP_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = { name: string; description?: string; color?: string };

const handler = async (event: RoutePayload<Payload>) => {
  const { name, description = '', color = 'BLUE' } = event.body ?? {};
  if (!name?.trim()) return { success: false, error: 'Name is required' };

  const client = new CoreApiClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.mutation as any)({
    createLeadList: {
      __args: { data: { name: name.trim(), description, color } },
      id: true,
      name: true,
      color: true,
    },
  });

  return { success: true, group: result?.createLeadList };
};

export default defineLogicFunction({
  universalIdentifier: CREATE_LEAD_GROUP_LF_IDENTIFIER,
  name: 'create-lead-group',
  description: 'Create a new lead list group',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/leads/create-lead-group',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
