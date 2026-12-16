# NEXORA AI Website

Public website: https://farhadkhankakar65-glitch.github.io/umair-estate/

## Current status

- Static NEXORA AI marketing website hosted on GitHub Pages.
- Responsive black-and-gold layout.
- Service information, FAQ, demo assistant, and enquiry form.
- Enquiry form opens the visitor's email app; it does not store submissions in a database.
- The assistant is a local scripted demo, not a connected AI model.
- No live order processing, owner dashboard, payment verification, or customer database is connected to this GitHub Pages site yet.

## Publishing

The site is served from the repository's GitHub Pages deployment. Changes to files in `public/` appear after the Pages deployment completes.

## Before accepting real customer orders

1. Connect the frontend to a production database with secure row-level access policies.
2. Add owner authentication and a protected leads/orders dashboard.
3. Validate and rate-limit public submissions.
4. Add a privacy notice and clear customer consent.
5. Test the full customer-to-owner workflow, including notifications and status updates.
6. Keep price quotes, refunds, and payment confirmation under owner approval.

Do not put database service-role keys, passwords, or other secrets in public frontend files.
