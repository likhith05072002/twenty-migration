# Google Places Leads

AI-powered local business discovery app for [Twenty CRM](https://twenty.com). Systematically discover, analyze, and qualify businesses across any city using grid-based search, Perplexity Sonar AI, and automated opportunity scoring.

## Features

- **City Geocoding** -- Enter any city name and get a 3km grid overlay via Nominatim (OpenStreetMap). No Google Maps API key required.
- **Grid-Based Search** -- Select grid cells to search systematically. Businesses are discovered using Perplexity Sonar via OpenRouter.
- **AI Analysis & Scoring** -- Each discovered business is analyzed for company size, SaaS stack, industry fit, and scored 0-100 on opportunity potential.
- **CRM Push** -- Push qualified leads (above configurable score threshold) directly into Twenty CRM as lead records.
- **Interactive Dashboard** -- Full React UI with city autocomplete, grid visualizer, stats bar, and results table.

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Business Discovery | Perplexity Sonar (via OpenRouter) |
| Geocoding | Nominatim / OpenStreetMap |
| AI Analysis | Perplexity Sonar (via OpenRouter) |
| Frontend | React (Twenty SDK front components) |
| Backend | Twenty SDK logic functions |
| CRM | Twenty CRM GraphQL API |

## Setup

1. Install the app into your Twenty workspace:

```bash
yarn install
yarn twenty app dev
```

2. Configure app variables in Twenty Settings > Apps > Google Places Leads:

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_MAPS_API_KEY` | No | Optional Google Maps API key. Nominatim is used by default for geocoding. |

The OpenRouter API key for Perplexity Sonar is built into the logic functions.

## Usage

1. Open **Google Places Leads** from the sidebar navigation.
2. Search for and select a city. Grids are created automatically.
3. Select grid cells, enter a business type query (e.g. "IT agencies"), and click Search.
4. Click **Analyze All** to run AI analysis on discovered businesses.
5. Set a minimum score threshold and click **Push to CRM** to create lead records.

## Package Structure

```
src/
  application-config.ts          # App definition
  default-role.ts                # Default function role
  constants/
    universal-identifiers.ts     # All UUIDs
  objects/
    google-place-grid.object.ts  # Grid cell object
    google-place-lead.object.ts  # Lead object with AI fields
  logic-functions/
    get-city-grids.ts            # City geocoding + grid creation
    search-place-grids.ts        # Perplexity-powered business search
    analyze-place-leads.ts       # AI analysis and scoring
    push-places-to-crm.ts       # Push leads to CRM
    get-place-leads.ts           # Fetch leads for dashboard
  front-components/
    google-places-scraper.tsx    # Interactive dashboard UI
    call-app-route.ts            # HTTP helper for logic functions
  views/
    all-place-leads.view.ts      # Table view for leads
  navigation-menu-items/
    google-places-nav.navigation-menu-item.ts
  page-layouts/
    google-places.page-layout.ts
```

## License

MIT
