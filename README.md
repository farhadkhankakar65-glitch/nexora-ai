# NEXORA AI

**Live website:** https://farhadkhankakar65-glitch.github.io/nexora-ai/

## Website features currently in the repository

- Responsive black-and-gold NEXORA AI website.
- Service catalogue, engagement levels, process explanation and FAQs.
- Local scripted assistant demo. It is **not** a live AI model and only uses fixed, approved sample responses.
- Enquiry form submits consented enquiries to the configured Supabase REST endpoint.
- Separate **Open in Gmail** action prepares an email draft addressed to the NEXORA contact inbox. The visitor must review and send the email themselves.

## Important production status

The public site is deployed, but the full customer-support product is not yet complete.

- Supabase submission code is present, but a real submission still needs to be tested in the live site and verified in the database.
- No protected owner dashboard or owner sign-in UI is implemented.
- The assistant is not connected to an AI model or a server-side AI endpoint.
- No live order processing, payment collection, payment verification, refunds or automatic customer fulfilment is implemented.
- The site must not be described as providing 24/7 live AI support until the AI provider, server-side endpoint, knowledge base and monitoring are configured and tested.

## Security requirements before launch

1. Keep Supabase service-role keys and AI provider secrets on a server-side function only. Never place them in public HTML or JavaScript.
2. Restrict owner data access to a verified owner identity. Do not rely on a generic authenticated-user policy for private customer records.
3. Keep public insert policies narrow, validate input and add spam/rate controls.
4. Add a clear privacy notice and retention policy for customer enquiries.
5. Test form submission, database storage, owner access and email delivery end to end.

## Publishing

GitHub Pages deploys the static site from this repository. Check the GitHub Actions deployment run after each code change before treating the change as live.
