import { useEffect, useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { callAppRoute } from 'src/front-components/call-app-route';
import { CAMPAIGN_DETAIL_FC_IDENTIFIER } from 'src/constants/universal-identifiers';

type Log = { recipientEmail: string; recipientName: string; status: string; sentAt: string; error: string };
type Campaign = { id: string; name: string; subject: string; status: string; sentCount: number; failedCount: number; recipientCount: number };

const CampaignDetail = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = (await callAppRoute('/email-campaigns/get-campaign-stats', {})) as { campaigns: Campaign[] };
        setCampaigns(res.campaigns ?? []);
      } catch { /* ignore */ }
      setLoading(false);
    };
    load();
  }, []);

  const loadLogs = async (id: string) => {
    setSelectedId(id);
    try {
      const res = (await callAppRoute('/email-campaigns/get-campaign-stats', { campaignId: id })) as { logs: Log[] };
      setLogs(res.logs ?? []);
    } catch { setLogs([]); }
  };

  const statusColors: Record<string, string> = { SENT: '#10b981', FAILED: '#ef4444', BOUNCED: '#f59e0b' };

  if (loading) return <div style={{ padding: '24px' }}>Loading...</div>;

  return (
    <div style={{ padding: '24px', fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif' }}>
      <h2 style={{ margin: '0 0 16px', fontSize: '20px', color: '#1a1a2e' }}>Send History</h2>

      {campaigns.length === 0 ? (
        <div style={{ color: '#6b7280', padding: '40px', textAlign: 'center' }}>No campaigns sent yet.</div>
      ) : (
        <div>
          <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {campaigns.filter((c) => c.status === 'SENT' || c.status === 'FAILED' || c.status === 'SENDING').map((c) => (
              <button key={c.id} onClick={() => loadLogs(c.id)} style={{ padding: '8px 16px', fontSize: '13px', border: `1px solid ${selectedId === c.id ? '#3B82F6' : '#e4e7ec'}`, borderRadius: '8px', background: selectedId === c.id ? '#3B82F6' : '#fff', color: selectedId === c.id ? '#fff' : '#374151', cursor: 'pointer' }}>
                {c.name} ({c.sentCount}/{c.recipientCount})
              </button>
            ))}
          </div>

          {selectedId && logs.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e4e7ec' }}>
                  {['Email', 'Name', 'Status', 'Sent At', 'Error'].map((h) => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: '12px', color: '#6b7280', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map((l, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '8px 12px', fontSize: '13px' }}>{l.recipientEmail}</td>
                    <td style={{ padding: '8px 12px', fontSize: '13px' }}>{l.recipientName}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: statusColors[l.status] || '#6b7280' }}>{l.status}</span>
                    </td>
                    <td style={{ padding: '8px 12px', fontSize: '12px', color: '#6b7280' }}>{l.sentAt || '-'}</td>
                    <td style={{ padding: '8px 12px', fontSize: '12px', color: '#ef4444' }}>{l.error || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedId && logs.length === 0 && (
            <div style={{ color: '#6b7280', padding: '20px', textAlign: 'center' }}>No logs found for this campaign.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: CAMPAIGN_DETAIL_FC_IDENTIFIER,
  name: 'Campaign Detail',
  description: 'Campaign send history and logs',
  isHeadless: false,
  component: CampaignDetail,
});
