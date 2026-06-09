import { useEffect, useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { callAppRoute } from 'src/front-components/call-app-route';
import { CAMPAIGN_DASHBOARD_FC_IDENTIFIER } from 'src/constants/universal-identifiers';

// ── Types ──────────────────────────────────────────────────────────────────

type StageRow = { stage: string; label: string; count: number; value: number };
type AccountRow = { senderEmail: string; sent: number; failed: number; lastSent: string };
type DayRow = { date: string; sent: number; failed: number };
type Campaign = { id: string; name: string; subject: string; status: string; sentCount: number; failedCount: number; recipientCount: number; sentAt: string; createdAt: string };
type LogRow = { id: string; recipientEmail: string; recipientName: string; senderEmail: string; campaignName: string; status: string; sentAt: string; error: string };

type DashboardData = {
  people: { count: number };
  companies: { count: number };
  deals: { total: number; totalPipelineValue: number; byStage: StageRow[] };
  email: { totalSent: number; totalFailed: number; total: number; deliveryRate: number; perAccount: AccountRow[]; byDay: DayRow[] };
  campaigns: { total: number; list: Campaign[] };
  recentActivity: LogRow[];
};

// ── Constants ──────────────────────────────────────────────────────────────

const GREEN = '#22c55e';
const RED = '#ef4444';
const BLUE = '#3B82F6';
const PURPLE = '#8b5cf6';
const AMBER = '#f59e0b';
const GRAY = '#9ca3af';

const STAGE_COLORS: Record<string, string> = {
  APPOINTMENT_SET: '#3B82F6', QUALIFIED: '#8b5cf6', PRESENTATION: '#f59e0b',
  DECISION: '#f97316', CONTRACT: '#06b6d4', CLOSED_WON: '#22c55e', CLOSED_LOST: '#ef4444',
};

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  SENT: { bg: '#dcfce7', text: '#15803d' },
  FAILED: { bg: '#fee2e2', text: '#dc2626' },
  DRAFT: { bg: '#f3f4f6', text: '#6b7280' },
  SENDING: { bg: '#fef3c7', text: '#d97706' },
};

// ── Helpers ────────────────────────────────────────────────────────────────

