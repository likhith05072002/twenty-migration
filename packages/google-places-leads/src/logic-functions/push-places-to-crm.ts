import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { PUSH_PLACES_TO_CRM_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = { minScore?: number };

type PlaceLead = {
  id: string;
  name: string;
  businessAddress: string;
  website?: string;
  pitch?: string;
  opportunityScore: number;
  recommendedSolution?: string;
  replacesSaas?: string;
  cityName?: string;
};

const handler = async (event: RoutePayload<Payload>) => {
  const { minScore = 60 } = event.body ?? {};
  const client = new CoreApiClient();

  // 1. Find or create "google-places" lead list group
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

  let groupId: string | undefined;
  let groupName = 'google-places';

  const existing = groups.find((g: { id: string; name: string }) =>
    g.name.toLowerCase().includes('google'),
  );

  if (existing) {
    groupId = existing.id;
    groupName = existing.name;
  } else {
    // Create the group
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const created = await (client.mutation as any)({
      createLeadList: {
        __args: { data: { name: 'google-places', description: 'Leads from Google Places scraper' } },
        id: true,
        name: true,
      },
    });
    groupId = created?.createLeadList?.id;
    groupName = created?.createLeadList?.name ?? 'google-places';
  }

  if (!groupId) {
    return { success: false, error: 'Could not find or create google-places lead group' };
  }

  // 2. Fetch ANALYZED, not-pushed leads with score >= minScore
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const leadsResult = await (client.query as any)({
    googlePlaceLeads: {
      __args: {
        first: 200,
        filter: {
          and: [
            { status: { eq: 'ANALYZED' } },
            { pushedToLeads: { eq: false } },
          ],
        },
        orderBy: { opportunityScore: 'DescNullsLast' },
      },
      edges: {
        node: {
          id: true,
          name: true,
          businessAddress: true,
          website: true,
          pitch: true,
          opportunityScore: true,
          recommendedSolution: true,
          replacesSaas: true,
          cityName: true,
        },
      },
    },
  });

  const allLeads: PlaceLead[] = (leadsResult?.googlePlaceLeads?.edges ?? []).map(
    (e: { node: PlaceLead }) => e.node,
  );

  const toPush = allLeads.filter((l) => (l.opportunityScore ?? 0) >= minScore);

  if (toPush.length === 0) {
    return {
      success: true,
      pushed: 0,
      groupName,
      message: `No analyzed leads with score ≥ ${minScore} to push.`,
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
              url: lead.website ?? `https://www.google.com/search?q=${encodeURIComponent(lead.name)}`,
              category: 'COCOLEVIO',
              status: 'VERIFIED',
              intent: lead.pitch ?? `${lead.recommendedSolution ?? 'CRM'} opportunity — replaces ${lead.replacesSaas ?? 'SaaS'} — Score: ${lead.opportunityScore}`,
              foundDate: today,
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
        updateGooglePlaceLead: {
          __args: { id: lead.id, data: { pushedToLeads: true, status: 'PUSHED' } },
          id: true,
          pushedToLeads: true,
        },
      });

      pushedCount++;
    } catch {
      // Skip errors, continue
    }
  }

  return {
    success: true,
    pushed: pushedCount,
    total: toPush.length,
    groupName,
    message: `Pushed ${pushedCount} leads (score ≥ ${minScore}) to the "${groupName}" group.`,
  };
};

export default defineLogicFunction({
  universalIdentifier: PUSH_PLACES_TO_CRM_LF_IDENTIFIER,
  name: 'push-places-to-crm',
  description: 'Push high-scoring Google Place leads into the CRM Leads section',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/places/push-to-crm',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
