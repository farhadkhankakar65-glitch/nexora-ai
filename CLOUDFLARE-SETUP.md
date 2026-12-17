# Cloudflare Pages deployment — NEXORA AI

This branch is separate from the existing GitHub Pages site on `main`.

## 1. Deploy the website

1. In Cloudflare dashboard, open **Workers & Pages**.
2. Choose **Create application → Pages → Connect to Git**.
3. Connect GitHub and select `farhadkhankakar65-glitch/nexora-ai`.
4. Production branch: `cloudflare-pages`.
5. Framework preset: **None**. Build command: leave blank. Build output directory: `.` (repository root).
6. Save and deploy.

The site includes a working FAQ demo endpoint at `POST /api/chat`. Without a Workers AI binding it uses the limited approved-FAQ fallback. To enable AI responses, add a Workers AI binding named `AI` in the Pages project's **Settings → Functions → Workers AI bindings**, then redeploy. It must remain limited to approved business information.

## 2. Create enquiry storage

1. Cloudflare → **Storage & databases → D1** → Create database named `nexora-leads`.
2. Open its console and run the complete contents of `schema.sql`.
3. Pages project → **Settings → Functions → D1 database bindings**.
4. Add variable name `DB` and select database `nexora-leads`.
5. Save and redeploy.

The public form sends `POST /api/leads`. It will not save enquiries until this binding is configured.

## 3. Configure the private owner dashboard

1. In the Pages project, open **Settings → Variables and Secrets** (Functions).
2. Add a secret named exactly `ADMIN_TOKEN`. Generate a long, unique random value; do not reuse a personal password and do not put the value in GitHub or public files.
3. Save and redeploy.
4. Open `https://YOUR-PAGES-DOMAIN/admin.html`, enter that token, and review enquiries. The dashboard calls the protected `/api/admin/leads` endpoint; the token is not saved in the page.
5. Keep the token private and sign out on shared devices.

Cloudflare account ownership, secret creation, and billing/account permissions must be handled by the account holder with a responsible adult's supervision.

## 4. Test before sharing

- Open the public website and submit a test enquiry using a test email address.
- Confirm the row appears in D1 and in `/admin.html`.
- Change its status and confirm it updates.
- Test the FAQ preview.
- Do not advertise the form/dashboard as operational until these tests pass.

## Limitations

- This is a starter system, not a complete agency automation platform.
- Email notifications, customer email automation, payment processing/verification, refunds, and automatic fulfilment are not implemented.
- The FAQ assistant only uses the approved knowledge included in the code; Workers AI is optional.
- Add rate limiting / bot protection and test privacy, retention, and access controls before collecting leads at scale.
- Never store card details, passwords, or sensitive customer information in enquiries.
