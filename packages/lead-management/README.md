# Lead Management

A Twenty CRM app for organizing, segmenting, and managing leads with lists and groups.

## Features

- **Lead Lists** -- color-coded groups to organize leads by campaign, source, or segment
- **Lead Management** -- track URL, category, status, intent, and discovery date per lead
- **Status Workflow** -- Verified, Contacted, Replied, Converted, Skipped
- **CSV Import** -- bulk-import leads by pasting CSV data directly into the dashboard
- **Category Filtering** -- filter leads by category within each group
- **Dashboard** -- visual overview of all groups with lead counts and drill-down

## Setup

### Prerequisites

- Node.js 24.5+
- Yarn 4+
- A running Twenty CRM instance

### Install dependencies

```bash
yarn install
```

### Configure

Set the following environment variables (or update `vitest.config.ts` for tests):

- `TWENTY_API_URL` -- URL of your Twenty server (default: `http://localhost:2020`)
- `TWENTY_API_KEY` -- API key for authentication

### Deploy

```bash
yarn twenty app dev
```

### Run tests

```bash
yarn test
```

## Package Structure

```
src/
  application-config.ts        # App registration
  default-role.ts              # Default permission role
  constants/
    universal-identifiers.ts   # All UUIDs and app metadata
  objects/
    lead.object.ts             # Lead object definition
    lead-list.object.ts        # Lead List object definition
  views/
    all-leads.view.ts          # Table view for leads
    all-lead-lists.view.ts     # Table view for lead lists
  logic-functions/
    create-lead.ts             # Create a lead in a group
    create-lead-group.ts       # Create a new lead list
    get-lead-groups.ts         # Fetch all groups with counts
    get-leads-in-group.ts      # Fetch leads for a group
  front-components/
    leads-dashboard.tsx        # Main dashboard UI
    call-app-route.ts          # HTTP helper for logic functions
  navigation-menu-items/
    leads-folder.navigation-menu-item.ts  # Navigation entry
  page-layouts/
    leads.page-layout.ts       # Page layout with dashboard widget
```

## License

MIT
