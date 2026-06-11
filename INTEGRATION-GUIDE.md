# Cocolevio Twenty Packages — Integration Guide

## How to Deploy Cocolevio Add-ons to a Client's Twenty CRM Instance

This guide explains how to install Cocolevio's custom packages on any self-hosted Twenty CRM instance.

---

## Prerequisites

Before you begin, make sure the client has:

1. **A running Twenty CRM instance** (self-hosted)
   - Server URL (e.g., `https://crm.clientcompany.com`)
   - Admin access to the instance

2. **An API Key** from the Twenty instance
   - Go to **Settings > API Keys** in Twenty
   - Click **Create API Key**
   - Copy the generated key (starts with `eyJ...`)

3. **Node.js 18+** installed on the deployment machine

4. **Yarn** package manager installed
   ```bash
   npm install -g yarn
   ```

---

## Available Packages

| Package | Description | Key Features |
|---------|-------------|--------------|
| **email-campaigns** | Full email campaign system | HTML editor, multi-account SMTP, campaign logs, analytics dashboard |
| **deals-pipeline** | Sales deals with kanban board | Deal stages, probability, close dates, company/contact relations |
| **lead-management** | Lead lists and lead tracking | Lead groups, CSV import, status tracking, category filtering |
| **linkedin-leads** | LinkedIn lead discovery via AI | Perplexity AI search, URL validation, auto-categorization, author research agent |
| **google-places-leads** | Business discovery via AI | Perplexity AI search, AI opportunity scoring, CRM push, worldwide city support |

---

## Step-by-Step Installation

### Step 1: Clone the Repository

```bash
git clone https://bitbucket.org/cocolevio/twenty-packages.git
cd twenty-packages
```

### Step 2: Choose Which Package to Install

Each package is independent. Navigate to the package you want:

```bash
cd packages/email-campaigns
# OR
cd packages/deals-pipeline
# OR
cd packages/lead-management
# OR
cd packages/linkedin-leads
# OR
cd packages/google-places-leads
```

### Step 3: Install Dependencies

```bash
yarn install
```

### Step 4: Configure the Client's Server

Set the client's Twenty server URL and API key:

```bash
export TWENTY_API_URL=https://crm.clientcompany.com
export TWENTY_API_KEY=eyJ...their-api-key-here
```

**Windows (PowerShell):**
```powershell
$env:TWENTY_API_URL = "https://crm.clientcompany.com"
$env:TWENTY_API_KEY = "eyJ...their-api-key-here"
```

### Step 5: Build the Package

```bash
yarn twenty build
```

This compiles all the app files into the `.twenty/output` directory.

### Step 6: Fix Manifest (Windows only)

If building on Windows, fix backslash paths:

```bash
node fix-manifest.mjs
```

### Step 7: Deploy to Client's Server

```bash
yarn twenty deploy
```

This uploads the package to the client's Twenty instance.

### Step 8: Install the App

```bash
yarn twenty install
```

This activates the app in the client's workspace. The app will now appear in their sidebar.

---

## Quick Deploy Script

For faster deployment, create a `deploy.sh` script:

```bash
#!/bin/bash
# Usage: bash deploy.sh https://crm.client.com eyJ...api-key

SERVER=$1
API_KEY=$2

if [ -z "$SERVER" ] || [ -z "$API_KEY" ]; then
  echo "Usage: bash deploy.sh <server-url> <api-key>"
  exit 1
fi

export TWENTY_API_URL=$SERVER
export TWENTY_API_KEY=$API_KEY

echo "Building..."
yarn twenty build

# Fix Windows paths if needed
if [ -f fix-manifest.mjs ]; then
  node fix-manifest.mjs
fi

echo "Deploying to $SERVER..."
yarn twenty deploy

echo "Installing..."
yarn twenty install

echo "Done! App is now live on $SERVER"
```

**Usage:**
```bash
bash deploy.sh https://crm.clientcompany.com eyJ...their-api-key
```

---

## Multi-Client Deployment

To deploy the same package to multiple clients:

```bash
# Client 1
bash deploy.sh https://crm.client1.com eyJ...client1-key

# Client 2
bash deploy.sh https://crm.client2.com eyJ...client2-key

# Client 3
bash deploy.sh https://crm.client3.com eyJ...client3-key
```

---

## Package Dependencies

Each package is **fully independent** — install any combination:

| If the client needs... | Install these packages |
|----------------------|----------------------|
| Just email campaigns | `email-campaigns` |
| Full CRM with deals | `email-campaigns` + `deals-pipeline` |
| Lead generation tools | `lead-management` + `linkedin-leads` + `google-places-leads` |
| Everything | All 5 packages |

**Install order does not matter.** Each package creates its own objects, views, and navigation items.

---

## What Each Package Adds to Twenty

### email-campaigns
- **Sidebar:** Email Campaigns (with editor, dashboard, sent emails tabs)
- **Sidebar:** Connect Email (SMTP account management)
- **Objects:** EmailCampaign, CampaignLog, ConnectedEmail

### deals-pipeline
- **Sidebar:** Deals (list view + kanban board)
- **Objects:** Deal (with stages, amounts, probability, relations to Person/Company)

### lead-management
- **Sidebar:** Leads Group (with CSV import, category filtering)
- **Objects:** LeadList, Lead

### linkedin-leads
- **Sidebar:** LinkedIn Leads (AI-powered search + validation)
- **Features:** Perplexity AI search, URL validation, auto-categorization, push to CRM leads, author research agent
- **Depends on:** lead-management (uses Lead/LeadList objects)

### google-places-leads
- **Sidebar:** Google Places Leads (AI-powered business discovery)
- **Features:** Perplexity AI search, AI opportunity scoring, push to CRM leads, worldwide city autocomplete
- **Objects:** GooglePlaceLead, GooglePlaceGrid
- **Depends on:** lead-management (for push to CRM)

---

## Configuration After Installation

### Email Campaigns
After installing, the client needs to configure SMTP:
1. Go to **Email Campaigns** in the sidebar
2. Click the **Settings** tab
3. Enter SMTP credentials (host, port, username, password)
4. Enter default sender name and email

### LinkedIn Leads & Google Places Leads
These use **Perplexity AI** via OpenRouter for search and analysis. The API key is embedded in the package. If the client wants to use their own API key:
1. Get an API key from [OpenRouter](https://openrouter.ai)
2. Update the key in the logic function files before building

---

## Updating a Package

To push an update to a client:

1. Pull the latest code:
   ```bash
   git pull
   ```

2. Bump the version in `package.json`:
   ```json
   { "version": "1.0.1" }
   ```

3. Rebuild and redeploy:
   ```bash
   yarn twenty build
   yarn twenty deploy
   yarn twenty install
   ```

**Note:** The version must be higher than the currently deployed version. Always bump before deploying.

---

## Troubleshooting

### "Version must be higher than currently deployed version"
Bump the version in `package.json` before deploying.

### "App route returns empty response"
The logic functions need workspace context from authentication. Make sure the API key is valid and has admin access.

### "FrontComponent error: not a child of this node"
Hard refresh the browser (Ctrl+Shift+R). This is a caching issue.

### Leads don't load on page open
The Google Places page uses direct GraphQL queries for data loading. If it shows "No leads yet", click the **Refresh** button.

---

## Support

For integration support, contact:
- **Email:** contact@cocolevio.com
- **Website:** https://cocolevio.com

---

*Document version: 1.0 | Last updated: June 2026*
