# Twenty Packages

Custom add-on apps for [Twenty CRM](https://twenty.com) — built and maintained by **Cocolevio**.

Each package is a standalone Twenty App. Deploy individually to any client's Twenty CRM instance.

---

## Packages

| Package | Description | Version |
|---|---|---|
| [email-campaigns](packages/email-campaigns/) | Email campaigns, deals, leads, LinkedIn scraper, Google Places bulk leads | 0.27.70 |

---

## How It Works

Each folder under `packages/` is a self-contained Twenty App:
- Has its own `package.json`, source code, and config
- Builds independently with `yarn twenty build`
- Deploys independently to any Twenty CRM instance
- No modifications to base Twenty — installs via the app system

```
packages/
├── email-campaigns/     # Full CRM add-on suite
│   ├── package.json
│   ├── src/
│   │   ├── objects/              # Custom CRM objects
│   │   ├── logic-functions/      # Server-side API endpoints
│   │   ├── front-components/     # UI panels
│   │   ├── fields/              # Relation fields
│   │   ├── views/               # Data views
│   │   ├── navigation-menu-items/
│   │   └── page-layouts/
│   └── README.md
└── (future packages go here)
```

---

## Deploying to a Client

Each client runs their own Twenty CRM instance. They give you an API key — you deploy remotely.

### First-time setup

```bash
cd packages/email-campaigns
yarn install
```

### Add a client remote

```bash
yarn twenty remote add <client-name> \
  --api-key <CLIENT_API_KEY> \
  --api-url <CLIENT_TWENTY_URL>
```

### Build and deploy

```bash
# Build
yarn twenty build

# Deploy to one client
yarn twenty deploy --remote <client-name>

# Install on their instance
yarn twenty install --remote <client-name>
```

### Deploy to multiple clients

```bash
yarn twenty build

for client in acme beta gamma; do
  echo "Deploying to $client..."
  yarn twenty deploy --remote $client
done
```

---

## Adding a New Package

```bash
cd packages
npx create-twenty-app <package-name>
```

Each new package gets its own folder, its own UUIDs, and deploys as a separate app on the client's instance. Multiple packages can coexist on the same Twenty instance.

---

## Package Details

### email-campaigns

Full CRM add-on suite with 5 modules:

| Module | What it does |
|---|---|
| **Email Campaigns** | HTML campaign editor, multi-account sending (Microsoft Graph), Outlook drafts, send logs |
| **Deals & Pipeline** | Deal tracking with stages, amounts, kanban view, company/person relations |
| **Lead Management** | Lead lists, groups, segmentation, dashboard |
| **LinkedIn Leads** | Search, validate, and push LinkedIn leads to CRM |
| **Google Places Leads** | AI-powered business discovery (Perplexity Sonar), geocoding (Nominatim), scoring, CRM push |

**9** objects, **24** logic functions, **8** front components, **4** fields, **9** views

See [packages/email-campaigns/README.md](packages/email-campaigns/README.md) for full details.

---

## License

Proprietary. Copyright Cocolevio. All rights reserved.
