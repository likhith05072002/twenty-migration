import { useState, useEffect } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { callAppRoute } from 'src/front-components/call-app-route';

import { EMAILS_SENT_FC_IDENTIFIER } from 'src/constants/universal-identifiers';

const GREEN = '#22c55e';
const RED = '#ef4444';
const BLUE = '#3B82F6';
const GRAY = '#9ca3af';

type LogRecord = {
  id: string;
  recipientEmail: string;
  recipientName: string;
  senderEmail: string;
  subject: string;
  campaignName: string;
  status: string;
  sentAt: string;
  error: string;
};

type AccountSummary = {
  senderEmail: string;
  total: number;
  sent: number;
  failed: number;
};

function formatDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

const EmailsSent = () => {
  const [logs, setLogs] = useState<LogRecord[]>([]);
  const [summary, setSummary] = useState<AccountSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSender, setSelectedSender] = useState<string>('');
  const [search, setSearch] = useState('');

  const load = async (senderEmail?: string) => {
    setLoading(true);
    try {
      const res = (await callAppRoute('/email-campaigns/get-send-logs', {
        senderEmail: senderEmail || undefined,
        limit: 500,
      })) as { logs: LogRecord[]; summary: AccountSummary[] };
      setLogs(res.logs ?? []);
      setSummary(res.summary ?? []);
    } catch {
      setLogs([]);
      setSummary([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleFilterClick = (senderEmail: string) => {
    const next = selectedSender === senderEmail ? '' : senderEmail;
    setSelectedSender(next);
    load(next || undefined);
  };

  const filtered = logs.filter((l) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      l.recipientEmail.toLowerCase().includes(q) ||
      (l.recipientName || '').toLowerCase().includes(q) ||
      (l.campaignName || '').toLowerCase().includes(q) ||
      (l.subject || '').toLowerCase().includes(q)
    );
  });

  const totalSent = filtered.filter((l) => l.status === 'SENT').length;
  const totalFailed = filtered.filter((l) => l.status === 'FAILED').length;

  const pill = (active: boolean): React.CSSProperties => ({
    padding: '7px 16px', fontSize: '13px', fontWeight: active ? 600 : 400,
    border: `1.5px solid ${active ? BLUE : '#e4e7ec'}`,
    borderRadius: '20px', background: active ? BLUE : '#fff',
    color: active ? '#fff' : '#374151', cursor: 'pointer',
  });

  const statCard = (label: string, value: number, color: string) => (
    <div style={{ flex: 1, border: '1px solid #e4e7ec', borderRadius: '10px', padding: '16px 20px', background: '#fff', textAlign: 'center' as const }}>
      <div style={{ fontSize: '28px', fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: '13px', color: GRAY, marginTop: '4px' }}>{label}</div>
    </div>
  );

  return (
    <div style={{ padding: '28px', fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif', maxWidth: '1100px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#111827' }}>Emails Sent</h2>
        <p style={{ margin: '4px 0 0', fontSize: '13px', color: GRAY }}>Track every email sent from each connected account</p>
      </div>

      {/* Account filter pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' as const, marginBottom: '20px' }}>
        <button style={pill(selectedSender === '')} onClick={() => handleFilterClick('')}>All Accounts</button>
        {summary.map((s) => (
          <button key={s.senderEmail} style={pill(selectedSender === s.senderEmail)} onClick={() => handleFilterClick(s.senderEmail)}>
            {s.senderEmail} <span style={{ opacity: 0.7, fontWeight: 400 }}>({s.total})</span>
          </button>
        ))}
        <button
          onClick={() => load(selectedSender || undefined)}
          style={{ marginLeft: 'auto', padding: '7px 14px', fontSize: '12px', border: '1px solid #e4e7ec', borderRadius: '20px', background: '#f9fafb', cursor: 'pointer', color: '#374151' }}>
          ↻ Refresh
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        {statCard('Total Emails', filtered.length, '#111827')}
        {statCard('Successfully Sent', totalSent, GREEN)}
        {statCard('Failed', totalFailed, totalFailed > 0 ? RED : GRAY)}
        {statCard('Success Rate', filtered.length > 0 ? Math.round((totalSent / filtered.length) * 100) : 0, BLUE)}
      </div>

      {/* Search */}
      <div style={{ marginBottom: '12px' }}>
        <input
          type="text"
          placeholder="Search by recipient, campaign, or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', padding: '10px 14px', border: '1px solid #e4e7ec', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' as const, color: '#111827' }}
        />
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: GRAY }}>Loading send logs...</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: GRAY, border: '1px dashed #e4e7ec', borderRadius: '12px' }}>
          <div style={{ fontSize: '36px', marginBottom: '12px' }}>📭</div>
          <div style={{ fontWeight: 600, fontSize: '15px' }}>No emails sent yet</div>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>Send a campaign to see logs here</div>
        </div>
      ) : (
        <div style={{ border: '1px solid #e4e7ec', borderRadius: '12px', overflow: 'hidden' }}>
          {/* Table header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '140px 1fr 1fr 1fr 80px',
            gap: '0',
            background: '#f9fafb',
            padding: '10px 16px',
            borderBottom: '1px solid #e4e7ec',
            fontSize: '12px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' as const, letterSpacing: '0.5px',
          }}>
            <div>Date</div>
            <div>From Account</div>
            <div>Recipient</div>
            <div>Campaign / Subject</div>
            <div>Status</div>
          </div>

          {/* Table rows */}
          <div style={{ maxHeight: '520px', overflowY: 'auto' as const }}>
            {filtered.map((log, i) => (
              <div key={log.id || i} style={{
                display: 'grid',
                gridTemplateColumns: '140px 1fr 1fr 1fr 80px',
                gap: '0',
                padding: '12px 16px',
                borderBottom: '1px solid #f3f4f6',
                background: i % 2 === 0 ? '#fff' : '#fafafa',
                alignItems: 'center',
              }}>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>{formatDate(log.sentAt)}</div>
                <div style={{ fontSize: '13px', color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const, paddingRight: '8px' }}>
                  {log.senderEmail || '—'}
                </div>
                <div style={{ paddingRight: '8px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{log.recipientName || log.recipientEmail}</div>
                  <div style={{ fontSize: '11px', color: GRAY, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{log.recipientEmail}</div>
                </div>
                <div style={{ paddingRight: '8px' }}>
                  <div style={{ fontSize: '13px', color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{log.campaignName || '—'}</div>
                  <div style={{ fontSize: '11px', color: GRAY, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{log.subject || ''}</div>
                </div>
                <div>
                  <span style={{
                    padding: '3px 10px', fontSize: '11px', fontWeight: 700, borderRadius: '20px',
                    background: log.status === 'SENT' ? '#dcfce7' : log.status === 'FAILED' ? '#fee2e2' : '#f3f4f6',
                    color: log.status === 'SENT' ? '#15803d' : log.status === 'FAILED' ? '#dc2626' : GRAY,
                  }}>
                    {log.status || '—'}
                  </span>
                  {log.error && (
                    <div style={{ fontSize: '10px', color: RED, marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }} title={log.error}>
                      {log.error.slice(0, 30)}...
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Success rate line */}
      {filtered.length > 0 && !loading && (
        <div style={{ marginTop: '12px', fontSize: '12px', color: GRAY, textAlign: 'right' as const }}>
          Showing {filtered.length} of {logs.length} records
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: EMAILS_SENT_FC_IDENTIFIER,
  name: 'Emails Sent',
  description: 'View all emails sent per account with filtering and stats',
  isHeadless: false,
  component: EmailsSent,
});
