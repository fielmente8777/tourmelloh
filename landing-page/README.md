# lp.tourmelloh.com

Source of the ads landing page (Vercel project `tourmelloh-landing`).

The live build (28 Dec 2026) downloads `index.html` from this repo at commit `111901e` and checks its SHA-1.
A push here does NOT update the live page: it needs a new Vercel deployment.

To deploy a change:
1. Commit the new `index.html` here.
2. Deploy a folder holding the new `index.html` and the existing `api/enquiry.js` to the `tourmelloh-landing` project.

`api/enquiry.js` (saves leads to the Eazotel dashboard) is not in this repo. It is in the source of the live Vercel deployment.
Deploying without it breaks the form. Deploying an old local copy of `index.html` undoes the changes below.

Changes on 28 Dec 2026:
- WhatsApp buttons ask for a name and number first and save them to the dashboard.
- The form conversion (`lp_lead_submit`) fires only after the dashboard confirms the save.

Changes on 30 Dec 2026 (report deck, page 43):
- Group headline and photo on the default, `?d=varanasi` and `?d=kashi` pages.
- Hotels (comfort levels) shown before the packages. Group size asked first, with no pre-selected number.
- Southern cities suggested in "Travelling from".
