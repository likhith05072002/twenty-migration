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
  rating?: number;
  reviewCount?: number;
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
Cocolevio is a technical services company that helps businesses replace expensive SaaS subscriptions
with self-hosted open-source alternatives. We handle the full implementation, customization, migration,
and optional managed hosting. Revenue: one-time setup fee + optional monthly hosting/support.

WHAT WE CAN BUILD/DEPLOY (not limited to these — we can self-host almost any open-source tool):
- CRM systems (Twenty CRM, ERPNext, SuiteCRM)
- Project management (Plane, Taiga, OpenProject)
- Customer support (Chatwoot, Zammad)
- Email marketing (Listmonk, Mautic)
- Documentation/wiki (AppFlowy, BookStack, Outline)
- Analytics (Plausible, Matomo, PostHog)
- Communication (Rocket.Chat, Mattermost)
- HR/Recruiting (any open-source ATS)
- ERP/Accounting (ERPNext, Odoo)
- Any other self-hostable open-source tool

YOUR JOB: Do DEEP research on this specific company and find the REAL opportunity. Do NOT just categorize
them and pick from a menu. Instead:

1. RESEARCH: What does this company actually do? How big are they? What's their business model?
2. DISCOVER: What SaaS tools do they ACTUALLY use? Search their job postings, tech stack pages,
   G2 reviews, LinkedIn posts, Glassdoor mentions, BuiltWith data, anything you can find.
3. FIND THE PAIN: What's their biggest software cost? Where are they likely overpaying?
   Per-seat pricing that scales badly? Enterprise tool they don't need? Multiple overlapping tools?
4. RECOMMEND: Based on what you found, what specific open-source replacement would save them the most?
   Be specific — name the exact SaaS they use and the exact open-source replacement.
5. QUANTIFY: Estimate their current monthly spend on that tool and what they'd save.

SCORING GUIDELINES (0-100):
- High (70-100): Evidence they use an expensive SaaS tool we can replace, right company size (10-300), services company
- Medium (40-69): Likely uses SaaS tools but no direct evidence, reasonable size, some fit
- Low (0-39): Product/SaaS company, too large (500+), too small (<5), no clear SaaS replacement opportunity

DO NOT default to "replace HubSpot with Twenty CRM" for every company. That's lazy.
Find what they ACTUALLY use and what would ACTUALLY help them.`;

async function analyzeOne(lead: PlaceLead): Promise<AiAnalysis | null> {
  const prompt = `You are a senior BD analyst at Cocolevio. Do DEEP web research on this company and find a genuine business opportunity.

COMPANY TO RESEARCH:
- Name: ${lead.name}
- Website: ${lead.website || 'Unknown — search for it'}
- Location: ${lead.businessAddress || 'Unknown'}
- Category: ${lead.categories || 'Unknown'}
- Google Rating: ${lead.rating ? `${lead.rating}/5 (${lead.reviewCount ?? 0} reviews)` : 'Unknown'}

${COCOLEVIO_CONTEXT}

RESEARCH STEPS (do all of these):
1. Visit their website — what do they do? Services or product company? B2B or B2C?
2. Check their job postings (LinkedIn jobs, Indeed) — what tools do they mention? (CRM, PM tools, etc.)
3. Check LinkedIn company page — how many employees? Growth trend?
4. Look for tech stack clues — BuiltWith, Stackshare, G2 reviews, case studies
5. Estimate which SaaS tools they pay for and how much they likely spend
6. Find the ONE tool where Cocolevio could save them the most money with an open-source replacement

Return ONLY valid JSON (no markdown fences):
{
  "company_summary": "2-3 sentences: what they do, how they make money, how big they are.",
  "company_size": "startup | small | mid-market | enterprise",
  "industry": "specific label e.g. IT Staffing Agency, Digital Marketing Firm, MSP",
  "likely_saas_stack": ["list the actual SaaS tools you found evidence of, max 5"],
  "estimated_monthly_saas_spend": "$500-2,000 | $2,000-10,000 | $10,000-50,000 | $50,000+",
  "pain_points": "What specific software cost problem do they likely have? Be specific to THIS company.",
  "why_score": "2-3 sentences explaining your score with evidence. What did you find? What's missing?",
  "opportunity_score": 0,
  "recommended_solution": "The specific open-source tool you recommend (e.g. Plane, Twenty CRM, Chatwoot, Listmonk, ERPNext, etc.)",
  "replaces_saas": "The specific SaaS tool they currently use that you'd replace (e.g. Jira, HubSpot, Zendesk, ConnectWise, etc.)",
  "opportunity_summary": "One sentence: what exactly would Cocolevio do for this company?",
  "pitch": "2-3 sentence cold email opener. Reference something specific you found about them. Name the exact tool and savings.",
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
        edges: { node: { id: true, name: true, businessAddress: true, website: true, categories: true, rating: true, reviewCount: true } },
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
        edges: { node: { id: true, name: true, businessAddress: true, website: true, categories: true, rating: true, reviewCount: true } },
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
