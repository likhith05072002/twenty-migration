import { defineFrontComponent } from 'twenty-sdk/define';
import React, { useState, useEffect, useRef, useCallback } from 'react';

import { GOOGLE_PLACES_FC_IDENTIFIER } from 'src/constants/universal-identifiers';
import { callAppRoute, queryGraphQL } from 'src/front-components/call-app-route';

// ─── Cities (60+ worldwide) ──────────────────────────────────────────────

const CITIES = [
  'Austin, TX, USA','Dallas, TX, USA','Houston, TX, USA','San Antonio, TX, USA','Fort Worth, TX, USA',
  'New York, NY, USA','Los Angeles, CA, USA','Chicago, IL, USA','San Francisco, CA, USA','San Jose, CA, USA',
  'Seattle, WA, USA','Denver, CO, USA','Boston, MA, USA','Atlanta, GA, USA','Miami, FL, USA',
  'Phoenix, AZ, USA','Portland, OR, USA','San Diego, CA, USA','Charlotte, NC, USA','Nashville, TN, USA',
  'Raleigh, NC, USA','Minneapolis, MN, USA','Detroit, MI, USA','Philadelphia, PA, USA','Washington, DC, USA',
  'Tampa, FL, USA','Orlando, FL, USA','Columbus, OH, USA','Indianapolis, IN, USA','Kansas City, MO, USA',
  'Salt Lake City, UT, USA','Pittsburgh, PA, USA','St. Louis, MO, USA','Cincinnati, OH, USA',
  'Sacramento, CA, USA','Las Vegas, NV, USA','Jacksonville, FL, USA',
  'New Delhi, India','Mumbai, India','Bangalore, India','Chennai, India','Hyderabad, India','Pune, India',
  'London, UK','Manchester, UK','Birmingham, UK',
  'Dubai, UAE','Singapore','Toronto, Canada','Vancouver, Canada',
  'Sydney, Australia','Melbourne, Australia',
  'Berlin, Germany','Paris, France','Amsterdam, Netherlands','Dublin, Ireland','Stockholm, Sweden',
  'Tokyo, Japan','Seoul, South Korea','Sao Paulo, Brazil','Mexico City, Mexico','Johannesburg, South Africa',
];

// ─── Types ───────────────────────────────────────────────────────────────

type PlaceLead = {
  id: string;
  name: string;
  businessAddress: string;
  phone?: string;
  website?: string;
  searchQuery?: string;
  cityName?: string;
  categories?: string;
  status: 'PENDING' | 'ANALYZED' | 'PUSHED';
  opportunityScore: number;
  recommendedSolution?: string;
  replacesSaas?: string;
  companySummary?: string;
  pitch?: string;
  estimatedSavings?: string;
  aiAnalysis?: string;
  pushedToLeads: boolean;
  rating?: number;
  reviewCount?: number;
  googleMapsUrl?: string;
};


// ─── GraphQL ─────────────────────────────────────────────────────────────

const LEADS_QUERY = `query {
  googlePlaceLeads(first: 200, orderBy: { createdAt: DescNullsLast }) {
    edges { node {
      id name businessAddress phone website searchQuery cityName categories
      status opportunityScore recommendedSolution replacesSaas
      companySummary pitch estimatedSavings pushedToLeads
      rating reviewCount googleMapsUrl
    }}
  }
}`;

// ─── Helpers ─────────────────────────────────────────────────────────────

const scoreColor = (s: number) => s >= 70 ? '#16a34a' : s >= 40 ? '#d97706' : '#dc2626';
const trunc = (s: string | undefined, n: number) => !s ? '' : s.length > n ? s.slice(0, n) + '...' : s;

// ─── Component ───────────────────────────────────────────────────────────

