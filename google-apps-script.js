/**
 * The Action Team — Lead Capture → Google Sheets + Notifications
 *
 * On every website submission this script:
 *   1. Saves the lead into the correct tab:
 *        • "Buyers - No Preapproval"  → buyers who answered No / Not sure
 *        • "Buyers - Preapproved"     → buyers who answered Yes
 *        • "Sellers"                  → all seller submissions
 *   2. Emails/texts the team a notification so you can respond fast.
 *   3. Sends the LEAD an instant auto-reply:
 *        • Buyers  → from Cesar (financing)
 *        • Sellers → from Ernestina (real estate)
 *
 * SETUP (one time):
 *   1. Open your Google Sheet → Extensions → Apps Script.
 *   2. Delete anything in the editor and paste this whole file in.
 *   3. Check the SETTINGS block below (already filled in for you).
 *   4. Make sure SECRET matches LEADS_WEBHOOK_SECRET in your .env.local.
 *   5. Deploy → Manage deployments → Edit → Version "New version" → Deploy.
 *   6. The first time it sends email it will ask permission — approve it
 *      (Run the autoReplyToLead function once, click Allow on the popup).
 */

/* =========================== SETTINGS =========================== */

// Must match LEADS_WEBHOOK_SECRET in your website's .env.local
const SECRET = "TheActionTeamLeads2026";

// Who gets ALERTED when a new lead arrives. Both of you are notified.
const NOTIFY_EMAILS = [
  "c.rendon647@gmail.com",
  "topbrokertina@gmail.com",
];

// OPTIONAL text alerts via carrier email-to-text gateway. "" = skip.
// Format: <10-digit number>@<carrier gateway>
//   AT&T 5551234567@txt.att.net | T-Mobile @tmomail.net | Verizon @vtext.com
const NOTIFY_TEXTS = [
  "3123208009@mms.att.net",   // Cesar  (AT&T - MMS gateway)
  "7082033333@tmomail.net",   // Tina   (T-Mobile)
];

// Auto-reply signatures the LEAD sees.
const CESAR = {
  name: "Cesar Rendon | The Action Team",
  phone: "312-320-8009",
  line: "NMLS 2744833",
};
const TINA = {
  name: "Ernestina Preciado | The Action Team",
  phone: "708-203-3333",
  line: "Action Team Lead",
};

/* =============================================================== */

const TABS = {
  buyerNoPreapproval: "Buyers - No Preapproval",
  buyerPreapproved: "Buyers - Preapproved",
  seller: "Sellers",
};

const HEADERS = [
  "Submitted At",
  "Source",
  "Language",
  "Lead Type",
  "Lead Score",
  "First Name",
  "Last Name",
  "Email",
  "Phone",
  "City / Area",
  "Budget Range",
  "Buying Timeframe",
  "Pre-approved",
  "Property City",
  "Property Address",
  "Estimated Home Value",
  "Selling Timeframe",
  "Preferred Language",
  "Notes",
  "Consent Given",
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");

    if (body.secret !== SECRET) {
      return jsonResponse({ success: false, error: "Unauthorized" });
    }

    const tabName = pickTab(body);
    const sheet = getOrCreateSheet(tabName);

    sheet.appendRow([
      body.submittedAt || new Date().toISOString(),
      body.source || "The Action Team Website",
      body.language || "",
      body.leadType || "",
      body.leadScore || "",
      body.firstName || "",
      body.lastName || "",
      body.email || "",
      body.phone || "",
      body.cityOrArea || "",
      body.budgetRange || "",
      body.buyingTimeframe || "",
      body.preApproved || "",
      body.propertyCity || "",
      body.propertyAddress || "",
      body.estimatedHomeValue || "",
      body.sellingTimeframe || "",
      body.preferredLanguage || "",
      body.notes || "",
      body.consent === true ? "Yes" : "No",
    ]);

    // Notifications never block saving the lead.
    try { notifyTeam(body, tabName); } catch (err) {}
    try { autoReplyToLead(body); } catch (err) {}

    return jsonResponse({ success: true, tab: tabName });
  } catch (error) {
    return jsonResponse({ success: false, error: error.message });
  }
}

function pickTab(body) {
  const leadType = String(body.leadType || "").toLowerCase();
  if (leadType === "seller") {
    return TABS.seller;
  }
  const preApproved = String(body.preApproved || "").trim().toLowerCase();
  const isPreapproved = ["yes", "si", "s\u00ed"].indexOf(preApproved) !== -1;
  return isPreapproved ? TABS.buyerPreapproved : TABS.buyerNoPreapproval;
}

