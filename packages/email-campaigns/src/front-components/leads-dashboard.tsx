import { defineFrontComponent } from 'twenty-sdk/define';
import React, { useState, useEffect, useCallback } from 'react';

import { LEADS_DASHBOARD_FC_IDENTIFIER } from 'src/constants/universal-identifiers';
import { callAppRoute, queryGraphQL } from 'src/front-components/call-app-route';

type Group = {
  id: string;
  name: string;
  description: string;
  color: string;
  leadCount: number;
};

type Lead = {
  id: string;
  url: string;
  category: string;
  status: string;
  intent: string;
  foundDate: string;
};

type CsvRow = { url: string; category: string; status: string; intent: string; foundDate: string };

const COLOR_MAP: Record<string, { bg: string; border: string; dot: string }> = {
  BLUE:   { bg: '#eff6ff', border: '#3b82f6', dot: '#3b82f6' },
  GREEN:  { bg: '#f0fdf4', border: '#22c55e', dot: '#22c55e' },
  ORANGE: { bg: '#fff7ed', border: '#f97316', dot: '#f97316' },
  PURPLE: { bg: '#faf5ff', border: '#a855f7', dot: '#a855f7' },
  RED:    { bg: '#fef2f2', border: '#ef4444', dot: '#ef4444' },
};

const STATUS_COLOR: Record<string, string> = {
  VERIFIED:  '#3b82f6',
  CONTACTED: '#f97316',
  REPLIED:   '#22c55e',
  CONVERTED: '#a855f7',
  SKIPPED:   '#ef4444',
};

const CATEGORY_COLOR: Record<string, { bg: string; text: string }> = {
  jira:       { bg: '#eff6ff', text: '#1d4ed8' },
  hubspot:    { bg: '#fff7ed', text: '#c2410c' },
  opensource: { bg: '#f0fdf4', text: '#15803d' },
};

// Parse a single CSV line respecting quoted fields
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
      else { inQuotes = !inQuotes; }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function normalizeHeader(h: string): string {
  const s = h.toLowerCase().replace(/[\s_-]/g, '');
  if (s === 'url' || s === 'link') return 'url';
  if (s === 'category' || s === 'type' || s === 'tag') return 'category';
  if (s === 'status') return 'status';
  if (s === 'intent' || s === 'description' || s === 'notes') return 'intent';
  if (s === 'founddate' || s === 'date' || s === 'createdat') return 'foundDate';
  return s;
}

function parseCsv(text: string): CsvRow[] {
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter(l => l.trim());
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]).map(normalizeHeader);
  const rows: CsvRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const vals = parseCsvLine(lines[i]);
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => { row[h] = vals[idx] ?? ''; });
    const url = row.url ?? '';
    if (!url) continue;
    rows.push({
      url,
      category: row.category ?? '',
      status: 'VERIFIED',
      intent: row.intent ?? '',
      foundDate: row.foundDate ?? '',
    });
  }
  return rows;
}

function truncate(s: string, n: number) {
  return s && s.length > n ? s.slice(0, n) + '…' : s;
}

