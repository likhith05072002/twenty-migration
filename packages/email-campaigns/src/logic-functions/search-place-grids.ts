import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SEARCH_PLACE_GRIDS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const OPENROUTER_API_KEY =
  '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

type Payload = {
  query: string;
  gridIds?: string[];
  limit?: number;
};

type BusinessResult = {
  name?: string;
  address?: string;
  website?: string;
  phone?: string;
  categories?: string;
  rating?: number;
  reviews?: number;
};

const handler = async (event: RoutePayload<Payload>) => {
  const body = event.body ?? {};
  const query = body.query;
  // Force limit to a number — debug what actually arrives
  const rawLimit = body.limit;
  const limit = typeof rawLimit === 'number' && rawLimit > 0 ? rawLimit : 20;

  if (!query?.trim()) return { success: false, error: 'query is required' };

  const client = new CoreApiClient();

  // Fetch existing leads for dedup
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

  // Ask for more than needed to account for duplicates
  const searchLimit = Math.min(limit, 60);
  const askFor = Math.min(searchLimit * 2, 60);

  // Build exclusion list from existing leads
  const excludeList = [...existingNames].slice(0, 50).join(', ');
  const excludeClause = excludeList
    ? `\nDo NOT include any of these companies (already in our database): ${excludeList}`
    : '';

  const prompt = `Find exactly ${askFor} real, currently operating ${query} businesses.
${excludeClause}

IMPORTANT: You MUST include the company website URL for every single entry. Search for their website if needed.

Return ONLY a valid JSON array (no markdown, no explanation) of exactly ${askFor} companies:
[{"name":"Company Name","address":"Full street address","website":"https://their-actual-website.com","phone":"+1-555-0100","categories":"IT services, consulting","rating":4.5,"reviews":120}]

Rules:
- EVERY entry MUST have a "website" field with the company's actual website URL
- Search for the company website — do NOT skip it, do NOT leave it empty
- Only include REAL businesses you can verify exist
- Each entry must have: name, address, AND website (all three required)
- website must be the company's own domain (not LinkedIn/Facebook/Google Maps)
- rating = Google rating (0-5) if known, omit if unknown
- reviews = Google review count if known, omit if unknown`;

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
      const data = (await resp.json()) as {
        choices: Array<{ message: { content: string } }>;
      };
      let raw = data.choices?.[0]?.message?.content?.trim() ?? '[]';

      // Strip markdown fences
      if (raw.includes('```json'))
        raw = raw.split('```json')[1].split('```')[0].trim();
      else if (raw.includes('```'))
        raw = raw.split('```')[1].split('```')[0].trim();

      // Extract JSON array
      const arrMatch = raw.match(/\[[\s\S]*\]/);
      if (arrMatch) raw = arrMatch[0];

      const parsed = JSON.parse(raw) as BusinessResult[];
      if (Array.isArray(parsed)) businesses = parsed.slice(0, searchLimit);
    }
  } catch {
    businesses = [];
  }

  if (businesses.length === 0) {
    return {
      success: true,
      newCount: 0,
      totalFound: 0,
      message: `No results found for "${query}"`,
    };
  }

  // Extract city from query or first result
  const cityMatch = query.match(/in\s+(.+)$/i);
  const cityName = cityMatch ? cityMatch[1].trim() : 'Unknown';

  // Create leads — stop at exactly searchLimit NEW leads
  const newLeads: Record<string, unknown>[] = [];
  let idx = 0;

  for (const biz of businesses) {
    if (newLeads.length >= searchLimit) break;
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
              googlePlaceId: `perplexity_${cityName.replace(/\s/g, '_')}_${idx++}_${Date.now()}`,
              searchQuery: query.trim(),
              cityName,
              categories: biz.categories ?? '',
              status: 'PENDING',
              pushedToLeads: false,
              rating: biz.rating ?? 0,
              reviewCount: biz.reviews ?? 0,
              googleMapsUrl: '',
            },
          },
          id: true,
          name: true,
          status: true,
        },
      });

      if (created?.createGooglePlaceLead) {
        existingNames.add(nameKey);
        newLeads.push(created.createGooglePlaceLead);
      }
    } catch {
      // skip duplicates
    }
  }

  return {
    success: true,
    newCount: newLeads.length,
    totalFound: businesses.length,
    gridsSearched: 0,
    message: `${newLeads.length} new leads added (${businesses.length - newLeads.length} duplicates skipped)`,
  };
};

export default defineLogicFunction({
  universalIdentifier: SEARCH_PLACE_GRIDS_LF_IDENTIFIER,
  name: 'search-place-grids',
  description: 'Search for businesses using Perplexity AI web search',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/places/search-grids',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
