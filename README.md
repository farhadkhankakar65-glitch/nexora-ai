# NEXORA AI

**Live website:** https://farhadkhankakar65-glitch.github.io/nexora-ai/

## Public website
- Responsive black-and-gold homepage and service information.
- Portfolio page with clearly labelled illustrative workflow concepts.
- Privacy and terms pages.
- Enquiry form is configured to use FormSubmit, but successful delivery is **not verified**. Test with a non-sensitive enquiry before relying on it.
- The on-page assistant is a scripted preview, not a connected production AI system.

## Production status
The GitHub Pages site is a public marketing website. It is not yet a complete automation platform:
- No live customer database or owner dashboard on the public GitHub Pages site.
- No verified email notification pipeline.
- No payment processing, payment verification, refunds, or automatic fulfilment.
- No production AI model is connected to the public homepage.

## Separate Cloudflare backend branch
The `cloudflare-pages` branch contains a starter Cloudflare Pages Functions backend, D1 schema, and token-protected owner dashboard. It is **not deployed**. It requires a Cloudflare Pages project, D1 database binding named `DB`, and a secret named `ADMIN_TOKEN`. Follow `CLOUDFLARE-SETUP.md` on that branch. Account-level setup and secret creation must be completed by the account holder with responsible adult supervision.

## Security
- Never put passwords, API keys, owner tokens, or payment credentials in public files.
- Do not collect card details or sensitive personal information through the enquiry form.
- Verify form delivery and access controls before collecting real customer information.