function fmt(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

function fmtCurrency(n: number): string {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function fmtDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function fmtShortDate(iso: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ── Sub-components ─────────────────────────────────────────────────────────

const MetricCard = ({ icon, label, value, sub, color, trend }: {
  icon: string; label: string; value: string; sub?: string; color: string; trend?: string;
}) => (
  <div style={{ background: '#fff', border: '1px solid #e4e7ec', borderRadius: '12px', padding: '20px 24px', flex: 1, minWidth: 0 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ fontSize: '13px', color: GRAY, fontWeight: 500, marginBottom: '8px', textTransform: 'uppercase' as const, letterSpacing: '0.5px' }}>{label}</div>
        <div style={{ fontSize: '32px', fontWeight: 700, color: '#111827', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: '12px', color: GRAY, marginTop: '6px' }}>{sub}</div>}
      </div>
      <div style={{ fontSize: '24px', background: `${color}15`, borderRadius: '10px', padding: '10px', lineHeight: 1 }}>{icon}</div>
    </div>
    {trend && (
      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #f3f4f6', fontSize: '12px', color: GREEN, fontWeight: 500 }}>
        {trend}
      </div>
    )}
  </div>
);

const SectionCard = ({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) => (
  <div style={{ background: '#fff', border: '1px solid #e4e7ec', borderRadius: '12px', padding: '20px 24px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
      <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>{title}</div>
      {action}
    </div>
    {children}
  </div>
);

// ── Bar chart using divs ───────────────────────────────────────────────────

const MiniBarChart = ({ data }: { data: DayRow[] }) => {
  const maxVal = Math.max(...data.map(d => d.sent + d.failed), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '60px' }}>
      {data.map((d, i) => {
        const total = d.sent + d.failed;
        const h = Math.round((total / maxVal) * 60);
        return (
          <div key={i} title={`${fmtShortDate(d.date)}: ${d.sent} sent, ${d.failed} failed`}
            style={{ flex: 1, display: 'flex', flexDirection: 'column' as const, justifyContent: 'flex-end', alignItems: 'center', cursor: 'default' }}>
            {total > 0 && (
              <div style={{ width: '100%', height: `${h}px`, background: d.failed > 0 ? AMBER : GREEN, borderRadius: '2px 2px 0 0', opacity: 0.85 }} />
            )}
            {total === 0 && (
              <div style={{ width: '100%', height: '2px', background: '#e4e7ec', borderRadius: '2px' }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

// ── Deals funnel ───────────────────────────────────────────────────────────

const DealsFunnel = ({ stages, totalDeals }: { stages: StageRow[]; totalDeals: number }) => {
  const maxCount = Math.max(...stages.map(s => s.count), 1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '8px' }}>
      {stages.map((s) => {
        const pct = Math.round((s.count / maxCount) * 100);
        const color = STAGE_COLORS[s.stage] || BLUE;
        return (
          <div key={s.stage} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '110px', fontSize: '12px', color: '#374151', fontWeight: 500, textAlign: 'right' as const, flexShrink: 0 }}>{s.label}</div>
            <div style={{ flex: 1, background: '#f3f4f6', borderRadius: '4px', height: '10px', overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '4px', transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ width: '28px', fontSize: '13px', fontWeight: 700, color: '#111827', textAlign: 'right' as const, flexShrink: 0 }}>{s.count}</div>
            <div style={{ width: '60px', fontSize: '11px', color: GRAY, textAlign: 'right' as const, flexShrink: 0 }}>{s.value > 0 ? fmtCurrency(s.value) : ''}</div>
          </div>
        );
      })}
      {totalDeals === 0 && <div style={{ textAlign: 'center' as const, padding: '20px', color: GRAY, fontSize: '13px' }}>No deals yet</div>}
    </div>
  );
};

// ── Main Dashboard ─────────────────────────────────────────────────────────

const CampaignDashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await callAppRoute('/email-campaigns/get-dashboard-stats', {});
      setData(res as DashboardData);
      setLastUpdated(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif' }}>
        <div style={{ textAlign: 'center' as const }}>
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>⏳</div>
          <div style={{ color: GRAY, fontSize: '14px' }}>Loading dashboard...</div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif' }}>
        <div style={{ textAlign: 'center' as const }}>
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>⚠️</div>
          <div style={{ color: GRAY, fontSize: '14px' }}>Failed to load dashboard</div>
          <button onClick={load} style={{ marginTop: '12px', padding: '8px 20px', border: '1px solid #e4e7ec', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>Retry</button>
        </div>
      </div>
    );
  }

  const { people, companies, deals, email, campaigns, recentActivity } = data;
  const maxBarDay = Math.max(...(email.byDay || []).map(d => d.sent + d.failed), 1);

  return (
    <div style={{ padding: '24px', fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif', background: '#f9fafb', minHeight: '100%' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#111827' }}>CRM Dashboard</h2>
          <div style={{ fontSize: '12px', color: GRAY, marginTop: '2px' }}>All time · Updated {lastUpdated}</div>
        </div>
        <button onClick={load} style={{ padding: '8px 16px', fontSize: '13px', border: '1px solid #e4e7ec', borderRadius: '8px', background: '#fff', cursor: 'pointer', color: '#374151', display: 'flex', alignItems: 'center', gap: '6px' }}>
          ↻ Refresh
        </button>
      </div>

      {/* Top metric cards */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <MetricCard icon="👥" label="Total Contacts" value={fmt(people.count)} color={BLUE} sub="People in CRM" />
        <MetricCard icon="🏢" label="Companies" value={fmt(companies.count)} color={PURPLE} sub="Companies in CRM" />
        <MetricCard icon="💰" label="Pipeline Value" value={fmtCurrency(deals.totalPipelineValue)} color={GREEN} sub={`${deals.total} deals total`} />
        <MetricCard icon="📧" label="Emails Sent" value={fmt(email.totalSent)} color={AMBER} sub={`${email.total} total attempts`} />
        <MetricCard icon="✅" label="Delivery Rate" value={`${email.deliveryRate}%`} color={email.deliveryRate >= 90 ? GREEN : email.deliveryRate >= 70 ? AMBER : RED} sub={`${email.totalFailed} failed`} />
      </div>

      {/* Row 2: Email bar chart + Deals pipeline */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>

        {/* Email activity chart */}
        <SectionCard title="Email Activity — Last 14 Days">
          <div style={{ marginBottom: '8px' }}>
            <MiniBarChart data={email.byDay || []} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
            <div style={{ fontSize: '11px', color: GRAY }}>{fmtShortDate((email.byDay || [])[0]?.date)}</div>
            <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: GRAY }}>
              <span><span style={{ color: GREEN }}>■</span> Sent</span>
              <span><span style={{ color: AMBER }}>■</span> Mixed</span>
            </div>
            <div style={{ fontSize: '11px', color: GRAY }}>{fmtShortDate((email.byDay || [])[(email.byDay || []).length - 1]?.date)}</div>
          </div>
          <div style={{ display: 'flex', gap: '24px', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f3f4f6' }}>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: GREEN }}>{email.totalSent}</div><div style={{ fontSize: '11px', color: GRAY }}>Delivered</div></div>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: RED }}>{email.totalFailed}</div><div style={{ fontSize: '11px', color: GRAY }}>Failed</div></div>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: BLUE }}>{campaigns.total}</div><div style={{ fontSize: '11px', color: GRAY }}>Campaigns</div></div>
          </div>
        </SectionCard>

        {/* Deals pipeline */}
        <SectionCard title="Deals Pipeline">
          <DealsFunnel stages={deals.byStage || []} totalDeals={deals.total} />
          <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f3f4f6', display: 'flex', gap: '24px' }}>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: BLUE }}>{deals.total}</div><div style={{ fontSize: '11px', color: GRAY }}>Total Deals</div></div>
            <div><div style={{ fontSize: '20px', fontWeight: 700, color: GREEN }}>{fmtCurrency(deals.totalPipelineValue)}</div><div style={{ fontSize: '11px', color: GRAY }}>Pipeline Value</div></div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: GREEN }}>
                {(deals.byStage || []).find(s => s.stage === 'CLOSED_WON')?.count ?? 0}
              </div>
              <div style={{ fontSize: '11px', color: GRAY }}>Won</div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Row 3: Per-account email stats + Recent campaigns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>

        {/* Per-account stats */}
        <SectionCard title="Email Performance by Account">
          {email.perAccount.length === 0 ? (
            <div style={{ textAlign: 'center' as const, padding: '24px', color: GRAY, fontSize: '13px' }}>No emails sent yet</div>
          ) : (
            <div>
              {/* Header */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 50px 50px 60px', gap: '0', fontSize: '11px', fontWeight: 600, color: GRAY, textTransform: 'uppercase' as const, letterSpacing: '0.5px', paddingBottom: '8px', borderBottom: '1px solid #f3f4f6', marginBottom: '4px' }}>
                <div>Account</div><div style={{ textAlign: 'center' as const }}>Sent</div><div style={{ textAlign: 'center' as const }}>Failed</div><div style={{ textAlign: 'center' as const }}>Rate</div>
              </div>
              {email.perAccount.map((a) => {
                const rate = (a.sent + a.failed) > 0 ? Math.round((a.sent / (a.sent + a.failed)) * 100) : 0;
                return (
                  <div key={a.senderEmail} style={{ display: 'grid', gridTemplateColumns: '1fr 50px 50px 60px', gap: '0', padding: '10px 0', borderBottom: '1px solid #f9fafb', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{a.senderEmail}</div>
                      <div style={{ fontSize: '11px', color: GRAY }}>{a.lastSent ? `Last: ${fmtDate(a.lastSent)}` : ''}</div>
                    </div>
                    <div style={{ textAlign: 'center' as const, fontSize: '14px', fontWeight: 700, color: GREEN }}>{a.sent}</div>
                    <div style={{ textAlign: 'center' as const, fontSize: '14px', fontWeight: 700, color: a.failed > 0 ? RED : GRAY }}>{a.failed}</div>
                    <div style={{ textAlign: 'center' as const }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: rate >= 90 ? GREEN : rate >= 70 ? AMBER : RED }}>{rate}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>

        {/* Recent campaigns */}
        <SectionCard title="Recent Campaigns">
          {campaigns.list.length === 0 ? (
            <div style={{ textAlign: 'center' as const, padding: '24px', color: GRAY, fontSize: '13px' }}>No campaigns yet</div>
          ) : (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 55px 40px 40px', gap: '0', fontSize: '11px', fontWeight: 600, color: GRAY, textTransform: 'uppercase' as const, letterSpacing: '0.5px', paddingBottom: '8px', borderBottom: '1px solid #f3f4f6', marginBottom: '4px' }}>
                <div>Campaign</div><div style={{ textAlign: 'center' as const }}>Status</div><div style={{ textAlign: 'center' as const }}>Sent</div><div style={{ textAlign: 'center' as const }}>Fail</div>
              </div>
              {campaigns.list.map((c) => {
                const sc = STATUS_COLORS[c.status] || STATUS_COLORS.DRAFT;
                return (
                  <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '1fr 55px 40px 40px', gap: '0', padding: '10px 0', borderBottom: '1px solid #f9fafb', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{c.name}</div>
                      <div style={{ fontSize: '11px', color: GRAY, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{c.subject}</div>
                    </div>
                    <div style={{ textAlign: 'center' as const }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, background: sc.bg, color: sc.text, padding: '2px 6px', borderRadius: '4px' }}>{c.status}</span>
                    </div>
                    <div style={{ textAlign: 'center' as const, fontSize: '13px', fontWeight: 600, color: GREEN }}>{c.sentCount || 0}</div>
                    <div style={{ textAlign: 'center' as const, fontSize: '13px', fontWeight: 600, color: (c.failedCount || 0) > 0 ? RED : GRAY }}>{c.failedCount || 0}</div>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>
      </div>

      {/* Row 4: Activity feed full width */}
      <SectionCard title="Recent Email Activity">
        {recentActivity.length === 0 ? (
          <div style={{ textAlign: 'center' as const, padding: '24px', color: GRAY, fontSize: '13px' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>📭</div>
            No email activity yet — send a campaign to see logs here
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '8px' }}>
            {recentActivity.map((log, i) => {
              const isSent = log.status === 'SENT';
              return (
                <div key={log.id || i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '10px 12px', border: '1px solid #f3f4f6', borderRadius: '8px', background: isSent ? '#f0fdf4' : '#fef2f2' }}>
                  <div style={{ fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>{isSent ? '✅' : '❌'}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>
                      {log.recipientName || log.recipientEmail}
                    </div>
                    <div style={{ fontSize: '11px', color: GRAY, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{log.recipientEmail}</div>
                    <div style={{ fontSize: '11px', color: GRAY, marginTop: '2px' }}>
                      {log.campaignName && <span style={{ color: BLUE }}>{log.campaignName} · </span>}
                      {fmtDate(log.sentAt)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>

    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: CAMPAIGN_DASHBOARD_FC_IDENTIFIER,
  name: 'Campaign Dashboard',
  description: 'Comprehensive CRM dashboard — contacts, deals pipeline, email performance, activity feed',
  isHeadless: false,
  component: CampaignDashboard,
});
