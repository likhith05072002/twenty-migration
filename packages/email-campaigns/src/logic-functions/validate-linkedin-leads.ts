import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { VALIDATE_LINKEDIN_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const OPENROUTER_API_KEY =
  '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

const VALID_CATEGORIES = ['HUBSPOT', 'JIRA', 'OPENSOURCE', 'COCOLEVIO', 'OTHER'] as const;
type Category = typeof VALID_CATEGORIES[number];

function sanitizeCategory(raw: string | undefined): Category {
  if (!raw) return 'OTHER';
  // GPT sometimes returns combined values like "HUBSPOT|COCOLEVIO" or "HUBSPOT/COCOLEVIO"
  const parts = raw.toUpperCase().split(/[|,/\s]+/).map(s => s.trim());
  return (VALID_CATEGORIES.find(c => parts.includes(c)) ?? 'OTHER') as Category;
}

type LeadRecord = { id: string; url: string; snippet: string };
type ValidationResult = {
  valid: boolean;
  category: Category;
  intent: string;
};

async function validateOne(url: string, snippet: string): Promise<ValidationResult> {
  const context = snippet
    ? `Post snippet: ${snippet.slice(0, 800)}`
    : `LinkedIn URL (no content available): ${url}`;

  const prompt = `You are a lead qualification agent for Cocolevio — a company that offers open-source CRM implementation (Twenty CRM, an alternative to HubSpot) and migration services.

Evaluate this LinkedIn post as a potential Cocolevio sales lead:

${context}
Post URL: ${url}

Is this person a potential customer? They qualify if they:
- Are unhappy with HubSpot pricing/complexity (want a cheaper CRM → potential Twenty CRM customer)
- Are unhappy with Jira (want simpler PM tools)
- Are looking for open-source alternatives to SaaS tools
- Are a startup/SMB evaluating or switching CRM tools
- Mention open-source CRM interest (strong COCOLEVIO signal)

Respond with JSON only:
{"valid": true_or_false, "category": "HUBSPOT|JIRA|OPENSOURCE|COCOLEVIO|OTHER", "intent": "one sentence explaining why this is/isn't a lead"}

Category guide:
- HUBSPOT: unhappy with HubSpot or seeking CRM alternatives
- JIRA: unhappy with Jira/Atlassian
- OPENSOURCE: interested in open-source tools generally
- COCOLEVIO: directly interested in open-source CRM, Twenty CRM, or HubSpot migration
- OTHER: not a qualifying lead`;

  const resp = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openai/gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0,
      response_format: { type: 'json_object' },
    }),
  });

  if (!resp.ok) {
    return { valid: true, category: 'OTHER', intent: 'Validation skipped (API error)' };
  }

  const data = (await resp.json()) as { choices: Array<{ message: { content: string } }> };
  const raw = data.choices?.[0]?.message?.content ?? '{}';

  try {
    const parsed = JSON.parse(raw) as { valid: boolean; category?: string; intent?: string };
    return {
      valid: Boolean(parsed.valid),
      category: sanitizeCategory(parsed.category),
      intent: parsed.intent ?? '',
    };
  } catch {
    return { valid: true, category: 'OTHER', intent: 'Could not parse AI response' };
  }
}

const handler = async (_event: RoutePayload) => {
  const client = new CoreApiClient();

  // Fetch all PENDING leads
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const existing = await (client.query as any)({
    linkedinLeads: {
      __args: { first: 200, filter: { status: { eq: 'PENDING' } } },
      edges: { node: { id: true, url: true, snippet: true } },
    },
  });

  const pending: LeadRecord[] = (existing?.linkedinLeads?.edges ?? []).map(
    (e: { node: LeadRecord }) => e.node,
  );

  if (pending.length === 0) {
    return { success: true, results: [], validCount: 0, invalidCount: 0, message: 'No pending leads to validate' };
  }

  const results: Array<{ id: string; url: string; valid: boolean; category: string; intent: string }> = [];

  for (const lead of pending) {
    const v = await validateOne(lead.url, lead.snippet ?? '');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (client.mutation as any)({
      updateLinkedinLead: {
        __args: {
          id: lead.id,
          data: {
            status: v.valid ? 'VALID' : 'INVALID',
            category: v.category,
            intent: v.intent,
          },
        },
        id: true,
        status: true,
        category: true,
        intent: true,
      },
    });

    results.push({ id: lead.id, url: lead.url, valid: v.valid, category: v.category, intent: v.intent });
  }

  const validCount = results.filter((r) => r.valid).length;
  const invalidCount = results.length - validCount;

  return { success: true, results, validCount, invalidCount };
};

export default defineLogicFunction({
  universalIdentifier: VALIDATE_LINKEDIN_LF_IDENTIFIER,
  name: 'validate-linkedin-leads',
  description: 'Validate pending LinkedIn leads using GPT-4o-mini for Cocolevio fit',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/linkedin-leads/validate',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
