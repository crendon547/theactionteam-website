# Setup Guide — New Codespace / Repo

This is the latest version of the site as of June 11, 2026, with all compliance edits applied.

## What's included
- All website code (`app/`, `public/`, configs)
- Updated `page.tsx` with all compliance edits:
  - "Loan Officer | Fairway Home Mortgage" under Cesar's name (team card + footer)
  - NMLS Consumer Access logo + link to entity URL (.../company/2289)
  - Customer service line: (877) 699-0353 and customerservice@fairwaymc.com
  - Privacy Policy + Terms of Use + Legal Disclosures links
  - "Licensed In: IL — Legal Disclosures" (UPDATE this with full state list)
  - Fairway TCPA disclaimer on consent (English + Spanish)
  - Elfsight Google reviews widget (replaces hand-typed reviews)
  - "Copyright©2025" removed from disclosure
- All images (your photo, promo graphic, transparent RE/MAX logo, NMLS logo)
- `google-apps-script.js` — paste into Google Apps Script for Sheets integration

## What's NOT included (you create these in your new Codespace)
- `node_modules` — install with `npm install`
- `.env.local` — create this fresh (see below); contains private secrets
- `.next` build cache — created automatically

## First-time setup in your new Codespace

1. Upload this zip and unzip it.
2. In the terminal:
   ```
   cd theactionteam-red-white-app
   npm install
   ```
3. Create `.env.local` in the project root with:
   ```
   GOOGLE_SCRIPT_WEB_APP_URL=your-google-script-web-app-url
   LEADS_WEBHOOK_SECRET=your-secret-phrase
   ```
   (Use the same values you set up in your Google Apps Script. If this is a fully fresh setup, follow the Google Sheets setup section in README.md.)
4. Run:
   ```
   npm run dev
   ```
5. Open the forwarded port (3000) from the PORTS tab.

## Still open / TODO
- Update "Licensed In:" line with full list of states (currently just IL placeholder)
- Confirm Spanish TCPA wording with Fairway compliance (AI-translated, may need official version)
- Decide on Fairway disclosure scope based on "Ernestina's site / Cesar featured" framing
- Document 60/40 cost split with Ernestina before paying for hosting
- Get RE/MAX brokerage sign-off on the branding
- Deploy to a permanent host (e.g., Vercel) only AFTER compliance final approval
