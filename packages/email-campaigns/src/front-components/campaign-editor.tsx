import { useState, useEffect } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { enqueueSnackbar } from 'twenty-sdk/front-component';
import { callAppRoute } from 'src/front-components/call-app-route';
import { CAMPAIGN_EDITOR_FC_IDENTIFIER } from 'src/constants/universal-identifiers';

const PEOPLE_VARS = ['firstName', 'lastName', 'email', 'phone', 'jobTitle', 'city'];
const COMPANY_VARS = [
  'name', 'industry', 'email', 'phone', 'website', 'address', 'employees',
  'ownerDecisionMaker', 'ownerLinkedin', 'aiOpportunityInsight', 'leadScore',
  'coldEmailMessage', 'linkedinMessage', 'description', 'linkedinLink',
];

const SAMPLE: Record<string, string> = {
  firstName: 'John', lastName: 'Doe', email: 'john@acme.com', phone: '(512) 555-0100',
  jobTitle: 'CEO', city: 'Austin', name: 'Acme Corp', industry: 'Technology',
  website: 'acme.com', address: 'Austin, TX', employees: '50',
  ownerDecisionMaker: 'John Doe (CEO)', ownerLinkedin: 'linkedin.com/in/johndoe',
  aiOpportunityInsight: 'AI automation', leadScore: '9',
  coldEmailMessage: 'Cold email preview', linkedinMessage: 'LinkedIn preview',
  description: 'Leading tech company', linkedinLink: 'linkedin.com/company/acme',
};

