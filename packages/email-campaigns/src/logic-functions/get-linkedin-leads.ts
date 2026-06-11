import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_LINKEDIN_LEADS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = { status?: string; category?: string };

const handler = async (event: RoutePayload<Payload>) => {
  const { status, category } = event.body ?? {};
  const client = new CoreApiClient();

  // Build filter
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filter: Record<string, any> = {};
  if (status) filter.status = { eq: status };
  if (category) filter.category = { eq: category };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.query as any)({
    linkedinLeads: {
      __args: {
        first: 500,
        orderBy: { createdAt: 'DescNullsLast' },
        ...(Object.keys(filter).length > 0 ? { filter } : {}),
      },
      edges: {
        node: {
          id: true,
          url: true,
          snippet: true,
          foundDate: true,
          status: true,
          intent: true,
          category: true,
          pushed: true,
          createdAt: true,
        },
      },
    },
  });

  const leads = (result?.linkedinLeads?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => e.node,
  );

  // Compute stats
  const total = leads.length;
  const valid = leads.filter((l: { status: string }) => l.status === 'VALID').length;
  const pending = leads.filter((l: { status: string }) => l.status === 'PENDING').length;
  const invalid = leads.filter((l: { status: string }) => l.status === 'INVALID').length;
  const pushed = leads.filter((l: { pushed: boolean }) => l.pushed === true).length;

  const byCategory: Record<string, number> = {};
  for (const lead of leads) {
    const cat = (lead as { category: string }).category;
    if (cat) byCategory[cat] = (byCategory[cat] ?? 0) + 1;
  }

  return { leads, stats: { total, valid, pending, invalid, pushed, byCategory } };
};

export default defineLogicFunction({
  universalIdentifier: GET_LINKEDIN_LEADS_LF_IDENTIFIER,
  name: 'get-linkedin-leads',
  description: 'Fetch all LinkedIn leads with optional status/category filters',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/linkedin-leads/get',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
