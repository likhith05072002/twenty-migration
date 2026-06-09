import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { CREATE_LEAD_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = {
  groupId: string;
  url: string;
  category?: string;
  status?: string;
  intent?: string;
  foundDate?: string;
};

const handler = async (event: RoutePayload<Payload>) => {
  const { groupId, url, category = '', status = 'VERIFIED', intent = '', foundDate = '' } = event.body ?? {};
  if (!url?.trim()) return { success: false, error: 'URL is required' };

  const client = new CoreApiClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.mutation as any)({
    createLead: {
      __args: {
        data: {
          url: url.trim(),
          category,
          status: 'VERIFIED',
          intent,
          foundDate,
          leadListId: groupId,
        },
      },
      id: true,
      url: true,
      category: true,
      status: true,
      intent: true,
      foundDate: true,
    },
  });

  return { success: true, lead: result?.createLead };
};

export default defineLogicFunction({
  universalIdentifier: CREATE_LEAD_LF_IDENTIFIER,
  name: 'create-lead',
  description: 'Create a new lead in a group',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/leads/create-lead',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
