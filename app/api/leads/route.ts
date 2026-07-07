import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

type LeadPayload = Record<string, string | boolean | number | undefined | null>;

function clean(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return "";
}

function calculateLeadScore(body: LeadPayload): number {
  let score = 0;

  const timeframe = `${clean(body.buyingTimeframe)} ${clean(body.sellingTimeframe)}`.toLowerCase();
  if (
    timeframe.includes("asap") ||
    timeframe.includes("0-3") ||
    timeframe.includes("0 a 3") ||
    timeframe.includes("lo antes posible")
  ) {
    score += 30;
  }

  const preApproved = clean(body.preApproved).toLowerCase();
  if (["yes", "si", "sí"].includes(preApproved)) {
    score += 20;
  }

  if (clean(body.phone)) score += 10;
  if (clean(body.notes)) score += 10;
  if (clean(body.budgetRange) || clean(body.estimatedHomeValue)) score += 10;

  return score;
}

function validateLead(body: LeadPayload): string | null {
  if (body.website && clean(body.website)) return "spam";
  if (!body.consent) return "Consent is required.";
  if (!clean(body.firstName)) return "First name is required.";
  if (!clean(body.lastName)) return "Last name is required.";
  if (!clean(body.email)) return "Email is required.";
  if (!clean(body.phone)) return "Phone is required.";
  if (!clean(body.leadType)) return "Lead type is required.";

  if (body.leadType === "buyer") {
    if (!clean(body.cityOrArea)) return "City or area is required.";
    if (!clean(body.buyingTimeframe)) return "Buying timeframe is required.";
  }

  if (body.leadType === "seller") {
    if (!clean(body.propertyCity)) return "Property city is required.";
    if (!clean(body.sellingTimeframe)) return "Selling timeframe is required.";
  }

  return null;
}

function toCsvValue(value: unknown): string {
  const text = clean(value).replace(/"/g, '""');
  return `"${text}"`;
}

async function saveLocalBackup(payload: LeadPayload) {
  const dataDir = path.join(process.cwd(), "data");
  await fs.mkdir(dataDir, { recursive: true });

  const csvPath = path.join(dataDir, "leads.csv");
  const headers = [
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

  const row = [
    payload.submittedAt,
    payload.source,
    payload.language,
    payload.leadType,
    payload.leadScore,
    payload.firstName,
    payload.lastName,
    payload.email,
    payload.phone,
    payload.cityOrArea,
    payload.budgetRange,
    payload.buyingTimeframe,
    payload.preApproved,
    payload.propertyCity,
    payload.propertyAddress,
    payload.estimatedHomeValue,
    payload.sellingTimeframe,
    payload.preferredLanguage,
    payload.notes,
    payload.consent,
  ];

  try {
    await fs.access(csvPath);
  } catch {
    await fs.writeFile(csvPath, `${headers.map(toCsvValue).join(",")}\n`, "utf8");
  }

  await fs.appendFile(csvPath, `${row.map(toCsvValue).join(",")}\n`, "utf8");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadPayload;

    const validationError = validateLead(body);

    if (validationError === "spam") {
      return NextResponse.json({ success: true, ignored: true });
    }

    if (validationError) {
      return NextResponse.json({ success: false, error: validationError }, { status: 400 });
    }

    const payload: LeadPayload = {
      submittedAt: new Date().toISOString(),
      source: "The Action Team Website",
      language: clean(body.language),
      leadType: clean(body.leadType),
      leadScore: calculateLeadScore(body),
      firstName: clean(body.firstName),
      lastName: clean(body.lastName),
      email: clean(body.email),
      phone: clean(body.phone),
      cityOrArea: clean(body.cityOrArea),
      budgetRange: clean(body.budgetRange),
      buyingTimeframe: clean(body.buyingTimeframe),
      preApproved: clean(body.preApproved),
      propertyCity: clean(body.propertyCity),
      propertyAddress: clean(body.propertyAddress),
      estimatedHomeValue: clean(body.estimatedHomeValue),
      sellingTimeframe: clean(body.sellingTimeframe),
      preferredLanguage: clean(body.preferredLanguage),
      notes: clean(body.notes),
      consent: Boolean(body.consent),
      secret: process.env.LEADS_WEBHOOK_SECRET,
    };

    const scriptUrl = process.env.GOOGLE_SCRIPT_WEB_APP_URL;

    if (!scriptUrl) {
      await saveLocalBackup(payload);
      return NextResponse.json({
        success: true,
        savedTo: "local-backup",
        warning: "GOOGLE_SCRIPT_WEB_APP_URL is not configured yet.",
      });
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await response.text();

    if (!response.ok) {
      await saveLocalBackup(payload);
      return NextResponse.json(
        {
          success: false,
          error: "Google Sheets request failed. A local backup was saved.",
          details: text,
        },
        { status: 502 }
      );
    }

    let data: unknown = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    return NextResponse.json({ success: true, googleResponse: data });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Unable to process lead." },
      { status: 500 }
    );
  }
}
