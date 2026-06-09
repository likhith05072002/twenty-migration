# Email Campaigns

Cocolevio's flagship Twenty CRM plugin — email campaigns, deals, leads, and AI-powered business discovery.

## Modules

### Email Campaigns
- Campaign editor with HTML templates, live preview, variable substitution
- Multi-account sending via Microsoft Graph API
- Save as Outlook Draft per recipient
- Personalization: `{{firstName}}`, `{{company}}`, `{{jobTitle}}`, etc.
- Recipient picker from CRM (People or Companies)
- Connect Email — manage email accounts
- Emails Sent — per-send logs with stats and search

### Deals & Pipeline
- Deal object with stage, amount, close date, probability
- All Deals, Deals by Stage, Deals Detail views
- Relation fields linking deals to Company and Person

### Lead Management
- Lead and Lead List objects with segmentation
- Dashboard with stats and group management

### LinkedIn Lead Scraper
- Search, validate, and push LinkedIn leads to CRM

### Google Places Bulk Leads
- 250+ city autocomplete (US, UK, India)
- Business discovery via Perplexity Sonar (OpenRouter)
- Geocoding via Nominatim — no Google API required
- AI analysis, opportunity scoring, CRM push

## Architecture

```
src/
├── objects/                   9 custom CRM objects
├── logic-functions/          24 server-side API endpoints
├── front-components/          8 UI panels
├── fields/                    4 relation fields
├── views/                     9 data views
├── navigation-menu-items/    13 sidebar entries
└── page-layouts/              6 page layouts
```

## Setup

```bash
yarn install
yarn twenty build
yarn twenty deploy --remote <client>
yarn twenty install --remote <client>
```

## App Variables

Configure in client's Twenty instance (Settings > Applications):

| Variable | Required | Description |
|---|---|---|
| `OPENROUTER_API_KEY` | For Places module | OpenRouter API key for Perplexity Sonar |
| `GOOGLE_MAPS_API_KEY` | Optional | Google Maps key (Nominatim used by default) |

## Tech Stack

| Component | Technology |
|---|---|
| Platform | Twenty CRM (open-source) |
| SDK | twenty-sdk, twenty-client-sdk |
| Email | Microsoft Graph API |
| Business Search | Perplexity Sonar via OpenRouter |
| Geocoding | Nominatim (OpenStreetMap) |
| AI | OpenRouter LLM |
