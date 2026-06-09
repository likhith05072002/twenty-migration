import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_DASHBOARD_STATS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

const handler = async (_event: RoutePayload<Record<string, never>>) => {
  const client = new CoreApiClient();

  // Fetch everything in parallel
  const [peopleRes, companiesRes, campaignsRes, logsRes, dealsRes] = await Promise.allSettled([
    client.query({
      people: { __args: { first: 1 }, totalCount: true, edges: { node: { id: true } } },
    }),
    client.query({
      companies: { __args: { first: 1 }, totalCount: true, edges: { node: { id: true } } },
    }),
    client.query({
      emailCampaigns: {
        __args: { first: 100, orderBy: { createdAt: 'DescNullsLast' } },
        edges: {
          node: {
            id: true, name: true, subject: true, status: true,
            sentCount: true, failedCount: true, recipientCount: true,
            sentAt: true, createdAt: true,
          },
        },
      },
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (client.query as any)({
      campaignLogs: {
        __args: { first: 500, orderBy: { sentAt: 'DescNullsLast' } },
        edges: {
          node: {
            id: true, recipientEmail: true, recipientName: true,
            senderEmail: true, subject: true, campaignName: true,
            status: true, sentAt: true, error: true,
          },
        },
      },
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (client.query as any)({
      deals: {
        __args: { first: 500 },
        edges: { node: { id: true, name: true, stage: true, amount: true, closeDate: true } },
      },
    }),
  ]);

  // People & companies counts
  const peopleCount = peopleRes.status === 'fulfilled'
    ? ((peopleRes.value as Record<string, unknown>)?.people as Record<string, unknown>)?.totalCount ?? 0
    : 0;
  const companiesCount = companiesRes.status === 'fulfilled'
    ? ((companiesRes.value as Record<string, unknown>)?.companies as Record<string, unknown>)?.totalCount ?? 0
    : 0;

  // Campaigns
  type Campaign = { id: string; name: string; subject: string; status: string; sentCount: number; failedCount: number; recipientCount: number; sentAt: string; createdAt: string };
  const campaigns: Campaign[] = campaignsRes.status === 'fulfilled'
    ? ((campaignsRes.value as Record<string, unknown>)?.emailCampaigns as Record<string, unknown>)?.edges
      ? (((campaignsRes.value as Record<string, unknown>)?.emailCampaigns as Record<string, unknown>).edges as Array<{ node: Campaign }>).map(e => e.node)
      : []
    : [];

  // Campaign logs
  type Log = { id: string; recipientEmail: string; recipientName: string; senderEmail: string; subject: string; campaignName: string; status: string; sentAt: string; error: string };
  const logs: Log[] = logsRes.status === 'fulfilled'
    ? ((logsRes.value as Record<string, unknown>)?.campaignLogs as Record<string, unknown>)?.edges
      ? (((logsRes.value as Record<string, unknown>).campaignLogs as Record<string, unknown>).edges as Array<{ node: Log }>).map(e => e.node)
      : []
    : [];

  // Deals
  type Deal = { id: string; name: string; stage: string; amount: number; closeDate: string };
  const deals: Deal[] = dealsRes.status === 'fulfilled'
    ? ((dealsRes.value as Record<string, unknown>)?.deals as Record<string, unknown>)?.edges
      ? (((dealsRes.value as Record<string, unknown>).deals as Record<string, unknown>).edges as Array<{ node: Deal }>).map(e => e.node)
      : []
    : [];

  // Email stats
  const totalSent = logs.filter(l => l.status === 'SENT').length;
  const totalFailed = logs.filter(l => l.status === 'FAILED').length;
  const deliveryRate = logs.length > 0 ? Math.round((totalSent / logs.length) * 100) : 0;

  // Per-account breakdown
  const accountMap = new Map<string, { senderEmail: string; sent: number; failed: number; lastSent: string }>();
  for (const log of logs) {
    const key = log.senderEmail || 'unknown';
    if (!accountMap.has(key)) accountMap.set(key, { senderEmail: key, sent: 0, failed: 0, lastSent: '' });
    const a = accountMap.get(key)!;
    if (log.status === 'SENT') a.sent++;
    else if (log.status === 'FAILED') a.failed++;
    if (!a.lastSent || log.sentAt > a.lastSent) a.lastSent = log.sentAt;
  }
  const perAccountStats = Array.from(accountMap.values()).sort((a, b) => b.sent - a.sent);

  // Deals pipeline by stage
  const STAGE_ORDER = ['APPOINTMENT_SET', 'QUALIFIED', 'PRESENTATION', 'DECISION', 'CONTRACT', 'CLOSED_WON', 'CLOSED_LOST'];
  const STAGE_LABELS: Record<string, string> = {
    APPOINTMENT_SET: 'Appointment Set', QUALIFIED: 'Qualified',
    PRESENTATION: 'Presentation', DECISION: 'Decision',
    CONTRACT: 'Contract', CLOSED_WON: 'Closed Won', CLOSED_LOST: 'Closed Lost',
  };
  const stageMap = new Map<string, { stage: string; label: string; count: number; value: number }>();
  for (const stage of STAGE_ORDER) {
    stageMap.set(stage, { stage, label: STAGE_LABELS[stage] || stage, count: 0, value: 0 });
  }
  let totalPipelineValue = 0;
  for (const deal of deals) {
    const s = deal.stage || 'QUALIFIED';
    if (!stageMap.has(s)) stageMap.set(s, { stage: s, label: STAGE_LABELS[s] || s, count: 0, value: 0 });
    const st = stageMap.get(s)!;
    st.count++;
    const amt = Number(deal.amount) || 0;
    st.value += amt;
    if (s !== 'CLOSED_LOST') totalPipelineValue += amt;
  }
  const dealsByStage = STAGE_ORDER.map(s => stageMap.get(s)!);

  // Emails sent by day (last 14 days)
  const now = new Date();
  const dayStats: Array<{ date: string; sent: number; failed: number }> = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const daySent = logs.filter(l => l.sentAt && l.sentAt.slice(0, 10) === dateStr && l.status === 'SENT').length;
    const dayFailed = logs.filter(l => l.sentAt && l.sentAt.slice(0, 10) === dateStr && l.status === 'FAILED').length;
    dayStats.push({ date: dateStr, sent: daySent, failed: dayFailed });
  }

  return {
    people: { count: Number(peopleCount) },
    companies: { count: Number(companiesCount) },
    deals: { total: deals.length, totalPipelineValue, byStage: dealsByStage },
    email: { totalSent, totalFailed, total: logs.length, deliveryRate, perAccount: perAccountStats, byDay: dayStats },
    campaigns: { total: campaigns.length, list: campaigns.slice(0, 10) },
    recentActivity: logs.slice(0, 15),
  };
};

export default defineLogicFunction({
  universalIdentifier: GET_DASHBOARD_STATS_LF_IDENTIFIER,
  name: 'get-dashboard-stats',
  description: 'Returns comprehensive CRM stats for the main dashboard',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/get-dashboard-stats',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
