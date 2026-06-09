import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { ANALYZE_PLACE_LEADS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const OPENROUTER_API_KEY =
  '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

type Payload = { placeLeadIds?: string[] };

type PlaceLead = {
  id: string;
  name: string;
  businessAddress: string;
  website?: string;
  categories?: string;
};

type AiAnalysis = {
  company_summary?: string;
  company_size?: string;
  industry?: string;
  likely_saas_stack?: string[];
  estimated_monthly_saas_spend?: string;
  pain_points?: string;
  why_score?: string;
  opportunity_score?: number;
  recommended_solution?: string;
  replaces_saas?: string;
  opportunity_summary?: string;
  pitch?: string;
  estimated_monthly_savings?: string;
};

const COCOLEVIO_CONTEXT = `WHO WE ARE:
Cocolevio is a technical services company that builds self-hosted, customized open-source alternatives
to expensive SaaS tools. Revenue: one-time implementation fee + optional monthly managed hosting.

IDEAL TARGET:
- Services company: IT agency, MSP, software consultancy, marketing agency, recruiting firm
- 10–300 employees, revenue $1M–$50M
- Paying per-seat SaaS tools that scale with headcount
- No large in-house DevOps team that would self-host for free

HARD DISQUALIFIERS (score 0–20 max):
- SaaS or software product company
- 500+ employees
- Pure VC/PE/investment firm

TOOL DECISION:
• Client pipeline, outbound sales → Twenty CRM (replaces HubSpot/Salesforce)
• Delivers software/IT projects → Plane (replaces Jira/Linear/Asana)
• Customer support tickets → Chatwoot (replaces Zendesk/Intercom)
• Email marketing → Listmonk (replaces Mailchimp/ActiveCampaign)
• Heavy internal docs → AppFlowy (replaces Notion/Confluence)`;

async function analyzeOne(lead: PlaceLead): Promise<AiAnalysis | null> {
  const prompt = `You are a senior BD analyst. Research this company using web search and produce a structured BD analysis.

COMPANY:
- Name: ${lead.name}
- Website: ${lead.website || 'Not available — please search for it'}
- Location: ${lead.businessAddress || 'Unknown'}
- Category: ${lead.categories || 'General Business'}

${COCOLEVIO_CONTEXT}

STEPS:
1. Search web: what they do, employee count, revenue, SaaS tools they likely use (job postings/LinkedIn), services vs product company?
2. Score 0–100: +30 services co 10-300 emp, +20 evidence of SaaS tool, +20 fast growth, +15 $1M-$30M rev, +15 no big eng team; −30 SaaS product co, −20 500+ emp
3. Pick ONE tool from the decision tree above
4. Write pitch: specific observation → exact SaaS named → concrete outcome

Return ONLY valid JSON (no markdown):
{
  "company_summary": "2-3 sentences: what they do, revenue model, scale.",
  "company_size": "startup | small | mid-market | enterprise",
  "industry": "specific label e.g. IT Services Agency, MSP, Marketing Agency",
  "likely_saas_stack": ["max 5 tools with evidence"],
  "estimated_monthly_saas_spend": "$500-2,000 | $2,000-10,000 | $10,000-50,000 | $50,000+",
  "pain_points": "1-2 sentences tied to their specific business model.",
  "why_score": "2-3 sentences: top factors that pushed score up or down.",
  "opportunity_score": 0,
  "recommended_solution": "Single tool name e.g. Twenty CRM",
  "replaces_saas": "Single SaaS name e.g. HubSpot",
  "opportunity_summary": "One precise sentence with company-specific detail.",
  "pitch": "2-3 sentence cold outreach: observation + exact SaaS + concrete outcome.",
  "estimated_monthly_savings": "$X,XXX - $X,XXX/month"
}`;

  try {
    const resp = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://twenty.cocolevio.com',
        'X-Title': 'Cocolevio BD Analyzer',
      },
      body: JSON.stringify({
        model: 'perplexity/sonar',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1600,
        temperature: 0.1,
      }),
    });

    if (!resp.ok) return null;

    const data = (await resp.json()) as { choices: Array<{ message: { content: string } }> };
    let raw = data.choices?.[0]?.message?.content?.trim() ?? '{}';

    // Strip markdown fences if present
    if (raw.includes('```json')) raw = raw.split('```json')[1].split('```')[0].trim();
    else if (raw.includes('```')) raw = raw.split('```')[1].split('```')[0].trim();

    const parsed = JSON.parse(raw) as AiAnalysis;
    if (parsed.opportunity_score !== undefined) {
      parsed.opportunity_score = Math.min(100, Math.max(0, Number(parsed.opportunity_score) || 0));
    }
    return parsed;
  } catch {
    return null;
  }
}

const handler = async (event: RoutePayload<Payload>) => {
  const { placeLeadIds } = event.body ?? {};
  const client = new CoreApiClient();

  let leads: PlaceLead[];

  if (placeLeadIds?.length) {
    // Analyze specific leads
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (client.query as any)({
      googlePlaceLeads: {
        __args: {
          first: 10,
          filter: { id: { in: placeLeadIds.slice(0, 10) } },
        },
        edges: { node: { id: true, name: true, businessAddress: true, website: true, categories: true } },
      },
    });
    leads = (result?.googlePlaceLeads?.edges ?? []).map(
      (e: { node: PlaceLead }) => e.node,
    );
  } else {
    // Analyze up to 10 PENDING leads
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (client.query as any)({
      googlePlaceLeads: {
        __args: {
          first: 10,
          filter: { status: { eq: 'PENDING' } },
        },
        edges: { node: { id: true, name: true, businessAddress: true, website: true, categories: true } },
      },
    });
    leads = (result?.googlePlaceLeads?.edges ?? []).map(
      (e: { node: PlaceLead }) => e.node,
    );
  }

  if (leads.length === 0) {
    return { success: true, analyzedCount: 0, results: [], message: 'No leads to analyze' };
  }

  const results: Array<{ id: string; name: string; score: number; solution: string; success: boolean }> = [];

  for (const lead of leads) {
    const analysis = await analyzeOne(lead);

    if (!analysis) {
      results.push({ id: lead.id, name: lead.name, score: 0, solution: '', success: false });
      continue;
    }

    const score = analysis.opportunity_score ?? 0;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (client.mutation as any)({
      updateGooglePlaceLead: {
        __args: {
          id: lead.id,
          data: {
            status: 'ANALYZED',
            opportunityScore: score,
            recommendedSolution: analysis.recommended_solution ?? '',
            replacesSaas: analysis.replaces_saas ?? '',
            companySummary: analysis.company_summary ?? '',
            pitch: analysis.pitch ?? '',
            estimatedSavings: analysis.estimated_monthly_savings ?? '',
            aiAnalysis: JSON.stringify(analysis).slice(0, 5000),
          },
        },
        id: true,
        status: true,
        opportunityScore: true,
      },
    });

    results.push({ id: lead.id, name: lead.name, score, solution: analysis.recommended_solution ?? '', success: true });
  }

  return {
    success: true,
    analyzedCount: results.filter(r => r.success).length,
    results,
  };
};

export default defineLogicFunction({
  universalIdentifier: ANALYZE_PLACE_LEADS_LF_IDENTIFIER,
  name: 'analyze-place-leads',
  description: 'Analyze Google Place leads with Perplexity Sonar AI for Cocolevio BD scoring',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/places/analyze-leads',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
