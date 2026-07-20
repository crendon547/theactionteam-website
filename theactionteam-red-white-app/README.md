# TheActionTeam Website

Red and white bilingual lead website for TheActionTeam with buyer/seller forms, Cesar Rendon preferred lender section, Google Sheets lead capture, and compliance logo placement.

## Image files

Images go in `public/images`:

- `action-team-photo.jpg` - Realtor team photo
- `cesar-rendon.jpg` - Cesar Rendon preferred lender photo
- `action-team-logo.png` - Action Team logo
- `fairway-home-nmls-logo.png` - Fairway Home Mortgage/NMLS logo
- `equal-housing-opportunity.png` - Equal Housing Opportunity logo

A temporary Cesar placeholder is included. Replace `public/images/cesar-rendon.jpg` with the real headshot when ready.

## Run in Codespaces

```bash
npm install
npm run dev
```

Open the forwarded port for `http://localhost:3000`.

## Google Sheets setup

Leads are sorted automatically into three tabs, which the script creates for
you on the first matching submission:

- `Buyers - No Preapproval` — buyers who answered No or Not sure to pre-approval
- `Buyers - Preapproved` — buyers who answered Yes to pre-approval
- `Sellers` — all seller submissions

You do NOT need to create or name the tabs yourself; the script handles it.

1. Create a Google Sheet (any name, e.g. `TheActionTeam Leads`).
2. Go to `Extensions > Apps Script`.
3. Paste the code from `google-apps-script.js`.
4. Change this line in Apps Script:

```javascript
const SECRET = "replace-with-your-private-secret";
```

Use a private secret, for example:

```javascript
const SECRET = "TheActionTeamLeads2026";
```

6. Deploy the Apps Script:

```text
Deploy > New deployment > Web app
Execute as: Me
Who has access: Anyone
```

7. Copy the Web App URL.

## Environment variables

Create `.env.local` in Codespaces:

```env
GOOGLE_SCRIPT_WEB_APP_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
LEADS_WEBHOOK_SECRET=TheActionTeamLeads2026
```

The secret in `.env.local` must match the `SECRET` value inside Apps Script.

## Lead source

All website leads are sent as:

```text
The Action Team Website
```

## Compliance note

Before publishing publicly, review the final website with your company/compliance team. The footer includes NMLS Consumer Access language, Equal Housing Opportunity, and a note that the site is not a loan approval or commitment to lend.
