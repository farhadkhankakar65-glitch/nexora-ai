# Cloudflare Pages deployment — NEXORA AI

This is a separate deployment branch. The existing GitHub Pages site on main is unchanged.

## Deploy the site

1. In Cloudflare dashboard, open Workers & Pages.
2. Choose Create application → Pages → Connect to Git.
3. Connect GitHub and select farhadkhankakar65-glitch/nexora-ai.
4. Choose production branch: cloudflare-pages.
5. Framework preset: None. Build command: leave blank. Build output directory: / (repository root).
6. Click Save and Deploy.

## Set up enquiry storage

1. Cloudflare → Storage & databases → D1 → Create database; name it nexora-leads.
2. Open the D1 database console and run all SQL from schema.sql in this repository.
3. Open the Pages project → Settings → Functions → D1 database bindings.
4. Add binding: variable name DB; database nexora-leads.
5. Save, then redeploy.

The contact form sends POST /api/leads. Until the D1 binding exists, form submission intentionally returns an error and asks the visitor to email the business directly.

## Test

Submit a test enquiry on the deployed Pages site, then confirm the row exists in D1. Do not advertise the form as operational until this succeeds.

## Limitations

No owner dashboard, owner sign-in, lead-reading endpoint, email notification, payment processing, payment verification or automatic fulfilment exists yet. The /api/chat route is not connected to the website chat interface and is not a production AI service. Add spam protection and a protected owner dashboard before collecting customer leads at scale. Never put secrets in public files.