const GooglePlacesScraper = () => {
  // ── Search ──
  const [bizType, setBizType] = useState('');
  const [cityVal, setCityVal] = useState('');
  const [cityDrop, setCityDrop] = useState(false);
  const [cityIdx, setCityIdx] = useState(-1);
  const [cityList, setCityList] = useState(CITIES);
  const blurRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [searching, setSearching] = useState(false);
  const [maxLeads, setMaxLeads] = useState(20);

  useEffect(() => {
    const t = cityVal.toLowerCase().trim();
    setCityList(t ? CITIES.filter(c => c.toLowerCase().includes(t)) : CITIES);
  }, [cityVal]);

  const fullQuery = bizType.trim() && cityVal.trim()
    ? `${bizType.trim()} in ${cityVal.trim()}`
    : bizType.trim() || cityVal.trim();


  // ── Leads ──
  const [leads, setLeads] = useState<PlaceLead[]>([]);
  const [loading, setLoading] = useState(true);

  // ── Analyze / Push ──
  const [analyzingIds, setAnalyzingIds] = useState<Set<string>>(new Set());
  const [analyzingAll, setAnalyzingAll] = useState(false);
  const [pushing, setPushing] = useState(false);

  // ── Clear / UI ──
  const [clearing, setClearing] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [filter, setFilter] = useState('ALL');

  // ── Stats ──
  const total = leads.length;
  const pending = leads.filter(l => l.status === 'PENDING').length;
  const analyzed = leads.filter(l => l.status === 'ANALYZED' || l.status === 'PUSHED').length;
  const pushed = leads.filter(l => l.pushedToLeads).length;

  const shown = filter === 'ALL' ? leads : leads.filter(l => {
    if (filter === 'PENDING') return l.status === 'PENDING';
    if (filter === 'ANALYZED') return l.status === 'ANALYZED' && !l.pushedToLeads;
    if (filter === 'PUSHED') return l.pushedToLeads;
    return true;
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  DATA LOADING — via direct GraphQL (uses browser session, most reliable)
  // ═══════════════════════════════════════════════════════════════════════

  const loadLeads = useCallback(async () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const d = await queryGraphQL(LEADS_QUERY) as any;
      const items = (d?.googlePlaceLeads?.edges ?? []).map((e: { node: PlaceLead }) => e.node);
      setLeads(items);
      return true;
    } catch {
      try {
        const r = await callAppRoute('/places/get-leads', {}) as { leads?: PlaceLead[] };
        if (Array.isArray(r?.leads)) { setLeads(r.leads); return true; }
      } catch { /* both failed */ }
    }
    return false;
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      for (let i = 0; i < 3; i++) {
        if (i > 0) await new Promise(r => setTimeout(r, 1000));
        if (await loadLeads()) break;
      }
      setLoading(false);
    })();
  }, [loadLeads]);

  // ═══════════════════════════════════════════════════════════════════════
  //  SEARCH (Perplexity AI)
  // ═══════════════════════════════════════════════════════════════════════

  const doSearch = async () => {
    if (!fullQuery.trim()) { setError('Enter a business type and city'); return; }
    setSearching(true); setInfo(''); setError('');
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const r = await callAppRoute('/places/search-grids', { query: fullQuery.trim(), limit: maxLeads }) as any;
      if (r?.success) setInfo(r.message ?? `Found ${r.totalFound} businesses`);
      else setError(r?.error ?? 'Search failed');
    } catch (e) { setError(`Search error: ${String(e)}`); }
    await loadLeads();
    setSearching(false);
  };

  // ═══════════════════════════════════════════════════════════════════════
  //  ANALYZE
  // ═══════════════════════════════════════════════════════════════════════

  const analyzeSingle = async (id: string) => {
    setAnalyzingIds(p => new Set(p).add(id));
    try { await callAppRoute('/places/analyze-leads', { placeLeadIds: [id] }); } catch { /* */ }
    await loadLeads();
    setAnalyzingIds(p => { const s = new Set(p); s.delete(id); return s; });
  };

  const analyzeAll = async () => {
    const ids = leads.filter(l => l.status === 'PENDING').map(l => l.id);
    if (!ids.length) return;
    setAnalyzingAll(true); setInfo('');
    let done = 0;
    for (let i = 0; i < ids.length; i += 10) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const r = await callAppRoute('/places/analyze-leads', { placeLeadIds: ids.slice(i, i + 10) }) as any;
        if (r?.success) done += r.analyzedCount ?? 0;
      } catch { /* continue */ }
      await loadLeads();
    }
    setInfo(`Analyzed ${done} companies`);
    setAnalyzingAll(false);
  };

  // ═══════════════════════════════════════════════════════════════════════
  //  PUSH TO CRM
  // ═══════════════════════════════════════════════════════════════════════

  const doPush = async () => {
    setPushing(true); setInfo('');
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const r = await callAppRoute('/places/push-to-crm', { minScore: 0 }) as any;
      if (r?.success) setInfo(r.message); else setError(r?.error ?? 'Push failed');
    } catch (e) { setError(String(e)); }
    await loadLeads();
    setPushing(false);
  };

  // ═══════════════════════════════════════════════════════════════════════
  //  CLEAR ALL
  // ═══════════════════════════════════════════════════════════════════════

  const doClear = async () => {
    if (!leads.length) return;
    setClearing(true); setInfo('');
    try {
      // Delete all leads via GraphQL mutations
      for (const lead of leads) {
        try {
          await queryGraphQL(`mutation { deleteGooglePlaceLead(id: "${lead.id}") { id } }`);
        } catch { /* continue */ }
      }
      setLeads([]);
      setInfo(`Cleared ${leads.length} leads`);
    } catch { setError('Failed to clear'); }
    setClearing(false);
  };

  // ═══════════════════════════════════════════════════════════════════════
  //  STYLES
  // ═══════════════════════════════════════════════════════════════════════

  const C = {
    page: { fontFamily: 'Inter,-apple-system,sans-serif', padding: 20, overflowY: 'auto' as const, height: '100%', boxSizing: 'border-box' as const, background: '#fafafa' },
    row: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' as const },
    card: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '14px 16px', marginBottom: 14 } as React.CSSProperties,
    input: { border: '1px solid #e2e8f0', borderRadius: 8, padding: '10px 12px', fontSize: 13, color: '#374151', background: '#fff', outline: 'none', width: '100%', boxSizing: 'border-box' as const } as React.CSSProperties,
    btn: (bg: string, off = false): React.CSSProperties => ({ background: off ? '#e5e7eb' : bg, color: off ? '#9ca3af' : '#fff', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 600, cursor: off ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 5 }),
    small: (bg: string, off = false): React.CSSProperties => ({ background: off ? '#f1f5f9' : bg, color: off ? '#94a3b8' : '#fff', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 11, fontWeight: 600, cursor: off ? 'not-allowed' : 'pointer' }),
    badge: (bg: string, fg: string): React.CSSProperties => ({ background: bg, color: fg, borderRadius: 10, padding: '1px 6px', fontSize: 9, fontWeight: 700, display: 'inline-block' }),
    th: { textAlign: 'left' as const, padding: '8px 10px', fontSize: 10, fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textTransform: 'uppercase' as const, letterSpacing: '.04em' } as React.CSSProperties,
    td: { padding: '8px 10px', fontSize: 12, color: '#374151', borderBottom: '1px solid #f1f5f9', verticalAlign: 'top' } as React.CSSProperties,
    alert: (fg: string, bg: string): React.CSSProperties => ({ background: bg, border: `1px solid ${fg}30`, borderRadius: 8, padding: '8px 12px', fontSize: 12, color: fg, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }),
    stat: (color: string, active: boolean): React.CSSProperties => ({ background: active ? `${color}18` : '#fff', border: `1.5px solid ${active ? color : '#e2e8f0'}`, borderRadius: 8, padding: '8px 14px', textAlign: 'center', minWidth: 70, cursor: 'pointer' }),
  };

  // ═══════════════════════════════════════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════════════════════════════════════

  return (
    <div style={C.page}>

      {/* ── Header ────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, flexWrap: 'wrap' as const, gap: 10 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a' }}>Google Places Leads</div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>Search real businesses worldwide via Perplexity AI + Cocolevio scoring</div>
        </div>
        <div style={C.row}>
          <button style={C.btn('#475569', loading)} onClick={async () => { setLoading(true); await loadLeads(); setLoading(false); }} disabled={loading}>
            {loading ? 'Loading...' : 'Refresh'}
          </button>
          <button style={C.btn('#dc2626', clearing || !total)} onClick={doClear} disabled={clearing || !total}>
            {clearing ? 'Clearing...' : 'Clear All'}
          </button>
          <button style={C.btn('#7c3aed', analyzingAll || !pending)} onClick={analyzeAll} disabled={analyzingAll || !pending}>
            {analyzingAll ? 'Analyzing...' : `Analyze All (${pending})`}
          </button>
          <button style={C.btn('#059669', pushing || !analyzed)} onClick={doPush} disabled={pushing || !analyzed}>
            {pushing ? 'Pushing...' : `Push to CRM`}
          </button>
        </div>
      </div>

      {/* ── Messages ──────────────────────────────────────────────── */}
      {error && <div style={C.alert('#dc2626','#fef2f2')}>{error}<button onClick={() => setError('')} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>x</button></div>}
      {info && !error && <div style={C.alert('#0369a1','#eff6ff')}>{info}</div>}

      {/* ── Search Card ───────────────────────────────────────────── */}
      <div style={C.card}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '.05em', marginBottom: 10 }}>Search Businesses</div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' as const }}>
          {/* Business type */}
          <div style={{ flex: '1 1 200px' }}>
            <input style={C.input} placeholder="Business type, e.g. IT consulting" value={bizType} onChange={e => setBizType(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') void doSearch(); }} />
          </div>

          <span style={{ fontSize: 13, color: '#94a3b8', fontWeight: 600 }}>in</span>

          {/* City with autocomplete */}
          <div style={{ flex: '1 1 220px', position: 'relative' }}>
            <input style={C.input} placeholder="City, e.g. Austin, TX" value={cityVal} autoComplete="off"
              onChange={e => { setCityVal(e.target.value); setCityDrop(true); setCityIdx(-1); }}
              onFocus={() => { if (blurRef.current) clearTimeout(blurRef.current); setCityDrop(true); }}
              onBlur={() => { blurRef.current = setTimeout(() => setCityDrop(false), 200); }}
              onKeyDown={e => {
                const vis = cityList.slice(0, 30);
                if (e.key === 'ArrowDown' && cityDrop) { e.preventDefault(); setCityIdx(i => Math.min(i + 1, vis.length - 1)); }
                else if (e.key === 'ArrowUp' && cityDrop) { e.preventDefault(); setCityIdx(i => Math.max(i - 1, -1)); }
                else if (e.key === 'Enter') { e.preventDefault(); if (cityDrop && cityIdx >= 0) { setCityVal(vis[cityIdx]); setCityDrop(false); } else { setCityDrop(false); void doSearch(); } }
                else if (e.key === 'Escape') setCityDrop(false);
              }}
            />
            {cityDrop && cityList.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, boxShadow: '0 4px 16px rgba(0,0,0,.12)', zIndex: 9999, maxHeight: 240, overflowY: 'auto', marginTop: 4 }}>
                {cityList.slice(0, 30).map((c, i) => (
                  <div key={c} onMouseDown={() => { setCityVal(c); setCityDrop(false); }} onMouseEnter={() => setCityIdx(i)}
                    style={{ padding: '7px 12px', cursor: 'pointer', fontSize: 13, background: i === cityIdx ? '#eff6ff' : 'transparent', color: i === cityIdx ? '#1d4ed8' : '#374151', borderBottom: i < Math.min(cityList.length, 30) - 1 ? '1px solid #f8fafc' : 'none' }}>
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <label style={{ fontSize: 11, color: '#64748b', whiteSpace: 'nowrap' }}>Max:</label>
            <input type="number" value={maxLeads} min={5} max={100} onChange={e => setMaxLeads(Number(e.target.value))}
              style={{ width: 50, border: '1px solid #e2e8f0', borderRadius: 6, padding: '8px 6px', fontSize: 13, textAlign: 'center' as const, outline: 'none' }} />
          </div>
          <button style={C.btn('#2563eb', searching || !fullQuery.trim())} onClick={doSearch} disabled={searching || !fullQuery.trim()}>
            {searching ? 'Searching...' : 'Search'}
          </button>
        </div>

        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6 }}>Powered by Perplexity AI web search — works for any city worldwide</div>
      </div>

      {/* ── Stats Bar ─────────────────────────────────────────────── */}
      {total > 0 && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' as const }}>
          {([['ALL', 'Total', total, '#64748b'], ['PENDING', 'Pending', pending, '#d97706'], ['ANALYZED', 'Analyzed', analyzed, '#2563eb'], ['PUSHED', 'In CRM', pushed, '#16a34a']] as const).map(([key, label, count, color]) => (
            <div key={key} style={C.stat(color, filter === key)} onClick={() => setFilter(key)}>
              <div style={{ fontSize: 20, fontWeight: 800, color, lineHeight: 1 }}>{count}</div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── Table ─────────────────────────────────────────────────── */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>Loading leads...</div>
      ) : total === 0 ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>
          <div style={{ fontWeight: 600, color: '#374151', fontSize: 15, marginBottom: 6 }}>No leads yet</div>
          <div>Search for businesses above to get started</div>
        </div>
      ) : (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ ...C.th, width: '17%' }}>Business</th>
                <th style={{ ...C.th, width: '13%' }}>Location</th>
                <th style={{ ...C.th, width: '7%' }}>Rating</th>
                <th style={{ ...C.th, width: '6%' }}>Links</th>
                <th style={{ ...C.th, width: '20%' }}>Company Intel</th>
                <th style={{ ...C.th, width: '19%' }}>Opportunity</th>
                <th style={{ ...C.th, width: '6%' }}>Score</th>
                <th style={{ ...C.th, width: '6%' }}>Status</th>
                <th style={{ ...C.th, width: '4%' }}>AI</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(lead => {
                const busy = analyzingIds.has(lead.id);
                let ai: Record<string, unknown> | null = null;
                if (lead.aiAnalysis) try { ai = JSON.parse(lead.aiAnalysis) as Record<string, unknown>; } catch { /* */ }

                return (
                  <tr key={lead.id} style={{ background: lead.pushedToLeads ? '#f0fdf4' : 'transparent' }}>
                    {/* Name */}
                    <td style={C.td}>
                      <div style={{ fontWeight: 600, color: '#0f172a', fontSize: 12 }}>{lead.name}</div>
                      {lead.categories && <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1 }}>{trunc(lead.categories, 40)}</div>}
                    </td>
                    {/* Location */}
                    <td style={{ ...C.td, fontSize: 11, color: '#64748b' }}>{trunc(lead.businessAddress, 50)}</td>
                    {/* Rating */}
                    <td style={{ ...C.td, textAlign: 'center' }}>
                      {lead.rating ? <>
                        <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: 12 }}>{lead.rating.toFixed(1)}</span>
                        <span style={{ color: '#f59e0b', fontSize: 11 }}> &#9733;</span>
                        {lead.reviewCount ? <div style={{ fontSize: 9, color: '#94a3b8' }}>{lead.reviewCount} rev</div> : null}
                      </> : <span style={{ color: '#cbd5e1', fontSize: 11 }}>-</span>}
                    </td>
                    {/* Links */}
                    <td style={C.td}>
                      {lead.website && <div><a href={lead.website} target="_blank" rel="noreferrer" style={{ color: '#3b82f6', fontSize: 10, textDecoration: 'none' }}>Web</a></div>}
                      {lead.googleMapsUrl && <div><a href={lead.googleMapsUrl} target="_blank" rel="noreferrer" style={{ color: '#16a34a', fontSize: 10, textDecoration: 'none' }}>Map</a></div>}
                    </td>
                    {/* Intel */}
                    <td style={C.td}>
                      {busy ? <span style={{ color: '#7c3aed', fontSize: 11 }}>Researching...</span>
                        : lead.companySummary ? <div>
                            <div style={{ fontSize: 11, color: '#374151', marginBottom: 2 }}>{trunc(lead.companySummary, 90)}</div>
                            {ai?.industry && <span style={C.badge('#e0f2fe', '#0369a1')}>{String(ai.industry)}</span>}
                          </div>
                        : <span style={{ color: '#cbd5e1', fontSize: 11 }}>-</span>}
                    </td>
                    {/* Opportunity */}
                    <td style={C.td}>
                      {lead.recommendedSolution ? <div>
                        <div style={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' as const, marginBottom: 2 }}>
                          <span style={C.badge('#fee2e2', '#dc2626')}>{lead.replacesSaas || '?'}</span>
                          <span style={{ color: '#94a3b8', fontSize: 8 }}>&rarr;</span>
                          <span style={C.badge('#dcfce7', '#15803d')}>{lead.recommendedSolution}</span>
                        </div>
                        {lead.estimatedSavings && <div style={{ fontSize: 10, color: '#16a34a', fontWeight: 600 }}>Save {lead.estimatedSavings}</div>}
                      </div> : <span style={{ color: '#cbd5e1', fontSize: 11 }}>-</span>}
                    </td>
                    {/* Score */}
                    <td style={{ ...C.td, textAlign: 'center' }}>
                      {lead.status !== 'PENDING' ? <div>
                        <div style={{ background: '#f1f5f9', borderRadius: 4, height: 5, marginBottom: 2 }}>
                          <div style={{ height: '100%', width: `${lead.opportunityScore}%`, background: scoreColor(lead.opportunityScore), borderRadius: 4 }} />
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 800, color: scoreColor(lead.opportunityScore) }}>{lead.opportunityScore}</span>
                      </div> : <span style={{ color: '#cbd5e1' }}>-</span>}
                    </td>
                    {/* Status */}
                    <td style={C.td}>
                      {lead.pushedToLeads ? <span style={C.badge('#dcfce7', '#15803d')}>CRM</span>
                        : lead.status === 'ANALYZED' ? <span style={C.badge('#dbeafe', '#1d4ed8')}>Done</span>
                        : <span style={C.badge('#fef9c3', '#b45309')}>New</span>}
                    </td>
                    {/* AI */}
                    <td style={{ ...C.td, textAlign: 'center' }}>
                      {lead.status === 'PENDING'
                        ? <button style={C.small(busy ? '#94a3b8' : '#7c3aed', busy)} onClick={() => analyzeSingle(lead.id)} disabled={busy}>{busy ? '..' : 'AI'}</button>
                        : <span style={{ color: '#94a3b8', fontSize: 10 }}>ok</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: GOOGLE_PLACES_FC_IDENTIFIER,
  name: 'google-places-scraper',
  component: GooglePlacesScraper,
});
