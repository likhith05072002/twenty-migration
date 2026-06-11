import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { SEARCH_LINKEDIN_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const OPENROUTER_API_KEY =
  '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

function extractLinkedInUrls(text: string): string[] {
  const pattern =
    /https?:\/\/(?:www\.)?linkedin\.com\/(?:posts|feed\/update|pulse|in)\/[^\s\)\]\"\'>]+/g;
  const raw = text.match(pattern) ?? [];
  const cleaned = raw.map((u) => u.replace(/[.,)\]"']+$/, ''));
  return [...new Set(cleaned)];
}

type Payload = { prompt?: string; maxResults?: number };

const DEFAULT_PROMPT = `Search the web RIGHT NOW for LinkedIn posts where people are discussing any of these topics — these are potential leads for Cocolevio, which offers open-source CRM implementation (Twenty CRM) and HubSpot migration services:

**HubSpot complaints / alternatives:**
- Saying HubSpot is too expensive or overkill for their team size
- Asking for HubSpot alternatives or cheaper CRM options
- Complaining about HubSpot pricing increases
- Actively looking to switch away from HubSpot

**Jira complaints / alternatives:**
- Saying Jira is too expensive, complex, or overkill
- Asking for Jira alternatives or simpler project management tools
- Complaining about Atlassian pricing or licensing

**Open-source / CRM evaluation:**
- People asking for open-source CRM recommendations
- Discussions about switching to open-source to save SaaS costs
- Startup founders or SMB operators evaluating CRM tools
- People mentioning Twenty CRM, ERPNext, Odoo, Monica CRM, or other open-source alternatives

I need ACTUAL LinkedIn post URLs (https://www.linkedin.com/posts/... or https://www.linkedin.com/feed/update/...).

For each post, list:
- The full LinkedIn URL
- A 1-2 sentence summary of what the post is about and why it indicates a buying intent

Find exactly 10 different LinkedIn posts. Only include real, verifiable URLs.`;

const handler = async (event: RoutePayload<Payload>) => {
  const maxResults = event.body?.maxResults ?? 10;
  let prompt = event.body?.prompt?.trim() || DEFAULT_PROMPT;
  // Replace "exactly 10" with the user's requested count
  prompt = prompt.replace(/Find exactly \d+ different/i, `Find exactly ${maxResults} different`);

  const resp = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://twenty.cocolevio.com',
      'X-Title': 'Cocolevio LinkedIn Lead Finder',
    },
    body: JSON.stringify({
      model: 'perplexity/sonar-pro-search',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.1,
    }),
  });

  if (!resp.ok) {
    const err = await resp.text();
    return { success: false, error: `Perplexity API error: ${err.slice(0, 200)}` };
  }

  const data = (await resp.json()) as {
    choices: Array<{ message: { content: string } }>;
    citations?: string[];
  };

  const content = data.choices?.[0]?.message?.content ?? '';
  const citations: string[] = data.citations ?? [];

  // Collect URLs from citations + body text
  const allUrls = new Set<string>();
  for (const c of citations) {
    if (c.toLowerCase().includes('linkedin.com')) allUrls.add(c.replace(/[.,)]+$/, ''));
  }
  for (const u of extractLinkedInUrls(content)) {
    allUrls.add(u);
  }

  const today = new Date().toISOString().slice(0, 10);
  const client = new CoreApiClient();

  // Fetch existing URLs to deduplicate
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const existing = await (client.query as any)({
    linkedinLeads: {
      __args: { first: 1000 },
      edges: { node: { url: true } },
    },
  });
  const existingUrls = new Set<string>(
    (existing?.linkedinLeads?.edges ?? []).map(
      (e: { node: { url: string } }) => e.node.url,
    ),
  );

  const newLeads: string[] = [];
  for (const url of allUrls) {
    if (existingUrls.has(url)) continue;
    if (newLeads.length >= 10) break;

    // Extract snippet: find the sentence(s) in content near this URL
    const idx = content.indexOf(url);
    const snippet =
      idx >= 0
        ? content.slice(Math.max(0, idx - 20), idx + url.length + 200).trim().slice(0, 300)
        : '';

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (client.mutation as any)({
      createLinkedinLead: {
        __args: {
          data: {
            url,
            snippet,
            foundDate: today,
            status: 'PENDING',
            pushed: false,
          },
        },
        id: true,
        url: true,
      },
    });
    newLeads.push(url);
  }

  return {
    success: true,
    content,
    totalFound: allUrls.size,
    newCount: newLeads.length,
    newLeads,
    promptUsed: prompt.slice(0, 200),
  };
};

export default defineLogicFunction({
  universalIdentifier: SEARCH_LINKEDIN_LF_IDENTIFIER,
  name: 'search-linkedin-leads',
  description: 'Search LinkedIn for potential Cocolevio leads using Perplexity AI',
  timeoutSeconds: 90,
  handler,
  httpRouteTriggerSettings: {
    path: '/linkedin-leads/search',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
