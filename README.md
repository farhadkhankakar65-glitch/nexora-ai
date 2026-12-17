# NEXORA AI

**Live website:** https://farhadkhankakar65-glitch.github.io/nexora-ai/

## Website features

- Responsive luxury black-and-gold NEXORA AI website.
- Service catalogue, engagement levels, process explanation and FAQs.
- Local scripted assistant demo. It is **not** connected to a live AI model and uses fixed sample responses.
- Customer enquiry form submits to FormSubmit using its activation-token endpoint.
- A separate email link lets visitors contact the NEXORA inbox directly.

## Current production status

- GitHub Pages deployment is active.
- FormSubmit endpoint has been configured with the activation token supplied by the account owner.
- **Email activation and end-to-end delivery are not yet verified.** Submit a test enquiry and confirm the recipient inbox receives it before relying on the form.
- No protected owner dashboard or owner sign-in UI is implemented.
- The assistant is not connected to a live AI model or server-side AI endpoint.
- No live order processing, payment collection, payment verification, refunds or automatic customer fulfilment is implemented.

## Security and launch checklist

1. Keep AI provider secrets and any private credentials on a server-side service only. Never put them in public HTML or JavaScript.
2. Restrict owner data access to a verified owner identity.
3. Validate public form input and maintain spam controls.
4. Add a clear privacy notice and enquiry-retention policy before collecting customer data at scale.
5. Test form submission and email delivery end to end.
6. Do not advertise live AI support or automatic fulfilment until those services are connected and tested.

## Publishing

GitHub Pages deploys the static site from this repository. Check the GitHub Actions deployment run after each code change before treating the change as live.