/**
 * Emails / texts the team when a new lead comes in.
 */
function notifyTeam(body, tabName) {
  const name = [body.firstName, body.lastName].filter(Boolean).join(" ").trim() || "New lead";
  const isSeller = String(body.leadType || "").toLowerCase() === "seller";
  const score = body.leadScore || 0;
  const hot = Number(score) >= 50 ? "\ud83d\udd25 HOT " : "";

  const subject = hot + "New " + (isSeller ? "Seller" : "Buyer") + " Lead: " + name + " (" + tabName + ")";

  const lines = [
    "New lead from The Action Team website.",
    "",
    "Name:       " + name,
    "Phone:      " + (body.phone || "-"),
    "Email:      " + (body.email || "-"),
    "Type:       " + (body.leadType || "-"),
    "Tab:        " + tabName,
    "Lead Score: " + score,
    "Language:   " + (body.preferredLanguage || body.language || "-"),
    "",
  ];

  if (isSeller) {
    lines.push("Property City: " + (body.propertyCity || "-"));
    lines.push("Property Addr: " + (body.propertyAddress || "-"));
    lines.push("Est. Value:    " + (body.estimatedHomeValue || "-"));
    lines.push("Timeframe:     " + (body.sellingTimeframe || "-"));
  } else {
    lines.push("City / Area:   " + (body.cityOrArea || "-"));
    lines.push("Budget:        " + (body.budgetRange || "-"));
    lines.push("Timeframe:     " + (body.buyingTimeframe || "-"));
    lines.push("Pre-approved:  " + (body.preApproved || "-"));
  }

  if (body.notes) {
    lines.push("");
    lines.push("Notes: " + body.notes);
  }

  const message = lines.join("\n");

  NOTIFY_EMAILS.forEach(function (addr) {
    if (addr) MailApp.sendEmail({ to: addr, subject: subject, body: message });
  });

  const shortMsg = (hot ? "HOT " : "") + "Lead: " + name + " | " + (body.phone || "no phone") +
    " | " + (isSeller ? "Seller" : "Buyer") + " | " + tabName;
  NOTIFY_TEXTS.forEach(function (addr) {
    if (addr) MailApp.sendEmail({ to: addr, subject: "", body: shortMsg });
  });
}

/**
 * Instant auto-reply to the lead. Buyers hear from Cesar, sellers from Tina.
 * Skips quietly if no valid-looking email was provided.
 */
function autoReplyToLead(body) {
  const email = String(body.email || "").trim();
  if (email.indexOf("@") === -1) return;

  const firstName = String(body.firstName || "").trim();
  const isSeller = String(body.leadType || "").toLowerCase() === "seller";
  const signer = isSeller ? TINA : CESAR;

  const isSpanish = String(body.language || "").toLowerCase().indexOf("es") === 0 ||
    String(body.preferredLanguage || "").toLowerCase().indexOf("span") !== -1 ||
    String(body.preferredLanguage || "").toLowerCase().indexOf("espa") !== -1;

  let subject;
  let lines;

  if (isSpanish) {
    subject = "\u00a1Gracias! Recibimos tu informaci\u00f3n";
    lines = [
      (firstName ? "Hola " + firstName + "," : "Hola,"),
      "",
      "\u00a1Gracias por comunicarte con The Action Team! Recib\u00ed tu informaci\u00f3n y " +
        "me pondr\u00e9 en contacto contigo muy pronto para ayudarte con tu pr\u00f3ximo paso.",
      "",
      "Si necesitas algo de inmediato, ll\u00e1mame o escr\u00edbeme directamente al " + signer.phone + ".",
      "",
      "Hablamos pronto,",
      signer.name,
      signer.line,
    ];
  } else {
    subject = "Thanks! We received your information";
    lines = [
      (firstName ? "Hi " + firstName + "," : "Hi,"),
      "",
      "Thanks for reaching out to The Action Team! I've got your information and " +
        "I'll be in touch very soon to help with your next step.",
      "",
      "If you need anything right away, call or text me directly at " + signer.phone + ".",
      "",
      "Talk soon,",
      signer.name,
      signer.line,
    ];
  }

  MailApp.sendEmail({ to: email, subject: subject, body: lines.join("\n") });
}

function getOrCreateSheet(name) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