const LeadsDashboard = () => {
  const [view, setView] = useState<'groups' | 'leads'>('groups');
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [leadsLoading, setLeadsLoading] = useState(false);

  // New group modal
  const [showNewGroup, setShowNewGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupColor, setNewGroupColor] = useState('BLUE');
  const [creating, setCreating] = useState(false);
  const [groupError, setGroupError] = useState('');

  // New lead modal
  const [showNewLead, setShowNewLead] = useState(false);
  const [newLeadUrl, setNewLeadUrl] = useState('');
  const [newLeadCategory, setNewLeadCategory] = useState('');
  const [newLeadIntent, setNewLeadIntent] = useState('');
  const [creatingLead, setCreatingLead] = useState(false);

  // CSV import
  const [showPasteCsv, setShowPasteCsv] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState('');
  const [importError, setImportError] = useState('');


  // Category filter
  const [categoryFilter, setCategoryFilter] = useState('');

  // CSV export modal
  const [showCsvExport, setShowCsvExport] = useState(false);

  // Research panel — use refs for DOM toggling (React state unreliable in Twenty SDK)
  type ResearchedLead = { id: string; firstName: string; lastName: string; company: string; email: string; url: string; intent: string; category: string };
  const [researchedLeads, setResearchedLeads] = useState<ResearchedLead[]>([]);
  const [researching, setResearching] = useState(false);
  const [researchMsg, setResearchMsg] = useState('');
  const reportRef = React.useRef<HTMLDivElement>(null);

  const toggleReport = async () => {
    if (!reportRef.current) return;
    const isHidden = reportRef.current.style.display === 'none';
    if (isHidden) {
      reportRef.current.style.display = 'block';
      if (researchedLeads.length === 0 && selectedGroup) {
        try {
          const gql = 'query { leads(first: 500, filter: {leadList: {id: {eq: "' + selectedGroup.id + '"}}}) { edges { node { id firstName lastName company email url intent category } } } }';
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const data = await queryGraphQL(gql) as any;
          const items = (data?.leads?.edges ?? []).map((e: { node: ResearchedLead }) => e.node).filter((l: ResearchedLead) => l.firstName && l.firstName.trim() !== '');
          setResearchedLeads(items);
        } catch { /* */ }
      }
    } else {
      reportRef.current.style.display = 'none';
    }
  };

  const runResearch = async () => {
    if (!selectedGroup) return;
    setResearching(true);
    setResearchMsg('Researching...');
    if (reportRef.current) reportRef.current.style.display = 'block';
    try {
      let totalDone = 0;
      for (let i = 0; i < 20; i++) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const res = await callAppRoute('/linkedin-leads/research', { groupName: selectedGroup.name }) as any;
        if (!res?.success || (res.researched ?? 0) === 0) break;
        totalDone += res.researched ?? 0;
        setResearchMsg('Researched ' + totalDone + ' leads...');
        if ((res.remaining ?? 0) === 0) break;
      }
      setResearchMsg('Done! ' + totalDone + ' leads researched.');
    } catch (e) {
      setResearchMsg('Error: ' + String(e));
    }
    setResearching(false);
    // Reload research data
    if (selectedGroup) {
      try {
        const gql = 'query { leads(first: 500, filter: {leadList: {id: {eq: "' + selectedGroup.id + '"}}}) { edges { node { id firstName lastName company email url intent category } } } }';
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data = await queryGraphQL(gql) as any;
        const items = (data?.leads?.edges ?? []).map((e: { node: ResearchedLead }) => e.node).filter((l: ResearchedLead) => l.firstName && l.firstName.trim() !== '');
        setResearchedLeads(items);
      } catch { /* */ }
    }
  };

  const loadGroups = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await callAppRoute('/leads/get-lead-groups', {}) as { groups: Group[] };
      setGroups(data.groups ?? []);
    } catch (e) {
      setLoadError(String(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadGroups(); }, [loadGroups]);

  const openGroup = async (group: Group) => {
    setSelectedGroup(group);
    setView('leads');
    setCategoryFilter('');
    setLeadsLoading(true);
    const data = await callAppRoute('/leads/get-leads-in-group', { groupId: group.id }) as { leads: Lead[] };
    setLeads(data.leads ?? []);
    setLeadsLoading(false);
  };

  const refreshLeads = async (groupId: string) => {
    const data = await callAppRoute('/leads/get-leads-in-group', { groupId }) as { leads: Lead[] };
    setLeads(data.leads ?? []);
    await loadGroups();
  };

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) return;
    setCreating(true);
    setGroupError('');
    try {
      const res = await callAppRoute('/leads/create-lead-group', { name: newGroupName, color: newGroupColor }) as { error?: string };
      if (res?.error) { setGroupError(res.error); setCreating(false); return; }
      setNewGroupName('');
      setNewGroupColor('BLUE');
      setShowNewGroup(false);
      await loadGroups();
    } catch (e) {
      setGroupError(String(e));
    } finally {
      setCreating(false);
    }
  };

  const handleCreateLead = async () => {
    if (!newLeadUrl.trim() || !selectedGroup) return;
    setCreatingLead(true);
    await callAppRoute('/leads/create-lead', {
      groupId: selectedGroup.id,
      url: newLeadUrl,
      category: newLeadCategory,
      intent: newLeadIntent,
      status: 'VERIFIED',
      foundDate: new Date().toISOString().slice(0, 10),
    });
    setNewLeadUrl('');
    setNewLeadCategory('');
    setNewLeadIntent('');
    setShowNewLead(false);
    setCreatingLead(false);
    await refreshLeads(selectedGroup.id);
  };

  const handlePastedCsv = async () => {
    if (!csvText.trim() || !selectedGroup) return;
    setImportError('');
    setImporting(true);
    setImportProgress('Parsing CSV…');
    setShowPasteCsv(false);
    try {
      const rows = parseCsv(csvText);
      if (rows.length === 0) {
        setImportError('No valid rows found. Make sure the CSV has a header row with a URL column.');
        setImporting(false);
        setImportProgress('');
        return;
      }
      let done = 0;
      setImportProgress(`Importing 0 / ${rows.length}…`);
      for (const row of rows) {
        await callAppRoute('/leads/create-lead', { groupId: selectedGroup.id, ...row });
        done++;
        setImportProgress(`Importing ${done} / ${rows.length}…`);
      }
      setCsvText('');
      setImportProgress('');
      await refreshLeads(selectedGroup.id);
    } catch (err) {
      setImportError('Import error: ' + String(err));
    } finally {
      setImporting(false);
      setImportProgress('');
    }
  };

  const s = {
    container: { fontFamily: 'Inter, sans-serif', padding: '24px', height: '100%', boxSizing: 'border-box' as const, overflowY: 'auto' as const },
    header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' },
    title: { fontSize: '20px', fontWeight: 700, color: '#111827', margin: 0 },
    btn: { background: '#111827', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' },
    outlineBtn: { background: '#fff', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '7px 14px', fontSize: '14px', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' } as React.CSSProperties,
    backBtn: { background: 'none', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '7px 14px', fontSize: '14px', cursor: 'pointer', color: '#374151', fontWeight: 500 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' },
    card: (color: string) => ({
      background: COLOR_MAP[color]?.bg ?? '#f9fafb',
      border: `2px solid ${COLOR_MAP[color]?.border ?? '#e5e7eb'}`,
      borderRadius: '12px',
      padding: '20px',
      cursor: 'pointer',
      transition: 'transform 0.15s, box-shadow 0.15s',
    }),
    cardName: { fontSize: '16px', fontWeight: 700, color: '#111827', margin: '0 0 6px' },
    cardCount: { fontSize: '28px', fontWeight: 800, color: '#111827', margin: '12px 0 4px' },
    cardLabel: { fontSize: '12px', color: '#6b7280', margin: 0 },
    dot: (color: string) => ({ width: '10px', height: '10px', borderRadius: '50%', background: COLOR_MAP[color]?.dot ?? '#9ca3af', display: 'inline-block', marginRight: '8px' }),
    empty: { textAlign: 'center' as const, padding: '60px 20px', color: '#9ca3af' },
    table: { width: '100%', borderCollapse: 'collapse' as const, marginTop: '8px' },
    th: { textAlign: 'left' as const, padding: '10px 12px', fontSize: '12px', fontWeight: 600, color: '#6b7280', borderBottom: '1px solid #e5e7eb', textTransform: 'uppercase' as const },
    td: { padding: '10px 12px', fontSize: '13px', color: '#374151', borderBottom: '1px solid #f3f4f6', verticalAlign: 'top' as const },
    statusBadge: (status: string) => ({
      background: (STATUS_COLOR[status] ?? '#9ca3af') + '20',
      color: STATUS_COLOR[status] ?? '#6b7280',
      borderRadius: '20px',
      padding: '2px 8px',
      fontSize: '11px',
      fontWeight: 600,
      whiteSpace: 'nowrap' as const,
    }),
    catBadge: (cat: string) => {
      const c = CATEGORY_COLOR[cat.toLowerCase()] ?? { bg: '#f3f4f6', text: '#6b7280' };
      return { background: c.bg, color: c.text, borderRadius: '20px', padding: '2px 8px', fontSize: '11px', fontWeight: 600 };
    },
    modal: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modalBox: { background: '#fff', borderRadius: '16px', padding: '28px', width: '420px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' },
    modalTitle: { fontSize: '18px', fontWeight: 700, marginBottom: '20px', color: '#111827' },
    input: { width: '100%', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '10px 12px', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box' as const, outline: 'none' },
    textarea: { width: '100%', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '10px 12px', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box' as const, outline: 'none', resize: 'vertical' as const, minHeight: '72px' },
    colorPicker: { display: 'flex', gap: '8px', marginBottom: '20px' },
    colorBtn: (c: string, selected: boolean) => ({ width: '28px', height: '28px', borderRadius: '50%', background: COLOR_MAP[c]?.dot, border: selected ? '3px solid #111827' : '3px solid transparent', cursor: 'pointer' }),
    modalFooter: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
    cancelBtn: { background: 'none', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 16px', fontSize: '14px', cursor: 'pointer', color: '#374151' },
    loading: { textAlign: 'center' as const, padding: '80px', color: '#9ca3af', fontSize: '15px' },
  };

  if (loading) return <div style={s.loading}>Loading groups…</div>;
  if (loadError) return (
    <div style={s.container}>
      <div style={s.header}>
        <h2 style={s.title}>Leads</h2>
        <button style={s.btn} onClick={() => setShowNewGroup(true)}>+ New Group</button>
      </div>
      <div style={{ ...s.empty, color: '#ef4444' }}>Failed to load groups.<br/><small>{loadError}</small></div>
    </div>
  );

  if (view === 'leads' && selectedGroup) {
    // Get unique categories for filter tabs
    const categories = Array.from(new Set(leads.map(l => l.category).filter(Boolean)));
    const filteredLeads = categoryFilter ? leads.filter(l => l.category === categoryFilter) : leads;

    return (
      <div style={s.container}>
        <div style={s.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button style={s.backBtn} onClick={() => { setView('groups'); setLeads([]); setImportError(''); setCategoryFilter(''); }}>← Back</button>
            <span style={s.dot(selectedGroup.color)} />
            <h2 style={s.title}>{selectedGroup.name}</h2>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>({leads.length} leads)</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {importing && <span style={{ fontSize: '13px', color: '#6b7280' }}>{importProgress}</span>}
            <button style={{ ...s.outlineBtn, background: '#7c3aed', color: '#fff', border: 'none' }} onClick={runResearch} disabled={researching}>
              {researching ? 'Researching...' : 'Research Authors'}
            </button>
            <button style={{ ...s.outlineBtn, background: '#2563eb', color: '#fff', border: 'none' }} onClick={toggleReport}>
              View Report
            </button>
            <button style={s.outlineBtn} onClick={() => {
              const header = 'URL,Category,Status,Intent,Found Date';
              const rows = leads.map(l =>
                [l.url, l.category, l.status, '"' + (l.intent || '').replace(/"/g, '""').replace(/\n/g, ' ') + '"', l.foundDate].join(',')
              );
              const csv = [header, ...rows].join('\n');
              setCsvText(csv);
              setShowPasteCsv(false);
              setShowCsvExport(true);
            }}>
              Download CSV
            </button>
            <button style={s.outlineBtn} onClick={() => setShowPasteCsv(true)} disabled={importing}>
              Import CSV
            </button>
            <button style={s.btn} onClick={() => setShowNewLead(true)} disabled={importing}>+ Add Lead</button>
          </div>
        </div>

        {importError && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '10px 14px', marginBottom: '12px', fontSize: '13px', color: '#dc2626' }}>
            {importError}
            <button onClick={() => setImportError('')} style={{ marginLeft: '8px', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 600 }}>✕</button>
          </div>
        )}

        {/* Category filter tabs */}
        {categories.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' as const }}>
            <button
              style={{ ...s.catBadge(''), padding: '4px 12px', border: 'none', cursor: 'pointer', fontWeight: categoryFilter === '' ? 700 : 400, background: categoryFilter === '' ? '#111827' : '#f3f4f6', color: categoryFilter === '' ? '#fff' : '#374151', borderRadius: '20px', fontSize: '12px' }}
              onClick={() => setCategoryFilter('')}
            >
              All ({leads.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                style={{ ...s.catBadge(cat), padding: '4px 12px', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: categoryFilter === cat ? 700 : 500 }}
                onClick={() => setCategoryFilter(cat === categoryFilter ? '' : cat)}
              >
                {cat} ({leads.filter(l => l.category === cat).length})
              </button>
            ))}
          </div>
        )}

        {leadsLoading ? (
          <div style={s.loading}>Loading leads…</div>
        ) : filteredLeads.length === 0 ? (
          <div style={s.empty}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔗</div>
            <div style={{ fontWeight: 600, color: '#374151', marginBottom: '6px' }}>No leads yet</div>
            <div>Import a CSV or add a lead manually</div>
          </div>
        ) : (
          <table style={s.table}>
            <thead>
              <tr>
                <th style={{ ...s.th, width: '35%' }}>URL</th>
                <th style={s.th}>Category</th>
                <th style={s.th}>Status</th>
                <th style={{ ...s.th, width: '35%' }}>Intent</th>
                <th style={s.th}>Found</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map(lead => (
                <tr key={lead.id}>
                  <td style={s.td}>
                    <a href={lead.url} target="_blank" rel="noreferrer" style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '12px', wordBreak: 'break-all' as const }}>
                      {truncate(lead.url.replace('https://www.linkedin.com/', ''), 60)}
                    </a>
                  </td>
                  <td style={s.td}>
                    {lead.category ? <span style={s.catBadge(lead.category)}>{lead.category}</span> : '—'}
                  </td>
                  <td style={s.td}>
                    <span style={s.statusBadge(lead.status)}>{lead.status}</span>
                  </td>
                  <td style={{ ...s.td, fontSize: '12px', color: '#6b7280' }}>
                    {truncate(lead.intent, 100) || '—'}
                  </td>
                  <td style={{ ...s.td, whiteSpace: 'nowrap' as const, color: '#9ca3af', fontSize: '12px' }}>
                    {lead.foundDate || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div ref={reportRef} style={{ display: 'none', marginTop: '16px', background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Research Report</span>
              <span style={{ fontSize: '12px', color: '#7c3aed' }}>{researchMsg}</span>
            </div>
            {researchedLeads.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#9ca3af', fontSize: '13px' }}>
                <span>No researched leads yet. Click "Research Authors" to start.</span>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={s.th}>Author</th>
                    <th style={s.th}>Company</th>
                    <th style={s.th}>Email</th>
                    <th style={s.th}>Category</th>
                    <th style={{ ...s.th, width: '40%' }}>Intent / Outreach</th>
                  </tr>
                </thead>
                <tbody>
                  {researchedLeads.map(rl => (
                    <tr key={rl.id}>
                      <td style={s.td}>
                        <span style={{ fontWeight: 600, color: '#111827', fontSize: '13px' }}>{rl.firstName} {rl.lastName}</span>
                      </td>
                      <td style={s.td}>
                        <span style={{ fontSize: '12px', color: '#374151' }}>{rl.company}</span>
                      </td>
                      <td style={s.td}>
                        <span style={{ fontSize: '11px', color: '#6b7280' }}>{rl.email || '-'}</span>
                      </td>
                      <td style={s.td}>
                        <span style={s.catBadge(rl.category)}>{rl.category}</span>
                      </td>
                      <td style={{ ...s.td, fontSize: '11px', color: '#374151', whiteSpace: 'pre-wrap' as const }}>{truncate(rl.intent, 200)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
        </div>

        {showPasteCsv && (
          <div style={s.modal}>
            <div style={{ ...s.modalBox, width: '560px' }}>
              <div style={s.modalTitle}>Import CSV</div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                Open your CSV file, select all (Ctrl+A), copy (Ctrl+C), then paste below.
                <br/>Expected columns: <code style={{ background: '#f3f4f6', padding: '1px 4px', borderRadius: '3px' }}>URL, Category, Status, Intent, Found Date</code>
              </div>
              <textarea
                style={{ ...s.textarea, minHeight: '200px', fontFamily: 'monospace', fontSize: '12px' }}
                placeholder={'URL,Category,Status,Intent,Found Date\nhttps://linkedin.com/...,hubspot,verified,Person is leaving HubSpot,2026-06-03'}
                value={csvText}
                onChange={e => setCsvText(e.target.value)}
              />
              <div style={s.modalFooter}>
                <button style={s.cancelBtn} onClick={() => { setShowPasteCsv(false); setCsvText(''); }}>Cancel</button>
                <button style={s.btn} onClick={handlePastedCsv} disabled={!csvText.trim()}>
                  Import {csvText.trim() ? `(${parseCsv(csvText).length} rows)` : ''}
                </button>
              </div>
            </div>
          </div>
        )}

        {showCsvExport && (
          <div style={s.modal} onClick={() => setShowCsvExport(false)}>
            <div style={{ ...s.modalBox, width: '600px' }} onClick={e => e.stopPropagation()}>
              <div style={s.modalTitle}>Export CSV</div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>Select all (Ctrl+A), copy (Ctrl+C), then paste into a .csv file or Excel.</div>
              <textarea style={{ ...s.textarea, minHeight: '200px', fontFamily: 'Consolas, monospace', fontSize: '11px' }} value={csvText} readOnly />
              <div style={s.modalFooter}>
                <button style={s.cancelBtn} onClick={() => setShowCsvExport(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {showNewLead && (
          <div style={s.modal}>
            <div style={s.modalBox}>
              <div style={s.modalTitle}>Add Lead to "{selectedGroup.name}"</div>
              <input style={s.input} placeholder="LinkedIn URL *" value={newLeadUrl} onChange={e => setNewLeadUrl(e.target.value)} />
              <input style={s.input} placeholder="Category (e.g. hubspot, jira, opensource)" value={newLeadCategory} onChange={e => setNewLeadCategory(e.target.value)} />
              <textarea style={s.textarea} placeholder="Intent / notes" value={newLeadIntent} onChange={e => setNewLeadIntent(e.target.value)} />
              <div style={s.modalFooter}>
                <button style={s.cancelBtn} onClick={() => setShowNewLead(false)}>Cancel</button>
                <button style={s.btn} onClick={handleCreateLead} disabled={creatingLead || !newLeadUrl.trim()}>
                  {creatingLead ? 'Adding…' : 'Add Lead'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={s.container}>
      <div style={s.header}>
        <h2 style={s.title}>Leads</h2>
        <button style={s.btn} onClick={() => setShowNewGroup(true)}>+ New Group</button>
      </div>

      {groups.length === 0 ? (
        <div style={s.empty}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📋</div>
          <div style={{ fontWeight: 600, color: '#374151', marginBottom: '8px' }}>No groups yet</div>
          <div>Create your first lead group to start organizing your leads</div>
        </div>
      ) : (
        <div style={s.grid}>
          {groups.map(group => (
            <div
              key={group.id}
              style={s.card(group.color)}
              onClick={() => openGroup(group)}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ''; (e.currentTarget as HTMLDivElement).style.boxShadow = ''; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <span style={s.dot(group.color)} />
                <p style={s.cardName}>{group.name}</p>
              </div>
              {group.description && <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 8px' }}>{group.description}</p>}
              <p style={s.cardCount}>{group.leadCount}</p>
              <p style={s.cardLabel}>{group.leadCount === 1 ? 'lead' : 'leads'}</p>
            </div>
          ))}
        </div>
      )}

      {showNewGroup && (
        <div style={s.modal}>
          <div style={s.modalBox}>
            <div style={s.modalTitle}>Create New Group</div>
            <input
              style={s.input}
              placeholder="Group name (e.g. LinkedIn Signals Q3)"
              value={newGroupName}
              onChange={e => setNewGroupName(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleCreateGroup(); }}
              autoFocus
            />
            <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '8px' }}>Color</div>
            <div style={s.colorPicker}>
              {Object.keys(COLOR_MAP).map(c => (
                <button key={c} style={s.colorBtn(c, newGroupColor === c)} onClick={() => setNewGroupColor(c)} />
              ))}
            </div>
            {groupError && <div style={{ color: '#ef4444', fontSize: '12px', marginBottom: '8px' }}>{groupError}</div>}
            <div style={s.modalFooter}>
              <button style={s.cancelBtn} onClick={() => { setShowNewGroup(false); setNewGroupName(''); setGroupError(''); }}>Cancel</button>
              <button style={s.btn} onClick={handleCreateGroup} disabled={creating || !newGroupName.trim()}>
                {creating ? 'Creating…' : 'Create Group'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: LEADS_DASHBOARD_FC_IDENTIFIER,
  name: 'leads-dashboard',
  component: LeadsDashboard,
});
