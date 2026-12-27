# lp.tourmelloh.com

Source of the ads landing page (Vercel project `tourmelloh-landing`, deployed by hand, not from this repo).

`index.html` is the live page of 26 Dec 2026 plus two changes:
- WhatsApp buttons ask for a name and number first and save them to the dashboard.
- The form conversion (`lp_lead_submit`) fires only after the dashboard confirms the save.

To deploy: replace `index.html` in the folder that also holds `api/enquiry.js`, then deploy that folder.
`api/enquiry.js` is unchanged and is NOT in this repo. Deploying this folder alone would break the form.