const T1 = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;">
<tr><td style="background:#ffffff;padding:24px;text-align:center;border-bottom:3px solid #2ecc71;">
<img src="https://cocolevio.com/wp-content/uploads/2021/08/cocolevio.webp" alt="Cocolevio" style="max-width:200px;height:auto;">
</td></tr>
<tr><td style="padding:32px 24px;">
<p style="font-size:16px;color:#333;">Hi {{firstName}},</p>
<p style="font-size:16px;color:#333;line-height:1.6;">I'm reaching out from Cocolevio, an Austin-based AI tech services firm. We help companies like {{name}} leverage artificial intelligence to compete and win.</p>
<p style="font-size:16px;color:#333;line-height:1.6;">Recent advances in generative AI are creating real, measurable impact for firms like yours - ranging from intelligent automation of document-heavy workflows, AI-powered client communication tools, and custom-trained assistants that help your team move faster with less manual effort.</p>
<table cellpadding="0" cellspacing="0" style="margin:24px 0;"><tr><td style="background:#2ecc71;border-radius:6px;padding:14px 28px;">
<a href="https://cocolevio.com/services" style="color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;">Explore Our AI Services</a>
</td></tr></table>
<p style="font-size:16px;color:#333;">Please let me know if you are open to setting up a short discussion over the next week or two.</p>
</td></tr>
<tr><td style="padding:0 24px 24px;">
<table cellpadding="0" cellspacing="0" width="100%" style="border-top:2px solid #e5e7eb;padding-top:20px;">
<tr>
<td style="vertical-align:top;width:180px;padding-right:16px;">
<p style="margin:0;font-size:16px;font-weight:bold;color:#1a1a2e;">Likhith S</p>
<p style="margin:2px 0;font-size:13px;color:#555;">AI & Full Stack Developer</p>
<p style="margin:2px 0;font-size:13px;color:#555;">Cocolevio LLC</p>
</td>
<td style="vertical-align:top;border-left:2px solid #e5e7eb;padding-left:16px;">
<p style="margin:0;font-size:13px;color:#555;">&#9990; +91 86187 44060</p>
<p style="margin:2px 0;font-size:13px;color:#555;">&#9993; slikhith@cocolevio.com</p>
<p style="margin:2px 0;font-size:13px;color:#555;">&#127760; <a href="https://www.cocolevio.com" style="color:#2ecc71;text-decoration:none;">www.cocolevio.com</a></p>
<p style="margin:2px 0;font-size:12px;color:#888;">Cocolevio India LLP, Unit No 20, Tower-c, Floor-4th I-Thum Tower, Sector-62, Noida, UP 201309</p>
</td>
</tr>
</table>
</td></tr>
<tr><td style="background:#f8f9fa;padding:12px 24px;text-align:center;font-size:11px;color:#999;">
<p style="margin:0;">Cocolevio LLC, 1800 E. 4th Street Unit 123, Austin, TX 78702, USA, (512) 222-5730</p>
<p style="margin:4px 0 0;"><a href="#" style="color:#999;">Unsubscribe</a> | <a href="https://cocolevio.com" style="color:#999;">Website</a></p>
</td></tr></table></body></html>`;

const T2 = `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#fff;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fff;">
<tr><td style="padding:24px;text-align:center;border-bottom:2px solid #2ecc71;">
<img src="https://cocolevio.com/wp-content/uploads/2021/08/cocolevio.webp" alt="Cocolevio" style="max-width:180px;height:auto;">
</td></tr>
<tr><td style="padding:32px 24px;">
<p style="font-size:16px;color:#111;line-height:1.7;">Hi {{firstName}},</p>
<p style="font-size:16px;color:#111;line-height:1.7;">Quick note - I came across {{name}} and was impressed by what you're building. We specialize in helping companies like yours implement AI solutions that drive real results.</p>
<p style="font-size:16px;color:#111;line-height:1.7;">Open to a 15-min chat this week?</p>
<p style="font-size:16px;color:#111;line-height:1.7;margin-top:24px;">Best,<br><strong>Likhith S</strong><br>Cocolevio LLC</p>
</td></tr>
<tr><td style="background:#f8f9fa;padding:12px 24px;text-align:center;font-size:11px;color:#999;">
<p style="margin:0;">Cocolevio LLC, 1800 E. 4th Street Unit 123, Austin, TX 78702</p>
<p style="margin:4px 0 0;"><a href="#" style="color:#999;">Unsubscribe</a></p>
</td></tr></table></body></html>`;

const T3 = `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0f172a;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;">
<tr><td style="padding:24px;text-align:center;">
<img src="https://cocolevio.com/wp-content/uploads/2021/08/cocolevio.webp" alt="Cocolevio" style="max-width:180px;height:auto;">
</td></tr>
<tr><td style="padding:20px 32px;text-align:center;">
<h1 style="color:#fff;margin:0;font-size:28px;">Ready to 10x Your Productivity?</h1>
<p style="color:#94a3b8;font-size:15px;">AI solutions built for {{name}}</p>
</td></tr>
<tr><td style="background:#fff;padding:32px;border-radius:12px;margin:0 16px;">
<p style="font-size:16px;color:#333;">Hi {{firstName}},</p>
<p style="font-size:16px;color:#333;line-height:1.6;">Companies in your industry are using AI to automate workflows, reduce costs, and scale faster. We can show you how.</p>
<div style="text-align:center;margin:28px 0;">
<a href="https://cocolevio.com" style="background:#2ecc71;color:#fff;padding:16px 40px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;">Book a Free Consultation</a>
</div>
<p style="font-size:14px;color:#666;text-align:center;">No commitment. Just 15 minutes.</p>
</td></tr>
<tr><td style="padding:24px;text-align:center;font-size:11px;color:#64748b;">
<p>Cocolevio LLC | Austin, TX | <a href="#" style="color:#64748b;">Unsubscribe</a></p>
</td></tr></table></body></html>`;

const T_COMPANY = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;">
<tr><td style="background:#ffffff;padding:24px;text-align:center;border-bottom:3px solid #2ecc71;">
<img src="https://cocolevio.com/wp-content/uploads/2021/08/cocolevio.webp" alt="Cocolevio" style="max-width:200px;height:auto;">
</td></tr>
<tr><td style="padding:32px 24px;">
<div style="font-size:15px;color:#333;line-height:1.8;">{{coldEmailMessage}}</div>
<table cellpadding="0" cellspacing="0" style="margin:24px 0;"><tr><td style="background:#2ecc71;border-radius:6px;padding:14px 28px;">
<a href="https://cocolevio.com/services" style="color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;">Explore Our AI Services</a>
</td></tr></table>
</td></tr>
<tr><td style="padding:0 24px 24px;">
<table cellpadding="0" cellspacing="0" width="100%" style="border-top:2px solid #e5e7eb;padding-top:20px;">
<tr>
<td style="vertical-align:top;width:180px;padding-right:16px;">
<p style="margin:0;font-size:16px;font-weight:bold;color:#1a1a2e;">Likhith S</p>
<p style="margin:2px 0;font-size:13px;color:#555;">AI & Full Stack Developer</p>
<p style="margin:2px 0;font-size:13px;color:#555;">Cocolevio LLC</p>
</td>
<td style="vertical-align:top;border-left:2px solid #e5e7eb;padding-left:16px;">
<p style="margin:0;font-size:13px;color:#555;">&#9990; +91 86187 44060</p>
<p style="margin:2px 0;font-size:13px;color:#555;">&#9993; slikhith@cocolevio.com</p>
<p style="margin:2px 0;font-size:13px;color:#555;">&#127760; <a href="https://www.cocolevio.com" style="color:#2ecc71;text-decoration:none;">www.cocolevio.com</a></p>
</td>
</tr>
</table>
</td></tr>
<tr><td style="background:#f8f9fa;padding:12px 24px;text-align:center;font-size:11px;color:#999;">
<p style="margin:0;">Cocolevio LLC, 1800 E. 4th Street Unit 123, Austin, TX 78702, USA, (512) 222-5730</p>
<p style="margin:4px 0 0;"><a href="#" style="color:#999;">Unsubscribe</a> | <a href="https://cocolevio.com" style="color:#999;">Website</a></p>
</td></tr></table></body></html>`;

