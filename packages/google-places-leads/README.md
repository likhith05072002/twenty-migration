# Google Places Leads

AI-powered local business discovery for Twenty CRM — by Cocolevio.

## Features
- City autocomplete with 250+ cities (US, UK, India)
- Grid-based geographic search with visual selector
- Business discovery via Perplexity Sonar (OpenRouter)
- Geocoding via Nominatim (OpenStreetMap) — no Google API needed
- AI analysis and opportunity scoring per lead
- One-click push qualified leads to CRM

## Setup

```bash
yarn install
yarn twenty build
yarn twenty deploy --remote <client>
yarn twenty install --remote <client>
```

## App Variables

| Variable | Required | Description |
|---|---|---|
| `GOOGLE_MAPS_API_KEY` | Optional | Google Maps key (Nominatim used by default) |
