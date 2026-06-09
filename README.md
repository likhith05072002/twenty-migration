# Twenty Packages

Custom add-on apps for [Twenty CRM](https://twenty.com) — built and maintained by **Cocolevio**.

Each package is a standalone Twenty App. Deploy individually to any client's Twenty CRM instance. Mix and match per client.

---

## Packages

| Package | Description | Objects | Logic Functions | UI Panels |
|---|---|---|---|---|
| [email-campaigns](packages/email-campaigns/) | Multi-account email campaigns, Outlook drafts, send logs | 3 | 11 | 5 |
| [deals-pipeline](packages/deals-pipeline/) | Deal tracking with stages, kanban, company/person relations | 1 | 0 | 0 |
| [lead-management](packages/lead-management/) | Lead lists, groups, segmentation, dashboard | 2 | 4 | 1 |
| [linkedin-leads](packages/linkedin-leads/) | LinkedIn lead search, validation, CRM push | 1 | 4 | 1 |
| [google-places-leads](packages/google-places-leads/) | AI business discovery (Perplexity), scoring, CRM push | 2 | 5 | 1 |

---

## Repository Structure

```
packages/
├── email-campaigns/       # Email campaign builder + analytics
├── deals-pipeline/        # Sales pipeline + kanban
├── lead-management/       # Lead lists + groups + dashboard
├── linkedin-leads/        # LinkedIn scraper
└── google-places-leads/   # AI-powered local business discovery
```

Each package has its own `package.json`, `application-config.ts`, and source code. They deploy as **separate apps** on a client's Twenty instance — no conflicts, no dependencies between packages.

---

## Deploying to a Client

Each client runs their own Twenty CRM. They provide an API key — you deploy remotely.

### Setup a client

```bash
cd packages/email-campaigns    # or any package
yarn install

yarn twenty remote add <client-name> \
  --api-key <CLIENT_API_KEY> \
  --api-url <CLIENT_TWENTY_URL>
```

### Deploy one package

```bash
yarn twenty build
yarn twenty deploy --remote <client-name>
yarn twenty install --remote <client-name>
```

### Deploy all packages to a client

```bash
for pkg in email-campaigns deals-pipeline lead-management linkedin-leads google-places-leads; do
  echo "Deploying $pkg..."
  cd packages/$pkg
  yarn twenty build
  yarn twenty deploy --remote <client-name>
  cd ../..
done
```

### Per-client package selection

Client A gets free tier:
```bash
cd packages/deals-pipeline && yarn twenty deploy --remote client-a
```

Client B gets premium:
```bash
for pkg in email-campaigns deals-pipeline lead-management google-places-leads; do
  cd packages/$pkg && yarn twenty build && yarn twenty deploy --remote client-b && cd ../..
done
```

---

## Adding a New Package

```bash
cd packages
npx create-twenty-app <package-name>
```

Each package gets its own UUIDs and deploys independently. Multiple packages coexist on the same Twenty instance.

---

## License

Proprietary. Copyright Cocolevio. All rights reserved.