const TEMPLATES = [
  { key: 'cocolevio', name: 'Cocolevio Outreach', html: T1 },
  { key: 'minimal', name: 'Clean Minimal', html: T2 },
  { key: 'bold', name: 'Bold CTA', html: T3 },
];

const ACCENT = '#3B82F6';

function replaceVars(html: string): string {
  return html.replace(/\{\{(\w+)\}\}/g, (_, key) => SAMPLE[key] || key);
}

const CampaignEditor = () => {
  const [campaignName, setCampaignName] = useState('');
  const [subject, setSubject] = useState('');
  const [fromName, setFromName] = useState('Cocolevio');
  const [fromEmail, setFromEmail] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState('');
  const [html, setHtml] = useState(T1);
  const [recipientSource, setRecipientSource] = useState('people');
  const [selTemplate, setSelTemplate] = useState('cocolevio');
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);
  const [showVars, setShowVars] = useState(false);
  const [editorMode, setEditorMode] = useState<'none' | 'message' | 'html'>('none');
  const [contentMode, setContentMode] = useState<'template' | 'message'>('template');
  const [messageText, setMessageText] = useState('Hi {{firstName}},\n\n{{coldEmailMessage}}\n\nBest,\nLikhith S\nCocolevio');
  const [fullPreview, setFullPreview] = useState(false);
  const [showSendPopup, setShowSendPopup] = useState(false);
  const [recipients, setRecipients] = useState<Array<{ email: string; name: string }>>([]);
  const [selectedEmails, setSelectedEmails] = useState<Set<string>>(new Set());
  const [loadingRecipients, setLoadingRecipients] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [sendingNow, setSendingNow] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [savedCampaignId, setSavedCampaignId] = useState('');
  const [connectedAccounts, setConnectedAccounts] = useState<Array<{ id: string; accountName: string; emailAddress: string }>>([]);
  const [previewContact, setPreviewContact] = useState<Record<string, string>>({});
  const [previewContacts, setPreviewContacts] = useState<Array<{ label: string; data: Record<string, string> }>>([]);
  const [loadingPreviewContacts, setLoadingPreviewContacts] = useState(false);
  const [previewSearch, setPreviewSearch] = useState('');
  const [showPreviewDropdown, setShowPreviewDropdown] = useState(false);

  const vars = recipientSource === 'people' ? PEOPLE_VARS : COMPANY_VARS;

  const loadPreviewContacts = async (source: string) => {
    setLoadingPreviewContacts(true);
    setPreviewContacts([]);
    try {
      const res = (await callAppRoute('/email-campaigns/get-recipients', { source })) as { recipients: Array<Record<string, string>> };
      const list = (res.recipients || []).map((r) => ({
        label: r.firstName ? `${r.firstName} ${r.lastName} <${r.email}>` : `${r.companyName || r.name} <${r.email}>`,
        data: r,
      }));
      setPreviewContacts(list);
      if (list.length > 0) setPreviewContact(list[0].data);
    } catch (err) {
      setPreviewContacts([]);
      enqueueSnackbar({ message: `Failed to load contacts: ${err instanceof Error ? err.message : String(err)}`, variant: 'error' });
    }
    finally { setLoadingPreviewContacts(false); }
  };

  // Load connected email accounts on mount
  useEffect(() => {
    callAppRoute('/email-campaigns/get-connected-emails', {}).then((res) => {
      const accounts = (res as { accounts: Array<{ id: string; accountName: string; emailAddress: string }> }).accounts ?? [];
      setConnectedAccounts(accounts);
      if (accounts.length > 0) {
        setSelectedAccountId(accounts[0].id);
        setFromName(accounts[0].accountName);
        setFromEmail(accounts[0].emailAddress);
      }
    }).catch(() => {});
  }, []);

  // Auto-load contacts when source changes; auto-switch template for companies
  useEffect(() => {
    loadPreviewContacts(recipientSource);
    if (recipientSource === 'companies') {
      setHtml(T_COMPANY);
      setContentMode('template');
      setEditorMode('none');
    } else {
      setHtml(T1);
      setContentMode('template');
      setEditorMode('none');
    }
  }, [recipientSource]);

  const loadRecipients = async () => {
    setLoadingRecipients(true);
    try {
      const res = (await callAppRoute('/email-campaigns/get-recipients', { source: recipientSource })) as { recipients: Array<{ email: string; firstName: string; lastName: string; companyName: string }> };
      const list = (res.recipients || []).map((r) => ({ email: r.email, name: r.firstName ? `${r.firstName} ${r.lastName}`.trim() : r.companyName || r.email }));
      setRecipients(list);
      setSelectedEmails(new Set(list.map((r) => r.email)));
    } catch { setRecipients([]); }
    finally { setLoadingRecipients(false); }
  };

  const toggleEmail = (email: string) => {
    setSelectedEmails((prev) => {
      const next = new Set(prev);
      if (next.has(email)) next.delete(email); else next.add(email);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedEmails.size === recipients.length) setSelectedEmails(new Set());
    else setSelectedEmails(new Set(recipients.map((r) => r.email)));
  };

  const filteredRecipients = recipients.filter((r) =>
    r.email.toLowerCase().includes(searchFilter.toLowerCase()) || r.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const handleSave = async (andSend: boolean) => {
    if (andSend) {
      // Open recipient popup immediately — save happens on final send
      setShowSendPopup(true);
      loadRecipients();
      return;
    }
    setSaving(true);
    try {
      await callAppRoute('/email-campaigns/save-campaign', {
        name: campaignName || 'Untitled Campaign', subject: subject || 'No Subject', htmlTemplate: activeHtml, fromName: fromName || 'Cocolevio', fromEmail: fromEmail || 'likhiths@cocoleviotest.onmicrosoft.com', recipientSource, status: 'DRAFT',
      });
      enqueueSnackbar({ message: 'Saved!', variant: 'success' });
    } catch (e) { enqueueSnackbar({ message: e instanceof Error ? e.message : 'Error', variant: 'error' }); }
    finally { setSaving(false); }
  };

  const handleSendNow = async () => {
    if (selectedEmails.size === 0) { enqueueSnackbar({ message: 'Select at least one recipient', variant: 'error' }); return; }
    setSendingNow(true);
    try {
      // Save campaign first, then send
      let cid = savedCampaignId;
      try {
        const saved = (await callAppRoute('/email-campaigns/save-campaign', {
          name: campaignName || 'Untitled Campaign', subject: subject || 'No Subject', htmlTemplate: activeHtml,
          fromName: fromName || 'Cocolevio', fromEmail: fromEmail || 'likhiths@cocoleviotest.onmicrosoft.com', recipientSource,
        })) as { campaignId?: string };
        cid = saved.campaignId || '';
        setSavedCampaignId(cid);
      } catch { /* proceed without campaignId */ }

      await callAppRoute('/email-campaigns/send-campaign', {
        campaignId: cid || undefined,
        selectedEmails: Array.from(selectedEmails),
        name: campaignName || 'Untitled Campaign',
        subject: subject || 'No Subject',
        htmlTemplate: activeHtml,
        fromName: fromName || 'Cocolevio',
        fromEmail: fromEmail,
        senderEmail: fromEmail,
        recipientSource,
      });
      enqueueSnackbar({ message: `Campaign sent to ${selectedEmails.size} recipients!`, variant: 'success' });
      setShowSendPopup(false);
    } catch (e) { enqueueSnackbar({ message: e instanceof Error ? e.message : 'Send failed', variant: 'error' }); }
    finally { setSendingNow(false); }
  };

  const toHtml = (msg: string) => {
    const paras = msg.split('\n\n').map((p) => `<p style="font-size:15px;color:#333;line-height:1.7;margin:0 0 16px;">${p.replace(/\n/g, '<br>')}</p>`).join('');
    return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:20px;background:#f4f4f4;font-family:Arial,sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fff;padding:32px 40px;border-radius:8px;"><tr><td>${paras}</td></tr></table></body></html>`;
  };

  const activeHtml = (contentMode === 'message' || editorMode === 'message') ? toHtml(messageText) : html;

  const resolveVars = (src: string) =>
    src.replace(/\{\{(\w+)\}\}/g, (_, key) => previewContact[key] ?? '');

  const I = { width: '100%', padding: '10px 12px', border: '1px solid #e4e7ec', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' as const };
  const L = { display: 'block' as const, fontSize: '13px', fontWeight: 600 as const, color: '#374151', marginBottom: '6px' };
  const pill = (a: boolean) => ({ padding: '7px 16px', fontSize: '13px', border: `1px solid ${a ? ACCENT : '#e4e7ec'}`, borderRadius: '20px', background: a ? ACCENT : '#fff', color: a ? '#fff' : '#374151', cursor: 'pointer' as const, fontWeight: 500 as const });

  return (
    <div style={{ padding: '24px', fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif', maxWidth: '1400px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', color: '#1a1a2e' }}>Create Email Campaign</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => handleSave(false)} disabled={saving} style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 600, border: '1px solid #e4e7ec', borderRadius: '8px', background: '#fff', cursor: 'pointer' }}>{saving ? 'Saving...' : 'Save Draft'}</button>
          <button onClick={() => handleSave(true)} disabled={saving || sending} style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '8px', background: ACCENT, color: '#fff', cursor: 'pointer' }}>{sending ? 'Sending...' : 'Send Campaign'}</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        <div><label style={L}>Campaign Name *</label><input type="text" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder="Q1 Cold Outreach" style={I} /></div>
        <div><label style={L}>Subject Line *</label><input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="AI can transform your business" style={I} /></div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={L}>Send From</label>
          {connectedAccounts.length > 0 ? (
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' as const }}>
              {connectedAccounts.map(a => {
                const active = selectedAccountId === a.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => { setSelectedAccountId(a.id); setFromEmail(a.emailAddress); setFromName(a.accountName); }}
                    style={{ padding: '10px 18px', fontSize: '14px', border: `2px solid ${active ? ACCENT : '#e4e7ec'}`, borderRadius: '8px', background: active ? '#eef2ff' : '#fff', color: active ? ACCENT : '#374151', cursor: 'pointer', fontWeight: active ? 600 : 400, textAlign: 'left' as const }}>
                    <div style={{ fontWeight: 600 }}>{a.accountName}</div>
                    <div style={{ fontSize: '12px', opacity: 0.7 }}>{a.emailAddress}</div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div><label style={{ ...L, fontWeight: 400 }}>From Name</label><input type="text" value={fromName} onChange={(e) => setFromName(e.target.value)} style={I} /></div>
              <div><label style={{ ...L, fontWeight: 400 }}>From Email</label><input type="text" value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} style={I} /></div>
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', marginBottom: '20px' }}>
        <div><label style={L}>Recipients</label><div style={{ display: 'flex', gap: '8px' }}>
          <button style={pill(recipientSource === 'people')} onClick={() => { setRecipientSource('people'); setShowVars(false); setPreviewContact({}); }}>People</button>
          <button style={pill(recipientSource === 'companies')} onClick={() => { setRecipientSource('companies'); setShowVars(false); setPreviewContact({}); }}>Companies</button>
        </div></div>
        <div><label style={L}>Template</label><div style={{ display: 'flex', gap: '8px' }}>
          {TEMPLATES.map((t) => (<button key={t.key} style={pill(selTemplate === t.key)} onClick={() => { setSelTemplate(t.key); setHtml(t.html); setContentMode('template'); setEditorMode('none'); }}>{t.name}</button>))}
        </div></div>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <label style={{ ...L, marginBottom: 0 }}>Insert Variables</label>
          <button onClick={() => setShowVars(!showVars)} style={{ padding: '4px 12px', fontSize: '12px', border: '1px solid #c7d2fe', borderRadius: '6px', background: '#eef2ff', cursor: 'pointer', color: '#4338ca' }}>
            {showVars ? 'Hide' : 'Show'} {recipientSource === 'people' ? 'People' : 'Company'} Fields
          </button>
        </div>
        {showVars && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' as const, padding: '10px', background: '#eef2ff', borderRadius: '8px', border: '1px solid #c7d2fe' }}>
            {vars.map((v) => (
              <button key={v} onClick={() => { if (editorMode === 'message') setMessageText((prev) => prev + `{{${v}}}`); else setHtml((prev) => prev + `{{${v}}}`); }} style={{ padding: '5px 10px', fontSize: '12px', border: '1px solid #a5b4fc', borderRadius: '4px', background: '#fff', cursor: 'pointer', fontFamily: 'monospace', color: '#4338ca' }}>{`{{${v}}}`}</button>
            ))}
          </div>
        )}
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <label style={{ ...L, marginBottom: 0 }}>Live Preview</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>Preview as:</span>
            <div style={{ position: 'relative' as const }}>
              <button
                onClick={() => { setShowPreviewDropdown(!showPreviewDropdown); setPreviewSearch(''); if (previewContacts.length === 0) loadPreviewContacts(recipientSource); }}
                style={{ padding: '5px 10px', fontSize: '12px', border: '1px solid #e4e7ec', borderRadius: '6px', background: '#fff', cursor: 'pointer', color: '#374151', maxWidth: '200px', whiteSpace: 'nowrap' as const, overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                {loadingPreviewContacts ? 'Loading contacts...' : (previewContact.firstName ? `${previewContact.firstName} ${previewContact.lastName}` : previewContact.companyName || previewContact.name || 'Select contact')} ▾
              </button>
              {showPreviewDropdown && (
                <div style={{ position: 'absolute' as const, top: '100%', right: 0, background: '#fff', border: '1px solid #e4e7ec', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 9999, width: '280px', marginTop: '4px' }}>
                  <div style={{ padding: '8px' }}>
                    <input autoFocus type="text" placeholder="Search..." value={previewSearch} onChange={(e) => setPreviewSearch(e.target.value)} style={{ width: '100%', padding: '6px 10px', border: '1px solid #e4e7ec', borderRadius: '6px', fontSize: '12px', boxSizing: 'border-box' as const }} />
                  </div>
                  <div style={{ maxHeight: '200px', overflowY: 'auto' as const }}>
                    {previewContacts
                      .filter((c) => c.label.toLowerCase().includes(previewSearch.toLowerCase()))
                      .map((c) => (
                        <div key={c.data.email} onClick={() => { setPreviewContact(c.data); setShowPreviewDropdown(false); }}
                          style={{ padding: '8px 12px', fontSize: '12px', cursor: 'pointer', color: '#374151', borderBottom: '1px solid #f3f4f6' }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = '#f9fafb')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >{c.label}</div>
                      ))}
                    {previewContacts.length === 0 && !loadingPreviewContacts && <div style={{ padding: '10px 12px', fontSize: '12px', color: '#9ca3af' }}>No contacts — select source first</div>}
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => setEditorMode(editorMode === 'message' ? 'none' : 'message')} style={{ padding: '5px 14px', fontSize: '12px', border: `1px solid ${editorMode === 'message' ? ACCENT : '#e4e7ec'}`, borderRadius: '6px', background: editorMode === 'message' ? ACCENT : '#fff', color: editorMode === 'message' ? '#fff' : '#374151', cursor: 'pointer' }}>Edit Message</button>
            <button onClick={() => setEditorMode(editorMode === 'html' ? 'none' : 'html')} style={{ padding: '5px 14px', fontSize: '12px', border: '1px solid #e4e7ec', borderRadius: '6px', background: editorMode === 'html' ? '#1e1e2e' : '#fff', color: editorMode === 'html' ? '#e0e0e0' : '#374151', cursor: 'pointer' }}>Edit HTML</button>
            <button onClick={() => setFullPreview(true)} style={{ padding: '5px 12px', fontSize: '12px', border: '1px solid #e4e7ec', borderRadius: '6px', background: '#fff', cursor: 'pointer', color: '#374151' }}>Full Screen</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: editorMode !== 'none' ? '1fr 1fr' : '1fr', gap: '16px' }}>
          {editorMode === 'message' && (
            <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '8px' }}>
              <textarea value={messageText} onChange={(e) => setMessageText(e.target.value)} placeholder="Hi {{firstName}},&#10;&#10;{{coldEmailMessage}}&#10;&#10;Best,&#10;Likhith" style={{ width: '100%', height: '440px', padding: '14px', border: `1px solid ${ACCENT}`, borderRadius: '8px', fontSize: '14px', fontFamily: 'inherit', background: '#fff', color: '#1a1a2e', boxSizing: 'border-box' as const, resize: 'none' as const, lineHeight: '1.7' }} />
              <button onClick={() => { setEditorMode('none'); setContentMode('message'); enqueueSnackbar({ message: 'Message saved — preview updated!', variant: 'success' }); }} style={{ padding: '10px', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '8px', background: ACCENT, color: '#fff', cursor: 'pointer' }}>Save Message</button>
            </div>
          )}
          {editorMode === 'html' && (
            <textarea value={html} onChange={(e) => setHtml(e.target.value)} style={{ width: '100%', height: '500px', padding: '14px', border: '1px solid #e4e7ec', borderRadius: '8px', fontSize: '12px', fontFamily: 'monospace', background: '#1e1e2e', color: '#e0e0e0', boxSizing: 'border-box' as const, resize: 'vertical' as const, lineHeight: '1.5' }} />
          )}
          <div style={{ border: '1px solid #e4e7ec', borderRadius: '8px', overflow: 'hidden', height: '500px', background: '#f4f4f4' }}>
            <iframe srcDoc={resolveVars(activeHtml)} style={{ width: '100%', height: '100%', border: 'none' }} title="Preview" />
          </div>
        </div>
      </div>

      {fullPreview && (
        <div style={{ position: 'fixed' as const, top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '700px', marginBottom: '12px' }}>
            <span style={{ color: '#fff', fontSize: '16px', fontWeight: 600 }}>Email Preview</span>
            <button onClick={() => setFullPreview(false)} style={{ padding: '8px 20px', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '8px', background: '#fff', color: '#333', cursor: 'pointer' }}>Close</button>
          </div>
          <div style={{ width: '100%', maxWidth: '700px', flex: 1, background: '#f4f4f4', borderRadius: '12px', overflow: 'hidden' }}>
            <iframe srcDoc={resolveVars(activeHtml)} style={{ width: '100%', height: '100%', border: 'none' }} title="Full Preview" />
          </div>
        </div>
      )}

      {showSendPopup && (
        <div style={{ position: 'fixed' as const, top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: '16px', width: '600px', maxHeight: '80vh', display: 'flex', flexDirection: 'column' as const, overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e4e7ec', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '18px', color: '#1a1a2e' }}>Send Campaign</h3>
              <button onClick={() => setShowSendPopup(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#6b7280' }}>X</button>
            </div>

            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e4e7ec' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '8px', fontSize: '14px' }}>
                <span style={{ fontWeight: 600, color: '#6b7280' }}>Subject:</span>
                <span style={{ color: '#1a1a2e' }}>{subject || 'No Subject'}</span>
                <span style={{ fontWeight: 600, color: '#6b7280' }}>From:</span>
                <span style={{ color: '#1a1a2e' }}>{fromName || 'Cocolevio'} &lt;{fromEmail || 'likhiths@cocoleviotest.onmicrosoft.com'}&gt;</span>
                <span style={{ fontWeight: 600, color: '#6b7280' }}>Source:</span>
                <span style={{ color: '#1a1a2e', textTransform: 'capitalize' as const }}>{recipientSource}</span>
              </div>
            </div>

            <div style={{ padding: '16px 24px', borderBottom: '1px solid #e4e7ec' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#374151' }}>To: ({selectedEmails.size} of {recipients.length} selected)</span>
                <button onClick={toggleAll} style={{ padding: '4px 12px', fontSize: '12px', border: '1px solid #e4e7ec', borderRadius: '6px', background: '#f9fafb', cursor: 'pointer' }}>
                  {selectedEmails.size === recipients.length ? 'Deselect All' : 'Select All'}
                </button>
              </div>
              <input
                type="text"
                placeholder="Search recipients..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #e4e7ec', borderRadius: '8px', fontSize: '13px', boxSizing: 'border-box' as const, marginBottom: '8px' }}
              />
            </div>

            <div style={{ flex: 1, overflow: 'auto', padding: '8px 24px', maxHeight: '300px' }}>
              {loadingRecipients ? (
                <div style={{ textAlign: 'center', padding: '20px', color: '#6b7280' }}>Loading recipients...</div>
              ) : filteredRecipients.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', color: '#6b7280' }}>No recipients found</div>
              ) : (
                filteredRecipients.map((r) => (
                  <div key={r.email} onClick={() => toggleEmail(r.email)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 4px', borderBottom: '1px solid #f3f4f6', cursor: 'pointer' }}>
                    <div style={{ width: '18px', height: '18px', border: `2px solid ${selectedEmails.has(r.email) ? ACCENT : '#d1d5db'}`, borderRadius: '4px', background: selectedEmails.has(r.email) ? ACCENT : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {selectedEmails.has(r.email) && <span style={{ color: '#fff', fontSize: '12px', fontWeight: 700 }}>&#10003;</span>}
                    </div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500, color: '#1a1a2e' }}>{r.name}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{r.email}</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid #e4e7ec', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button onClick={() => setShowSendPopup(false)} style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 500, border: '1px solid #e4e7ec', borderRadius: '8px', background: '#fff', cursor: 'pointer', color: '#374151' }}>Cancel</button>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  disabled={savingDraft}
                  onClick={async () => {
                    setSavingDraft(true);
                    try {
                      await callAppRoute('/email-campaigns/save-draft', {
                        subject: subject || 'No Subject',
                        html: activeHtml,
                        fromName: fromName || 'Cocolevio',
                        fromEmail: fromEmail,
                        senderEmail: fromEmail,
                        selectedEmails: Array.from(selectedEmails),
                        recipientSource,
                      });
                      enqueueSnackbar({ message: 'Draft saved to Outlook!', variant: 'success' });
                      setShowSendPopup(false);
                    } catch (e) {
                      enqueueSnackbar({ message: e instanceof Error ? e.message : 'Failed to save draft', variant: 'error' });
                    } finally {
                      setSavingDraft(false);
                    }
                  }}
                  style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 500, border: '1px solid #e4e7ec', borderRadius: '8px', background: '#fff', cursor: savingDraft ? 'not-allowed' : 'pointer', color: '#374151' }}
                >{savingDraft ? 'Saving...' : 'Save as Draft'}</button>
                <button onClick={handleSendNow} disabled={sendingNow || selectedEmails.size === 0} style={{ padding: '10px 24px', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '8px', background: selectedEmails.size > 0 ? '#2ecc71' : '#ccc', color: '#fff', cursor: selectedEmails.size > 0 ? 'pointer' : 'not-allowed' }}>
                  {sendingNow ? 'Sending...' : `Send to ${selectedEmails.size} Recipients`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: CAMPAIGN_EDITOR_FC_IDENTIFIER,
  name: 'Campaign Editor',
  description: 'Email campaign editor with templates, variables, and live preview',
  isHeadless: false,
  component: CampaignEditor,
});
