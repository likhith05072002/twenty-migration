# LinkedIn Leads

A Twenty CRM app that uses AI to search, validate, and push LinkedIn leads into your CRM pipeline.

## Features

- **AI-Powered Search** -- Uses Perplexity AI (sonar-pro-search) to find LinkedIn posts from potential customers discussing CRM alternatives, HubSpot complaints, Jira frustrations, and open-source tool interest.
- **Lead Validation** -- GPT-4o-mini classifies each lead into categories (HubSpot, Jira, Open Source, Cocolevio, Other) and determines qualification status.
- **CRM Integration** -- One-click push of validated leads into Twenty CRM lead groups.
- **Customizable Prompts** -- Edit the search prompt directly in the UI to target different audiences or verticals.
- **Dashboard** -- Real-time stats, category/status filtering, and a detailed leads table.

## Setup

1. Install dependencies:
   ```bash
   yarn install
   ```

2. Configure the app in your Twenty instance:
   ```bash
   yarn twenty dev
   ```

3. Before using "Push to CRM", create a lead group named "linkedin" in the Leads section of your Twenty workspace.

## Development

```bash
yarn lint          # Run linter
yarn test          # Run integration tests
yarn twenty build  # Build for deployment
```

## Architecture

| Directory              | Purpose                                      |
|------------------------|----------------------------------------------|
| `src/objects/`         | LinkedIn Lead custom object definition        |
| `src/logic-functions/` | Search, validate, get, and push logic         |
| `src/front-components/`| React dashboard UI and API helper             |
| `src/views/`           | Default table view for LinkedIn Leads         |
| `src/page-layouts/`    | Standalone page layout configuration          |
| `src/navigation-menu-items/` | Sidebar navigation entry               |

## Requirements

- Twenty CRM server (v0.40+)
- Node.js 24.5+
- OpenRouter API key (configured in logic functions)
