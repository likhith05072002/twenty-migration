# Email Campaigns

Multi-account email campaign builder for Twenty CRM — by Cocolevio.

## Features
- Campaign editor with HTML templates, live preview, variable substitution
- Multi-account sending via Microsoft Graph API
- Save as Outlook Draft per recipient
- Personalization: `{{firstName}}`, `{{company}}`, `{{jobTitle}}`, etc.
- Recipient picker from CRM (People or Companies)
- Connect Email — manage email accounts
- Emails Sent — per-send logs with stats, search, status badges
- Campaign analytics dashboard

## Objects
- Email Campaign
- Campaign Log
- Connected Email

## Setup

```bash
yarn install
yarn twenty build
yarn twenty deploy --remote <client>
yarn twenty install --remote <client>
```

## App Variables

| Variable | Description |
|---|---|
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP server port |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password (secret) |
| `DEFAULT_FROM_NAME` | Default sender name |
| `DEFAULT_FROM_EMAIL` | Default sender email |
