import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SEARCH_PLACE_GRIDS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const OPENROUTER_API_KEY =
  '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

type Payload = { gridIds: string[]; query: string; limit?: number };

type BusinessResult = {
  name?: string;
  address?: string;
  website?: string;
  phone?: string;
  categories?: string;
};

const handler = async (event: RoutePayload<Payload>) => {
  const { gridIds, query, limit = 60 } = event.body ?? {};

  if (!gridIds?.length) return { success: false, error: 'gridIds is required' };
  if (!query?.trim()) return { success: false, error: 'query is required' };

  const client = new CoreApiClient();

  // Fetch grid records to get city name
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gridResult = await (client.query as any)({
    googlePlaceGrids: {
      __args: { first: 200, filter: { id: { in: gridIds } } },
      edges: {
        node: {
          id: true,
          gridRef: true,
          centerLat: true,
          centerLng: true,
          cityName: true,
        },
      },
    },
  });

  const grids = (gridResult?.googlePlaceGrids?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => e.node,
  ) as Array<{ id: string; gridRef: string; centerLat: number; centerLng: number; cityName: string }>;

  if (grids.length === 0) return { success: false, error: 'No grids found for the provided IDs' };

  const cityName = grids[0].cityName || 'the selected area';

  // Fetch existing leads for dedup by name
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const existingResult = await (client.query as any)({
    googlePlaceLeads: {
      __args: { first: 5000 },
      edges: { node: { name: true } },
    },
  });
  const existingNames = new Set<string>(
    (existingResult?.googlePlaceLeads?.edges ?? [])
      .map((e: { node: { name: string } }) => e.node.name?.toLowerCase().trim())
      .filter(Boolean),
  );

  // Search with Perplexity Sonar
  const searchLimit = Math.min(limit, 60);
  const prompt = `Find real, currently operating ${query} businesses located in ${cityName}.

Return ONLY a valid JSON array (no markdown fences, no explanation) of up to ${searchLimit} companies:
[{"name":"Company Name","address":"Full street address including city","website":"https://example.com","phone":"+1-555-0100","categories":"IT services, software development"}]

Rules:
- Only include real businesses with verifiable online presence
- Prioritize service companies with 10-300 employees
- Each entry must have at minimum a name and address
- website must be the company's own domain (not LinkedIn/Facebook/Google Maps)
- Omit website field if unknown rather than guessing
- Return [] if no results found`;

  let businesses: BusinessResult[] = [];

  try {
    const resp = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://twenty.cocolevio.com',
        'X-Title': 'Cocolevio Places Search',
      },
      body: JSON.stringify({
        model: 'perplexity/sonar',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4000,
        temperature: 0.1,
      }),
    });

    if (resp.ok) {
      const data = (await resp.json()) as { choices: Array<{ message: { content: string } }> };
      let raw = data.choices?.[0]?.message?.content?.trim() ?? '[]';

      // Strip markdown fences
      if (raw.includes('```json')) raw = raw.split('```json')[1].split('```')[0].trim();
      else if (raw.includes('```')) raw = raw.split('```')[1].split('```')[0].trim();

      // Extract JSON array even if there's surrounding text
      const arrMatch = raw.match(/\[[\s\S]*\]/);
      if (arrMatch) raw = arrMatch[0];

      const parsed = JSON.parse(raw) as BusinessResult[];
      if (Array.isArray(parsed)) businesses = parsed;
    }
  } catch {
    businesses = [];
  }

  const allNewLeads: Record<string, unknown>[] = [];
  let idx = 0;

  for (const biz of businesses.slice(0, searchLimit)) {
    if (!biz.name?.trim()) continue;
    const nameKey = biz.name.toLowerCase().trim();
    if (existingNames.has(nameKey)) continue;

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const created = await (client.mutation as any)({
        createGooglePlaceLead: {
          __args: {
            data: {
              name: biz.name.trim(),
              businessAddress: biz.address ?? '',
              website: biz.website ?? '',
              phone: biz.phone ?? '',
              // Use a stable synthetic ID for dedup
              googlePlaceId: `perplexity_${cityName.replace(/\s/g, '_')}_${idx++}_${Date.now()}`,
              searchQuery: query.trim(),
              cityName,
              categories: biz.categories ?? '',
              status: 'PENDING',
              pushedToLeads: false,
            },
          },
          id: true,
          name: true,
          status: true,
        },
      });

      if (created?.createGooglePlaceLead) {
        existingNames.add(nameKey);
        allNewLeads.push(created.createGooglePlaceLead);
      }
    } catch {
      // skip duplicates
    }
  }

  // Update grid statuses
  for (const grid of grids) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (client.mutation as any)({
      updateGooglePlaceGrid: {
        __args: {
          id: grid.id,
          data: { status: 'SEARCHED', placesFound: businesses.length },
        },
        id: true,
        status: true,
      },
    });
  }

  return {
    success: true,
    newCount: allNewLeads.length,
    totalFound: businesses.length,
    gridsSearched: grids.length,
    message: `Found ${businesses.length} ${query} in ${cityName} — ${allNewLeads.length} new leads added`,
  };
};

export default defineLogicFunction({
  universalIdentifier: SEARCH_PLACE_GRIDS_LF_IDENTIFIER,
  name: 'search-place-grids',
  description: 'Search for businesses using Perplexity AI (no Google Maps key needed)',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/places/search-grids',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
