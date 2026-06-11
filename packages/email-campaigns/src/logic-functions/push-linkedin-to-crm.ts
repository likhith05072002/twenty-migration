import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { PUSH_LINKEDIN_TO_CRM_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = { leadListId?: string };
type LinkedinLeadRecord = {
  id: string;
  url: string;
  category: string;
  intent: string;
  foundDate: string;
};

const handler = async (event: RoutePayload<Payload>) => {
  const { leadListId } = event.body ?? {};
  const client = new CoreApiClient();

  // 1. Find the "linkedin" lead list group (by provided ID or by name)
  let groupId = leadListId;
  let groupName = 'linkedin';

  if (!groupId) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const listsResult = await (client.query as any)({
      leadLists: {
        __args: { first: 100 },
        edges: { node: { id: true, name: true } },
      },
    });
    const groups = (listsResult?.leadLists?.edges ?? []).map(
      (e: { node: { id: string; name: string } }) => e.node,
    );

    // Find "linkedin" group (case-insensitive)
    const match = groups.find((g: { id: string; name: string }) =>
      g.name.toLowerCase().includes('linkedin'),
    );

    if (!match) {
      return {
        success: false,
        error: 'No "linkedin" lead group found. Please create a group named "linkedin" in the Leads section first.',
      };
    }
    groupId = match.id;
    groupName = match.name;
  }

  // 2. Fetch VALID, not-yet-pushed LinkedIn leads
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const leadsResult = await (client.query as any)({
    linkedinLeads: {
      __args: {
        first: 500,
        filter: { and: [{ status: { eq: 'VALID' } }, { pushed: { eq: false } }] },
      },
      edges: {
        node: {
          id: true,
          url: true,
          category: true,
          intent: true,
          foundDate: true,
        },
      },
    },
  });

  const toPush: LinkedinLeadRecord[] = (leadsResult?.linkedinLeads?.edges ?? []).map(
    (e: { node: LinkedinLeadRecord }) => e.node,
  );

  if (toPush.length === 0) {
    return {
      success: true,
      pushed: 0,
      groupName,
      message: 'No valid, unpushed leads to push.',
    };
  }

  const today = new Date().toISOString().slice(0, 10);
  let pushedCount = 0;

  for (const lead of toPush) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (client.mutation as any)({
        createLead: {
          __args: {
            data: {
              url: lead.url,
              category: lead.category ?? '',
              status: 'VERIFIED',
              intent: lead.intent ?? '',
              foundDate: lead.foundDate ?? today,
              leadListId: groupId,
            },
          },
          id: true,
          url: true,
        },
      });

      // Mark as pushed
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (client.mutation as any)({
        updateLinkedinLead: {
          __args: { id: lead.id, data: { pushed: true } },
          id: true,
          pushed: true,
        },
      });

      pushedCount++;
    } catch {
      // Skip duplicates / errors silently, continue with next
    }
  }

  return {
    success: true,
    pushed: pushedCount,
    total: toPush.length,
    groupName,
    message: `Pushed ${pushedCount} leads to the "${groupName}" group.`,
  };
};

export default defineLogicFunction({
  universalIdentifier: PUSH_LINKEDIN_TO_CRM_LF_IDENTIFIER,
  name: 'push-linkedin-to-crm',
  description: 'Push validated LinkedIn leads into the linkedin lead group in Twenty CRM',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/linkedin-leads/push',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
