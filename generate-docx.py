from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

doc = Document()
style = doc.styles['Normal']
style.font.name = 'Calibri'
style.font.size = Pt(11)

# Title
doc.add_paragraph('')
t = doc.add_paragraph()
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = t.add_run('Cocolevio Twenty Packages')
run.font.size = Pt(28)
run.font.color.rgb = RGBColor(0x7C, 0x3A, 0xED)
run.bold = True

t2 = doc.add_paragraph()
t2.alignment = WD_ALIGN_PARAGRAPH.CENTER
run2 = t2.add_run('Integration Guide')
run2.font.size = Pt(18)
run2.font.color.rgb = RGBColor(0x64, 0x74, 0x8B)

t3 = doc.add_paragraph()
t3.alignment = WD_ALIGN_PARAGRAPH.CENTER
run3 = t3.add_run('Deploy Cocolevio add-on packages to any Twenty CRM instance')
run3.font.size = Pt(12)
run3.font.color.rgb = RGBColor(0x94, 0xA3, 0xB8)

doc.add_paragraph('')
t4 = doc.add_paragraph()
t4.alignment = WD_ALIGN_PARAGRAPH.CENTER
run4 = t4.add_run('Version 1.0  |  June 2026')
run4.font.size = Pt(10)
run4.font.color.rgb = RGBColor(0x94, 0xA3, 0xB8)

doc.add_page_break()

# 1. Prerequisites
doc.add_heading('1. Prerequisites', level=1)
doc.add_paragraph('Before deploying any package, ensure the client has:')
prereqs = [
    'A running Twenty CRM instance (self-hosted) with admin access',
    'An API Key from Twenty (Settings > API Keys > Create API Key)',
    'Node.js 18+ installed on the deployment machine',
    'Yarn package manager (npm install -g yarn)',
]
for p in prereqs:
    doc.add_paragraph(p, style='List Bullet')

# 2. Available Packages
doc.add_heading('2. Available Packages', level=1)

table = doc.add_table(rows=6, cols=3)
table.style = 'Light Grid Accent 1'
headers = ['Package', 'Description', 'Key Features']
for i, h in enumerate(headers):
    table.rows[0].cells[i].text = h
    for para in table.rows[0].cells[i].paragraphs:
        for r in para.runs:
            r.bold = True

pkgs = [
    ('email-campaigns', 'Full email campaign system', 'HTML editor, multi-account SMTP, campaign logs, analytics'),
    ('deals-pipeline', 'Sales deals with kanban', 'Deal stages, probability, close dates, company/contact relations'),
    ('lead-management', 'Lead lists and tracking', 'Lead groups, CSV import, status tracking, category filtering'),
    ('linkedin-leads', 'LinkedIn lead discovery', 'Perplexity AI search, validation, categorization, author research agent'),
    ('google-places-leads', 'Business discovery via AI', 'Perplexity AI search, opportunity scoring, CRM push, worldwide'),
]
for i, (pkg, desc, feat) in enumerate(pkgs):
    table.rows[i+1].cells[0].text = pkg
    table.rows[i+1].cells[1].text = desc
    table.rows[i+1].cells[2].text = feat

# 3. Installation
doc.add_heading('3. Step-by-Step Installation', level=1)

steps = [
    ('Step 1: Clone the Repository',
     'git clone https://bitbucket.org/cocolevio/twenty-packages.git\ncd twenty-packages'),
    ('Step 2: Navigate to the Package',
     'cd packages/<package-name>\n\nReplace <package-name> with: email-campaigns, deals-pipeline, lead-management, linkedin-leads, or google-places-leads'),
    ('Step 3: Install Dependencies',
     'yarn install'),
    ('Step 4: Set Client Server Details',
     'export TWENTY_API_URL=https://crm.clientcompany.com\nexport TWENTY_API_KEY=eyJ...their-api-key\n\nWindows PowerShell:\n$env:TWENTY_API_URL = "https://crm.clientcompany.com"\n$env:TWENTY_API_KEY = "eyJ...their-api-key"'),
    ('Step 5: Build',
     'yarn twenty build'),
    ('Step 6: Fix Manifest (Windows only)',
     'node fix-manifest.mjs'),
    ('Step 7: Deploy',
     'yarn twenty deploy'),
    ('Step 8: Install',
     'yarn twenty install\n\nThe app now appears in the client sidebar.'),
]

for title, cmd in steps:
    p = doc.add_paragraph()
    run = p.add_run(title)
    run.bold = True
    run.font.size = Pt(12)
    code_p = doc.add_paragraph()
    code_run = code_p.add_run(cmd)
    code_run.font.name = 'Consolas'
    code_run.font.size = Pt(9)
    code_run.font.color.rgb = RGBColor(0x37, 0x41, 0x51)

# 4. Quick Deploy
doc.add_heading('4. Quick Deploy Script', level=1)
doc.add_paragraph('Each package includes a deploy.sh script. Usage:')
p = doc.add_paragraph()
run = p.add_run('bash deploy.sh https://crm.client.com eyJ...api-key')
run.font.name = 'Consolas'
run.font.size = Pt(10)
run.bold = True
doc.add_paragraph('This handles build, manifest fix, deploy, and install in one command.')

