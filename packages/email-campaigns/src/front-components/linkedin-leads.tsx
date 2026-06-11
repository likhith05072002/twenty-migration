import { defineFrontComponent } from 'twenty-sdk/define';
import React, { useState, useEffect, useCallback } from 'react';

import { LINKEDIN_LEADS_FC_IDENTIFIER } from 'src/constants/universal-identifiers';
import { callAppRoute } from 'src/front-components/call-app-route';

// ── Types ──────────────────────────────────────────────────────────────────

type LinkedinLead = {
  id: string;
  url: string;
  snippet: string;
  foundDate: string;
  status: 'PENDING' | 'VALID' | 'INVALID';
  intent: string;
  category: string;
  pushed: boolean;
  createdAt: string;
};

type Stats = {
  total: number;
  valid: number;
  pending: number;
  invalid: number;
  pushed: number;
  byCategory: Record<string, number>;
};

type GetResult = { leads: LinkedinLead[]; stats: Stats };
type SearchResult = { success: boolean; newCount: number; totalFound: number; error?: string };
type ValidateResult = { success: boolean; validCount: number; invalidCount: number; results: Array<{ id: string; url: string; valid: boolean; category: string; intent: string }>; message?: string; error?: string };
type PushResult = { success: boolean; pushed: number; groupName: string; message: string; error?: string };

// ── Default search prompt (shown/editable in UI) ───────────────────────────

const DEFAULT_SEARCH_PROMPT = `Search the web RIGHT NOW for LinkedIn posts where people are discussing any of these topics — these are potential leads for Cocolevio, which offers open-source CRM implementation (Twenty CRM) and HubSpot migration services:

**HubSpot complaints / alternatives:**
- Saying HubSpot is too expensive or overkill for their team size
- Asking for HubSpot alternatives or cheaper CRM options
- Complaining about HubSpot pricing increases
- Actively looking to switch away from HubSpot

**Jira complaints / alternatives:**
- Saying Jira is too expensive, complex, or overkill
- Asking for Jira alternatives or simpler project management tools
- Complaining about Atlassian pricing or licensing

**Open-source / CRM evaluation:**
- People asking for open-source CRM recommendations
- Discussions about switching to open-source to save SaaS costs
- Startup founders or SMB operators evaluating CRM tools
- People mentioning Twenty CRM, ERPNext, Odoo, Monica CRM, or other open-source alternatives

I need ACTUAL LinkedIn post URLs (https://www.linkedin.com/posts/... or https://www.linkedin.com/feed/update/...).

For each post, list:
- The full LinkedIn URL
- A 1-2 sentence summary of what the post is about and why it indicates a buying intent

Find exactly 10 different LinkedIn posts. Only include real, verifiable URLs.`;

// ── Category config ────────────────────────────────────────────────────────

const CAT_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  HUBSPOT:    { label: 'HubSpot',        color: '#c2410c', bg: '#fff7ed' },
  JIRA:       { label: 'Jira',           color: '#1d4ed8', bg: '#eff6ff' },
  OPENSOURCE: { label: 'Open Source',    color: '#7e22ce', bg: '#faf5ff' },
  COCOLEVIO:  { label: 'Cocolevio Lead', color: '#15803d', bg: '#f0fdf4' },
  OTHER:      { label: 'Other',          color: '#6b7280', bg: '#f3f4f6' },
};

const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string }> = {
  PENDING: { color: '#b45309', bg: '#fef9c3', label: 'Pending' },
  VALID:   { color: '#15803d', bg: '#dcfce7', label: 'Valid' },
  INVALID: { color: '#dc2626', bg: '#fee2e2', label: 'Invalid' },
};

function truncate(s: string, n: number) {
  return s && s.length > n ? s.slice(0, n) + '…' : s ?? '';
}

function shortUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?linkedin\.com\//, '').slice(0, 60);
}

// ── Component ─────────────────────────────────────────────────────────────

