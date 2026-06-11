import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

const OPENROUTER_API_KEY =
  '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';
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

// Use a stable UUID for this logic function
const LF_ID = 'a1b2c3d4-e5f6-4789-8abc-def012345060';

type Payload = { leadIds?: string[]; groupName?: string };

type Lead = {
  id: string;
  url: string;
  intent?: string;
  category?: string;
  firstName?: string;
  lastName?: string;
  company?: string;
  email?: string;
  phone?: string;
};

type ResearchResult = {
  author_first_name: string;
  author_last_name: string;
  author_title: string;
  author_company: string;
  author_linkedin_profile?: string;
  post_summary: string;
  post_topic: string;
  buying_intent_signal: string;
  buying_intent_score: number;
  recommended_outreach: string;
  author_email_guess?: string;
};

async function researchOne(lead: Lead): Promise<ResearchResult | null> {
  const prompt = `You are a senior sales researcher. Deep research this LinkedIn post and extract CRM-quality data.

LINKEDIN POST URL: ${lead.url}

DO THE FOLLOWING:
1. Search the web for this exact LinkedIn post URL or the author's profile
2. Find WHO wrote the post — their full name, job title, company
3. Summarize WHAT the post is about in 2-3 sentences
4. Identify the BUYING INTENT — what pain point or need does this post reveal?
5. Score the buying intent 1-10 (10 = actively looking to buy/switch)
6. Write a personalized outreach message based on what they posted

Return ONLY valid JSON (no markdown):
{
  "author_first_name": "First name of the post author",
  "author_last_name": "Last name of the post author",
  "author_title": "Their job title e.g. VP of Engineering, Founder, CTO",
  "author_company": "Company they work at",
  "author_linkedin_profile": "https://linkedin.com/in/their-profile if found",
  "post_summary": "2-3 sentence summary of what the post says",
  "post_topic": "HubSpot alternative | Jira complaint | Open source CRM | SaaS pricing | Other",
  "buying_intent_signal": "What specific buying signal does this post show? e.g. 'Actively looking for HubSpot replacement'",
  "buying_intent_score": 7,
  "recommended_outreach": "2-3 sentence personalized cold message referencing their specific post",
  "author_email_guess": "Educated guess of their work email based on company domain pattern, or empty string"
}`;

  try {
    const resp = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://twenty.cocolevio.com',
        'X-Title': 'Cocolevio LinkedIn Researcher',
      },
      body: JSON.stringify({
        model: 'perplexity/sonar',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1200,
        temperature: 0.1,
      }),
    });

    if (!resp.ok) return null;

    const data = (await resp.json()) as { choices: Array<{ message: { content: string } }> };
    let raw = data.choices?.[0]?.message?.content?.trim() ?? '{}';

    if (raw.includes('```json')) raw = raw.split('```json')[1].split('```')[0].trim();
    else if (raw.includes('```')) raw = raw.split('```')[1].split('```')[0].trim();

    return JSON.parse(raw) as ResearchResult;
  } catch {
    return null;
  }
}

const handler = async (event: RoutePayload<Payload>) => {
  const { leadIds, groupName = 'linkedin' } = event.body ?? {};
  const client = new CoreApiClient();

  let leads: Lead[];

  if (leadIds?.length) {
    // Research specific leads
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (client.query as any)({
      leads: {
        __args: {
          first: 50,
          filter: { id: { in: leadIds } },
        },
        edges: { node: { id: true, url: true, intent: true, category: true, firstName: true, lastName: true, company: true } },
      },
    });
    leads = (result?.leads?.edges ?? []).map((e: { node: Lead }) => e.node);
  } else {
    // Research all leads in the group that don't have firstName yet
    // First find the group
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const groupResult = await (client.query as any)({
      leadLists: {
        __args: { first: 100 },
        edges: { node: { id: true, name: true } },
      },
    });
    const groups = (groupResult?.leadLists?.edges ?? []).map((e: { node: { id: string; name: string } }) => e.node);
    const group = groups.find((g: { name: string }) => g.name.toLowerCase().includes(groupName.toLowerCase()));

    if (!group) {
      return { success: false, error: `Group "${groupName}" not found` };
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (client.query as any)({
      leads: {
        __args: {
          first: 200,
          filter: {
            and: [
              { leadListId: { eq: group.id } },
            ],
          },
        },
        edges: { node: { id: true, url: true, intent: true, category: true, firstName: true, lastName: true, company: true } },
      },
    });
    leads = (result?.leads?.edges ?? []).map((e: { node: Lead }) => e.node);
    // Only research leads without firstName (not yet researched)
    leads = leads.filter(l => !l.firstName || l.firstName.trim() === '');
  }

  if (leads.length === 0) {
    return { success: true, researched: 0, message: 'No leads to research (all already have author data)' };
  }

  // Process up to 10 at a time
  const batch = leads.slice(0, 10);
  const results: Array<{ id: string; url: string; author: string; success: boolean }> = [];

  for (const lead of batch) {
    const research = await researchOne(lead);

    if (!research) {
      results.push({ id: lead.id, url: lead.url, author: '', success: false });
      continue;
    }

    // Update the lead with research data
    try {
      const enrichedIntent = [
        `POST: ${research.post_summary}`,
        `TOPIC: ${research.post_topic}`,
        `SIGNAL: ${research.buying_intent_signal} (${research.buying_intent_score}/10)`,
        `OUTREACH: ${research.recommended_outreach}`,
      ].join('\n');

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (client.mutation as any)({
        updateLead: {
          __args: {
            id: lead.id,
            data: {
              firstName: research.author_first_name || '',
              lastName: research.author_last_name || '',
              company: research.author_company || '',
              email: research.author_email_guess || '',
              intent: enrichedIntent.slice(0, 2000),
              status: 'VERIFIED',
            },
          },
          id: true,
        },
      });

      results.push({
        id: lead.id,
        url: lead.url,
        author: `${research.author_first_name} ${research.author_last_name} @ ${research.author_company}`,
        success: true,
      });
    } catch {
      results.push({ id: lead.id, url: lead.url, author: '', success: false });
    }
  }

  const successCount = results.filter(r => r.success).length;
  return {
    success: true,
    researched: successCount,
    total: batch.length,
    remaining: leads.length - batch.length,
    results,
    message: `Researched ${successCount}/${batch.length} leads. ${leads.length - batch.length} remaining.`,
  };
};

export default defineLogicFunction({
  universalIdentifier: LF_ID,
  name: 'research-linkedin-leads',
  description: 'Deep research LinkedIn post leads — extract author, company, intent, outreach message',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/linkedin-leads/research',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
