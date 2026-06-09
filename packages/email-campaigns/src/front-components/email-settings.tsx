import { useState, useEffect } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { enqueueSnackbar } from 'twenty-sdk/front-component';
import { callAppRoute } from 'src/front-components/call-app-route';

const EMAIL_SETTINGS_FC_IDENTIFIER = 'b55222f6-cf3f-4794-8b1b-b74561ad773a';

const BLUE = '#3B82F6';
const GREEN = '#22c55e';
const RED = '#ef4444';
const GRAY = '#9ca3af';

type Account = {
  id: string;
  accountName: string;
  emailAddress: string;
  isActive: boolean;
};

const EmailSettings = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [accountName, setAccountName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const res = (await callAppRoute('/email-campaigns/get-connected-emails', { includeInactive: true })) as { accounts: Account[] };
      setAccounts(res.accounts ?? []);
    } catch {
      enqueueSnackbar({ message: 'Failed to load accounts', variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAccounts(); }, []);

  const handleSave = async () => {
    if (!accountName.trim() || !emailAddress.trim()) {
      enqueueSnackbar({ message: 'Account name and email are required', variant: 'error' });
      return;
    }
    setSaving(true);
    try {
      await callAppRoute('/email-campaigns/save-connected-email', {
        accountName: accountName.trim(),
        emailAddress: emailAddress.trim(),
        smtpHost: 'smtp.office365.com',
        smtpPort: 587,
        smtpUser: form.emailAddress.trim(),
        smtpPass: '',
        imapHost: 'outlook.office365.com',
        imapPort: 993,
        provider: 'OUTLOOK',
        isActive: true,
      });
      enqueueSnackbar({ message: `${accountName} added!`, variant: 'success' });
      setAccountName('');
      setEmailAddress('');
      setShowForm(false);
      await loadAccounts();
    } catch (e) {
      enqueueSnackbar({ message: e instanceof Error ? e.message : 'Failed to save', variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    setDeletingId(id);
    try {
      await callAppRoute('/email-campaigns/save-connected-email', { action: 'delete', id });
      enqueueSnackbar({ message: `${name} removed`, variant: 'success' });
      await loadAccounts();
    } catch (e) {
      enqueueSnackbar({ message: e instanceof Error ? e.message : 'Failed to delete', variant: 'error' });
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleActive = async (account: Account) => {
    try {
      await callAppRoute('/email-campaigns/save-connected-email', {
        id: account.id,
        accountName: account.accountName,
        emailAddress: account.emailAddress,
        isActive: !account.isActive,
      });
      await loadAccounts();
    } catch (e) {
      enqueueSnackbar({ message: e instanceof Error ? e.message : 'Failed to update', variant: 'error' });
    }
  };

  const inp: React.CSSProperties = {
    width: '100%', padding: '9px 12px', border: '1px solid #e4e7ec',
    borderRadius: '7px', fontSize: '14px', boxSizing: 'border-box',
  };
  const lbl: React.CSSProperties = {
    display: 'block', fontSize: '12px', fontWeight: 600, color: '#6b7280', marginBottom: '5px',
  };

  return (
    <div style={{ padding: '28px', fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif', maxWidth: '780px', margin: '0 auto' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#111827' }}>Connected Email Accounts</h2>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: GRAY }}>Email accounts available to send campaigns from</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '9px 18px', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '8px', background: BLUE, color: '#fff', cursor: 'pointer' }}>
          + Add Account
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div style={{ border: '1px solid #e4e7ec', borderRadius: '12px', padding: '22px', background: '#fff', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>Add Email Account</h3>
            <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: GRAY }}>×</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
            <div>
              <label style={lbl}>Account Name</label>
              <input
                placeholder="e.g. Arun - Cocolevio"
                value={accountName}
                onChange={e => setAccountName(e.target.value)}
                style={inp}
              />
            </div>
            <div>
              <label style={lbl}>Email Address (M365)</label>
              <input
                placeholder="arun@cocoleviotest.onmicrosoft.com"
                value={emailAddress}
                onChange={e => setEmailAddress(e.target.value)}
                style={inp}
              />
            </div>
          </div>
          <div style={{ background: '#fef9c3', border: '1px solid #fde68a', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', fontSize: '13px', color: '#92400e' }}>
            ⚠ The email address must have a mailbox in the cocoleviotest.onmicrosoft.com Microsoft 365 tenant
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <button onClick={() => setShowForm(false)} style={{ padding: '9px 18px', fontSize: '14px', border: '1px solid #e4e7ec', borderRadius: '7px', background: '#fff', cursor: 'pointer', color: '#374151' }}>Cancel</button>
            <button onClick={handleSave} disabled={saving}
              style={{ padding: '9px 22px', fontSize: '14px', fontWeight: 600, border: 'none', borderRadius: '7px', background: BLUE, color: '#fff', cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.7 : 1 }}>
              {saving ? 'Saving...' : 'Save Account'}
            </button>
          </div>
        </div>
      )}

      {/* Account List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: GRAY }}>Loading accounts...</div>
      ) : accounts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: GRAY, border: '1px dashed #e4e7ec', borderRadius: '12px' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>📭</div>
          <div style={{ fontWeight: 600 }}>No email accounts connected</div>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>Click "+ Add Account" to get started</div>
        </div>
      ) : (
        accounts.map(account => (
          <div key={account.id} style={{
            border: `1.5px solid ${account.isActive ? GREEN : '#e4e7ec'}`,
            borderRadius: '12px', padding: '18px 22px', marginBottom: '12px',
            background: account.isActive ? '#f0fdf4' : '#fafafa',
            display: 'flex', alignItems: 'center', gap: '16px',
          }}>
            <div style={{ fontSize: '30px' }}>📧</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '3px' }}>
                <span style={{ fontWeight: 700, fontSize: '15px', color: '#111827' }}>{account.accountName}</span>
                <span style={{
                  padding: '2px 10px', fontSize: '11px', fontWeight: 700, borderRadius: '20px',
                  background: account.isActive ? GREEN : '#f3f4f6',
                  color: account.isActive ? '#fff' : GRAY,
                }}>
                  {account.isActive ? '● ACTIVE' : '○ INACTIVE'}
                </span>
              </div>
              <div style={{ fontSize: '13px', color: '#374151' }}>{account.emailAddress}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleToggleActive(account)}
                style={{ padding: '6px 14px', fontSize: '12px', fontWeight: 600, border: '1px solid #e4e7ec', borderRadius: '7px', background: '#fff', color: '#374151', cursor: 'pointer' }}>
                {account.isActive ? 'Disable' : 'Enable'}
              </button>
              <button
                onClick={() => handleDelete(account.id, account.accountName)}
                disabled={deletingId === account.id}
                style={{ padding: '6px 14px', fontSize: '12px', fontWeight: 600, border: `1px solid ${RED}`, borderRadius: '7px', background: '#fff', color: RED, cursor: 'pointer', opacity: deletingId === account.id ? 0.5 : 1 }}>
                {deletingId === account.id ? '...' : 'Remove'}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: EMAIL_SETTINGS_FC_IDENTIFIER,
  name: 'Email Settings',
  description: 'Manage connected email accounts',
  isHeadless: false,
  component: EmailSettings,
});