const LinkedinLeadsPage = () => {
  const [leads, setLeads] = useState<LinkedinLead[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, valid: 0, pending: 0, invalid: 0, pushed: 0, byCategory: {} });
  const [loading, setLoading] = useState(true);
  const [catFilter, setCatFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [searching, setSearching] = useState(false);
  const [validating, setValidating] = useState(false);
  const [pushing, setPushing] = useState(false);

  const [searchMsg, setSearchMsg] = useState('');
  const [validateLog, setValidateLog] = useState<ValidateResult['results']>([]);
  const [pushMsg, setPushMsg] = useState('');
  const [error, setError] = useState('');

  // Search prompt panel
  const [promptOpen, setPromptOpen] = useState(false);
  const [searchPrompt, setSearchPrompt] = useState(DEFAULT_SEARCH_PROMPT);
  const [maxLeads, setMaxLeads] = useState(10);

  const loadLeads = useCallback(async () => {
    try {
      const data = await callAppRoute('/linkedin-leads/get', {
        ...(statusFilter ? { status: statusFilter } : {}),
        ...(catFilter ? { category: catFilter } : {}),
      }) as GetResult;
      setLeads(data.leads ?? []);
      setStats(data.stats ?? { total: 0, valid: 0, pending: 0, invalid: 0, pushed: 0, byCategory: {} });
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }, [catFilter, statusFilter]);

  useEffect(() => { void loadLeads(); }, [loadLeads]);

  const handleSearch = async () => {
    setSearching(true);
    setSearchMsg('');
    setError('');
    setPromptOpen(false);
    try {
      const res = await callAppRoute('/linkedin-leads/search', {
        prompt: searchPrompt.trim() || undefined,
        maxResults: maxLeads,
      }) as SearchResult;
      if (!res.success) {
        setError(res.error ?? 'Search failed');
      } else {
        setSearchMsg(`Found ${res.totalFound} LinkedIn URLs — ${res.newCount} new leads added`);
        await loadLeads();
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setSearching(false);
    }
  };

  const handleValidate = async () => {
    setValidating(true);
    setValidateLog([]);
    setError('');
    try {
      const res = await callAppRoute('/linkedin-leads/validate', {}) as ValidateResult;
      if (!res.success) {
        setError(res.error ?? 'Validation failed');
      } else {
        setValidateLog(res.results ?? []);
        await loadLeads();
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setValidating(false);
    }
  };

  // Research agent — deep research on pushed LinkedIn leads
  const [researching, setResearching] = useState(false);
  const [researchMsg, setResearchMsg] = useState('');

  const handleResearch = async () => {
    setResearching(true);
    setResearchMsg('');
    setError('');
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const res = await callAppRoute('/linkedin-leads/research', { groupName: 'linkedin' }) as any;
      if (res?.success) {
        setResearchMsg(res.message ?? `Researched ${res.researched} leads`);
        // Keep running if there are remaining leads
        let remaining = res.remaining ?? 0;
        while (remaining > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const next = await callAppRoute('/linkedin-leads/research', { groupName: 'linkedin' }) as any;
          if (!next?.success || (next.researched ?? 0) === 0) break;
          remaining = next.remaining ?? 0;
          setResearchMsg(`Researched ${(res.researched ?? 0) + (next.researched ?? 0)} leads... ${remaining} remaining`);
        }
        setResearchMsg(`Research complete! Author data added to LinkedIn leads.`);
      } else {
        setError(res?.error ?? 'Research failed');
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setResearching(false);
    }
  };

  const handlePush = async () => {
    setPushing(true);
    setPushMsg('');
    setError('');
    try {
      const res = await callAppRoute('/linkedin-leads/push', {}) as PushResult;
      if (!res.success) {
        setError(res.error ?? 'Push failed');
      } else {
        setPushMsg(res.message);
        await loadLeads();
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setPushing(false);
    }
  };

  const pushableCount = leads.filter((l) => l.status === 'VALID' && !l.pushed).length;

  // ── Styles ───────────────────────────────────────────────────────────────
  const s = {
    wrap: { fontFamily: 'Inter, sans-serif', padding: '24px', height: '100%', boxSizing: 'border-box' as const, overflowY: 'auto' as const, background: '#fafafa' },

    // Header
    header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px', gap: '16px', flexWrap: 'wrap' as const },
    titleBlock: {},
    title: { fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' },
    subtitle: { fontSize: '13px', color: '#64748b', marginTop: '4px' },
    actions: { display: 'flex', gap: '10px', flexWrap: 'wrap' as const, alignItems: 'center' },

    // Buttons
    btnSearch: { background: 'linear-gradient(135deg, #0ea5e9, #3b82f6)', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap' as const } as React.CSSProperties,
    btnValidate: { background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap' as const } as React.CSSProperties,
    btnPush: { background: pushableCount > 0 ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)' : '#e5e7eb', color: pushableCount > 0 ? '#fff' : '#9ca3af', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '13px', fontWeight: 600, cursor: pushableCount > 0 ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap' as const } as React.CSSProperties,
    btnDisabled: { opacity: 0.55, cursor: 'not-allowed' as const },
    btnPrompt: { background: promptOpen ? '#f1f5f9' : '#fff', color: '#475569', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' as const } as React.CSSProperties,

    // Search prompt panel
    promptPanel: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', marginBottom: '16px' },
    promptHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
    promptTitle: { fontSize: '13px', fontWeight: 700, color: '#374151' },
    promptHint: { fontSize: '11px', color: '#94a3b8', marginBottom: '8px' },
    promptTextarea: { width: '100%', minHeight: '200px', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', fontSize: '12px', fontFamily: 'monospace', color: '#374151', background: '#fafafa', resize: 'vertical' as const, boxSizing: 'border-box' as const, outline: 'none' },
    promptActions: { display: 'flex', gap: '8px', marginTop: '10px', alignItems: 'center' },
    btnReset: { background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px 12px', fontSize: '12px', cursor: 'pointer', color: '#64748b' } as React.CSSProperties,

    // Stats bar
    statsBar: { display: 'flex', gap: '10px', marginBottom: '18px', flexWrap: 'wrap' as const },
    statCard: (color: string, bg: string) => ({ background: bg, border: `1px solid ${color}30`, borderRadius: '10px', padding: '10px 16px', minWidth: '90px', textAlign: 'center' as const }),
    statNum: (color: string) => ({ fontSize: '22px', fontWeight: 800, color, lineHeight: 1 }),
    statLabel: { fontSize: '11px', color: '#64748b', marginTop: '3px', fontWeight: 500 },

    // Messages
    msgBox: (color: string, bg: string) => ({ background: bg, border: `1px solid ${color}40`, borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color, marginBottom: '14px' }),

    // Validate log
    valLog: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px' },
    valEntry: (_valid: boolean) => ({ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: '12px' }),
    valVerdict: (valid: boolean) => ({ fontWeight: 700, color: valid ? '#15803d' : '#dc2626', flexShrink: 0, width: '52px' }),

    // Filters
    filterRow: { display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' as const, alignItems: 'center' },
    filterLabel: { fontSize: '12px', color: '#64748b' },
    catTab: (active: boolean, color: string, _bg: string) => ({
      background: active ? color : '#fff',
      color: active ? '#fff' : '#374151',
      border: `1px solid ${active ? color : '#e5e7eb'}`,
      borderRadius: '20px',
      padding: '4px 12px',
      fontSize: '12px',
      fontWeight: 600,
      cursor: 'pointer',
    }) as React.CSSProperties,

    // Table
    tableWrap: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' as const },
    th: { textAlign: 'left' as const, padding: '10px 14px', fontSize: '11px', fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textTransform: 'uppercase' as const, letterSpacing: '0.04em' },
    td: { padding: '10px 14px', fontSize: '12px', color: '#374151', borderBottom: '1px solid #f1f5f9', verticalAlign: 'top' as const },
    catBadge: (cat: string) => {
      const cfg = CAT_CONFIG[cat] ?? CAT_CONFIG.OTHER;
      return { background: cfg.bg, color: cfg.color, borderRadius: '20px', padding: '2px 8px', fontSize: '10px', fontWeight: 700, display: 'inline-block', whiteSpace: 'nowrap' as const };
    },
    statusBadge: (status: string) => {
      const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.PENDING;
      return { background: cfg.bg, color: cfg.color, borderRadius: '20px', padding: '2px 8px', fontSize: '10px', fontWeight: 700, display: 'inline-block', whiteSpace: 'nowrap' as const };
    },
    pushedBadge: { background: '#dcfce7', color: '#15803d', borderRadius: '20px', padding: '2px 8px', fontSize: '10px', fontWeight: 700, display: 'inline-block' },
    empty: { textAlign: 'center' as const, padding: '48px', color: '#94a3b8' },
  };

  return (
    <div style={s.wrap}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.titleBlock}>
          <div style={s.title}>
            <span style={{ fontSize: '22px' }}>💼</span>
            LinkedIn Leads AI
          </div>
          <div style={s.subtitle}>
            AI-powered LinkedIn post search for potential Cocolevio customers
          </div>
        </div>
        <div style={s.actions}>
          <button
            style={s.btnPrompt}
            onClick={() => setPromptOpen(o => !o)}
            title="View/edit the search prompt sent to Perplexity AI"
          >
            ✏️ {promptOpen ? 'Hide Prompt' : 'Edit Search Prompt'}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <label style={{ fontSize: 11, color: '#64748b', whiteSpace: 'nowrap' }}>Max:</label>
            <input type="number" value={maxLeads} min={5} max={50} onChange={e => setMaxLeads(Number(e.target.value))}
              style={{ width: 48, border: '1px solid #e2e8f0', borderRadius: 6, padding: '6px 4px', fontSize: 13, textAlign: 'center' as const, outline: 'none' }} />
          </div>
          <button
            style={{ ...s.btnSearch, ...(searching ? s.btnDisabled : {}) }}
            onClick={handleSearch}
            disabled={searching || validating || pushing}
          >
            {searching ? '⏳' : '🔍'} {searching ? 'Searching…' : 'Search LinkedIn'}
          </button>
          <button
            style={{ ...s.btnValidate, ...(validating ? s.btnDisabled : {}) }}
            onClick={handleValidate}
            disabled={searching || validating || pushing || stats.pending === 0}
          >
            {validating ? '⏳' : '✓'} {validating ? 'Validating…' : `Validate (${stats.pending})`}
          </button>
          <button
            style={s.btnPush}
            onClick={handlePush}
            disabled={pushing || pushableCount === 0 || searching || validating}
          >
            {pushing ? '⏳' : '🚀'} {pushing ? 'Pushing…' : `Push to CRM (${pushableCount})`}
          </button>
          <button
            style={{ ...s.btnValidate, background: researching ? '#9ca3af' : '#7c3aed' }}
            onClick={handleResearch}
            disabled={researching || searching || validating}
          >
            {researching ? '⏳' : '🧠'} {researching ? 'Researching…' : 'Research Authors'}
          </button>
        </div>
      </div>

      {/* Search Prompt Panel */}
      {promptOpen && (
        <div style={s.promptPanel}>
          <div style={s.promptHeader}>
            <span style={s.promptTitle}>🔎 Perplexity AI Search Prompt</span>
          </div>
          <div style={s.promptHint}>
            This prompt is sent to Perplexity AI (sonar-pro-search) to find LinkedIn posts. Edit it to target different audiences or use cases.
          </div>
          <textarea
            style={s.promptTextarea}
            value={searchPrompt}
            onChange={(e) => setSearchPrompt(e.target.value)}
            spellCheck={false}
          />
          <div style={s.promptActions}>
            <button style={s.btnReset} onClick={() => setSearchPrompt(DEFAULT_SEARCH_PROMPT)}>
              ↺ Reset to default
            </button>
            <span style={{ fontSize: '11px', color: '#94a3b8' }}>
              Changes apply only to the next Search run
            </span>
            <div style={{ flex: 1 }} />
            <button
              style={{ ...s.btnSearch, ...(searching ? s.btnDisabled : {}), fontSize: '12px', padding: '7px 14px' }}
              onClick={handleSearch}
              disabled={searching || validating || pushing}
            >
              {searching ? '⏳ Searching…' : '🔍 Run this prompt'}
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={s.statsBar}>
        <div style={s.statCard('#64748b', '#f8fafc')}>
          <div style={s.statNum('#0f172a')}>{stats.total}</div>
          <div style={s.statLabel}>Total</div>
        </div>
        <div style={s.statCard('#15803d', '#f0fdf4')}>
          <div style={s.statNum('#15803d')}>{stats.valid}</div>
          <div style={s.statLabel}>Valid</div>
        </div>
        <div style={s.statCard('#b45309', '#fef9c3')}>
          <div style={s.statNum('#b45309')}>{stats.pending}</div>
          <div style={s.statLabel}>Pending</div>
        </div>
        <div style={s.statCard('#dc2626', '#fef2f2')}>
          <div style={s.statNum('#dc2626')}>{stats.invalid}</div>
          <div style={s.statLabel}>Invalid</div>
        </div>
        <div style={s.statCard('#7c3aed', '#faf5ff')}>
          <div style={s.statNum('#7c3aed')}>{stats.pushed}</div>
          <div style={s.statLabel}>In CRM</div>
        </div>
        {Object.entries(stats.byCategory).map(([cat, count]) => {
          const cfg = CAT_CONFIG[cat] ?? CAT_CONFIG.OTHER;
          return (
            <div key={cat} style={s.statCard(cfg.color, cfg.bg)}>
              <div style={s.statNum(cfg.color)}>{count}</div>
              <div style={s.statLabel}>{cfg.label}</div>
            </div>
          );
        })}
      </div>

      {/* Messages */}
      {error && (
        <div style={s.msgBox('#dc2626', '#fef2f2')}>
          ⚠️ {error}
          <button onClick={() => setError('')} style={{ marginLeft: '8px', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>✕</button>
        </div>
      )}
      {searchMsg && !error && (
        <div style={s.msgBox('#0369a1', '#eff6ff')}>
          🔍 {searchMsg}
        </div>
      )}
      {pushMsg && !error && (
        <div style={s.msgBox('#15803d', '#f0fdf4')}>
          🚀 {pushMsg}
        </div>
      )}
      {researchMsg && !error && (
        <div style={s.msgBox('#7c3aed', '#faf5ff')}>
          🧠 {researchMsg}
        </div>
      )}

      {/* Validate log */}
      {validateLog.length > 0 && (
        <div style={s.valLog}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', marginBottom: '8px', textTransform: 'uppercase' as const, letterSpacing: '0.06em' }}>
            🤖 AI Validation Results — {validateLog.filter(r => r.valid).length} valid, {validateLog.filter(r => !r.valid).length} invalid
          </div>
          <div style={{ maxHeight: '200px', overflowY: 'auto' as const }}>
            {validateLog.map((r) => (
              <div key={r.id} style={s.valEntry(r.valid)}>
                <span style={s.valVerdict(r.valid)}>{r.valid ? '✓ VALID' : '✗ INVALID'}</span>
                <span style={{ color: '#64748b', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>
                  {shortUrl(r.url)}
                </span>
                {r.category && <span style={s.catBadge(r.category)}>{CAT_CONFIG[r.category]?.label ?? r.category}</span>}
                {r.intent && <span style={{ color: '#475569', fontSize: '11px', maxWidth: '240px' }}>{truncate(r.intent, 80)}</span>}
              </div>
            ))}
          </div>
          <button onClick={() => setValidateLog([])} style={{ marginTop: '8px', background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '3px 10px', fontSize: '11px', cursor: 'pointer', color: '#64748b' }}>
            Dismiss
          </button>
        </div>
      )}

      {/* Category + Status filters */}
      <div style={s.filterRow}>
        <span style={s.filterLabel}>Category:</span>
        <button
          style={s.catTab(catFilter === '', '#0f172a', '#f8fafc')}
          onClick={() => setCatFilter('')}
        >
          All ({stats.total})
        </button>
        {Object.entries(CAT_CONFIG).map(([key, cfg]) => {
          const count = stats.byCategory[key] ?? 0;
          if (count === 0) return null;
          return (
            <button
              key={key}
              style={s.catTab(catFilter === key, cfg.color, cfg.bg)}
              onClick={() => setCatFilter(catFilter === key ? '' : key)}
            >
              {cfg.label} ({count})
            </button>
          );
        })}
      </div>
      <div style={{ ...s.filterRow, marginBottom: '16px' }}>
        <span style={s.filterLabel}>Status:</span>
        {(['', 'PENDING', 'VALID', 'INVALID'] as const).map((st) => {
          const cfg = st ? (STATUS_CONFIG[st] ?? STATUS_CONFIG.PENDING) : { color: '#0f172a', bg: '#f8fafc', label: 'All' };
          const count = st === '' ? stats.total : st === 'PENDING' ? stats.pending : st === 'VALID' ? stats.valid : stats.invalid;
          return (
            <button
              key={st}
              style={s.catTab(statusFilter === st, cfg.color, cfg.bg)}
              onClick={() => setStatusFilter(statusFilter === st && st !== '' ? '' : st)}
            >
              {st || 'All'} ({count})
            </button>
          );
        })}
      </div>

      {/* Table */}
      {loading ? (
        <div style={s.empty}>Loading…</div>
      ) : leads.length === 0 ? (
        <div style={s.empty}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>💼</div>
          <div style={{ fontWeight: 600, color: '#374151', marginBottom: '6px' }}>No leads yet</div>
          <div>Click <strong>Search LinkedIn</strong> to find potential Cocolevio customers</div>
        </div>
      ) : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                <th style={{ ...s.th, width: '30%' }}>LinkedIn URL</th>
                <th style={s.th}>Category</th>
                <th style={s.th}>Status</th>
                <th style={{ ...s.th, width: '38%' }}>AI Intent</th>
                <th style={s.th}>Found</th>
                <th style={s.th}>CRM</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} style={{ background: lead.status === 'INVALID' ? '#fffafa' : 'transparent' }}>
                  <td style={s.td}>
                    <a
                      href={lead.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '11px', wordBreak: 'break-all' as const }}
                    >
                      {shortUrl(lead.url)}
                    </a>
                  </td>
                  <td style={s.td}>
                    {lead.category ? <span style={s.catBadge(lead.category)}>{CAT_CONFIG[lead.category]?.label ?? lead.category}</span> : '—'}
                  </td>
                  <td style={s.td}>
                    <span style={s.statusBadge(lead.status ?? 'PENDING')}>
                      {STATUS_CONFIG[lead.status]?.label ?? lead.status}
                    </span>
                  </td>
                  <td style={{ ...s.td, color: '#475569', fontStyle: lead.intent ? 'italic' : 'normal' }}>
                    {truncate(lead.intent, 120) || <span style={{ color: '#94a3b8' }}>—</span>}
                  </td>
                  <td style={{ ...s.td, whiteSpace: 'nowrap' as const, color: '#94a3b8' }}>
                    {lead.foundDate || '—'}
                  </td>
                  <td style={s.td}>
                    {lead.pushed ? (
                      <span style={s.pushedBadge}>✓ Pushed</span>
                    ) : lead.status === 'VALID' ? (
                      <span style={{ color: '#94a3b8', fontSize: '11px' }}>Ready</span>
                    ) : (
                      <span style={{ color: '#cbd5e1', fontSize: '11px' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: LINKEDIN_LEADS_FC_IDENTIFIER,
  name: 'linkedin-leads',
  component: LinkedinLeadsPage,
});