# 5. Multi-Client
doc.add_heading('5. Multi-Client Deployment', level=1)
doc.add_paragraph('Deploy the same package to multiple clients:')
clients = [
    'bash deploy.sh https://crm.client1.com eyJ...client1-key',
    'bash deploy.sh https://crm.client2.com eyJ...client2-key',
    'bash deploy.sh https://crm.client3.com eyJ...client3-key',
]
for c in clients:
    p = doc.add_paragraph()
    run = p.add_run(c)
    run.font.name = 'Consolas'
    run.font.size = Pt(9)

# 6. What Each Package Adds
doc.add_heading('6. What Each Package Adds', level=1)

pkg_details = [
    ('email-campaigns', [
        'Sidebar: Email Campaigns (editor, dashboard, sent emails)',
        'Sidebar: Connect Email (SMTP accounts)',
        'Objects: EmailCampaign, CampaignLog, ConnectedEmail',
    ]),
    ('deals-pipeline', [
        'Sidebar: Deals (list + kanban with 7 stages)',
        'Objects: Deal (stages, amounts, probability, Person/Company relations)',
    ]),
    ('lead-management', [
        'Sidebar: Leads Group (CSV import, category filtering)',
        'Objects: LeadList, Lead',
    ]),
    ('linkedin-leads', [
        'Sidebar: LinkedIn Leads AI (search + validation)',
        'Features: Perplexity AI search, URL validation, auto-categorization',
        'Features: Push to CRM, author research agent',
        'Depends on: lead-management',
    ]),
    ('google-places-leads', [
        'Sidebar: Google Places Leads (business discovery)',
        'Features: Perplexity AI search, deep AI opportunity scoring',
        'Features: Push to CRM, worldwide city autocomplete',
        'Objects: GooglePlaceLead, GooglePlaceGrid',
        'Depends on: lead-management (for Push to CRM)',
    ]),
]

for name, features in pkg_details:
    p = doc.add_paragraph()
    run = p.add_run(name)
    run.bold = True
    run.font.color.rgb = RGBColor(0x7C, 0x3A, 0xED)
    for f in features:
        doc.add_paragraph(f, style='List Bullet')

# 7. Configuration
doc.add_heading('7. Post-Install Configuration', level=1)

doc.add_heading('Email Campaigns - SMTP Setup', level=2)
smtp = [
    'Go to Email Campaigns in sidebar',
    'Click Settings tab',
    'Enter SMTP host, port, username, password',
    'Enter default sender name and email',
    'Save and test connection',
]
for s in smtp:
    doc.add_paragraph(s, style='List Number')

doc.add_heading('AI Search Packages - API Key', level=2)
doc.add_paragraph('LinkedIn Leads and Google Places use Perplexity AI via OpenRouter. Default API key is embedded. To use a custom key:')
ai = [
    'Get a key from https://openrouter.ai',
    'Edit the OPENROUTER_API_KEY in the logic function files',
    'Rebuild and redeploy',
]
for s in ai:
    doc.add_paragraph(s, style='List Number')

# 8. Updating
doc.add_heading('8. Updating a Package', level=1)
updates = [
    'Pull latest: git pull',
    'Bump version in package.json (must be higher)',
    'Build: yarn twenty build',
    'Fix manifest (Windows): node fix-manifest.mjs',
    'Deploy: yarn twenty deploy',
    'Install: yarn twenty install',
]
for s in updates:
    doc.add_paragraph(s, style='List Number')

p = doc.add_paragraph()
run = p.add_run('Important: ')
run.bold = True
p.add_run('Version must always be higher than the deployed version.')

# 9. Package Dependencies
doc.add_heading('9. Package Combinations', level=1)

dep_table = doc.add_table(rows=5, cols=2)
dep_table.style = 'Light Grid Accent 1'
dep_table.rows[0].cells[0].text = 'Client Needs'
dep_table.rows[0].cells[1].text = 'Install These'
for para in dep_table.rows[0].cells[0].paragraphs:
    for r in para.runs:
        r.bold = True
for para in dep_table.rows[0].cells[1].paragraphs:
    for r in para.runs:
        r.bold = True

combos = [
    ('Just email campaigns', 'email-campaigns'),
    ('Full CRM with deals', 'email-campaigns + deals-pipeline'),
    ('Lead generation tools', 'lead-management + linkedin-leads + google-places-leads'),
    ('Everything', 'All 5 packages'),
]
for i, (need, install) in enumerate(combos):
    dep_table.rows[i+1].cells[0].text = need
    dep_table.rows[i+1].cells[1].text = install

# 10. Troubleshooting
doc.add_heading('10. Troubleshooting', level=1)

issues = [
    ('Version error', 'Bump version in package.json before deploying.'),
    ('Empty response from app routes', 'API key may be invalid. Generate a new one.'),
    ('FrontComponent error', 'Hard refresh browser (Ctrl+Shift+R).'),
    ('Leads not loading', 'Click Refresh button on the page.'),
    ('Few LinkedIn results', 'LinkedIn blocks crawlers. Run multiple searches with different prompts.'),
]
for issue, fix in issues:
    p = doc.add_paragraph()
    run = p.add_run(issue + ': ')
    run.bold = True
    p.add_run(fix)

# 11. Support
doc.add_heading('11. Support', level=1)
doc.add_paragraph('Email: contact@cocolevio.com')
doc.add_paragraph('Website: https://cocolevio.com')

# Save
path = r'c:\Users\likhi\Documents\insider\cocolevio-twenty-packages\Cocolevio-Twenty-Packages-Integration-Guide.docx'
doc.save(path)
print('Saved:', path)
