"use server";

import { forms, type InvolvedKind } from "@/data/site";
import { renderEmail, type EmailRow } from "@/lib/email";

export type FormState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Record<string, string>;
};

const FALLBACK =
  "Sorry, the message could not be sent. Please call +91 95821 81227 or email seeratparashaktifoundation@gmail.com.";

const text = (f: FormData, key: string, max = 200) =>
  String(f.get(key) ?? "").trim().slice(0, max);
const digits = (v: string) => v.replace(/\D/g, "");

/** Bots fill the hidden field, or submit faster than a person can type. */
function looksLikeBot(f: FormData) {
  if (text(f, "website")) return true;
  const started = Number(f.get("started"));
  return !started || Date.now() - started < 2500;
}

/** A plain address only, so a reply can't be sent to anyone else. */
const replyTo = (email: string) => (/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) ? email : undefined);

/** Shown as the sender in the team's inbox. Override with CONTACT_FROM_EMAIL once a domain is verified. */
const DEFAULT_FROM = "Seerat Parashakti Foundation Website <onboarding@resend.dev>";

/** Sends the form to the team; Reply in their inbox goes to the sender's email, if they gave one. */
async function deliver({
  subject,
  form,
  heading,
  rows,
  long,
  name,
  phone,
  note,
  senderEmail = "",
}: {
  subject: string;
  form: string;
  heading: string;
  rows: EmailRow[];
  long?: string[];
  name: string;
  phone?: string;
  note?: string;
  senderEmail?: string;
}) {
  const { html, text: body } = renderEmail({ form, heading, rows, long, name, phone, note, email: senderEmail });
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!key || !to) {
    // Not connected yet: show the message in the dev server log, refuse in production.
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[contact form] ${subject}\n${body}\n`);
      return true;
    }
    console.error("[contact form] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return false;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to: to.split(",").map((s) => s.trim()),
      subject,
      html,
      text: body,
      reply_to: replyTo(senderEmail),
    }),
  });
  if (!res.ok) console.error("[contact form] email failed", res.status, await res.text());
  return res.ok;
}

export async function sendLegalRequest(_: FormState, f: FormData): Promise<FormState> {
  if (looksLikeBot(f)) return { status: "sent" };

  const name = text(f, "name", 80);
  const phone = text(f, "phone", 20);
  const district = text(f, "district", 60);
  const issue = text(f, "issue", 60);
  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please tell us what to call you.";
  if (digits(phone).length < 10) errors.phone = "Please enter a 10-digit phone number.";
  if (!district) errors.district = "Please tell us your district.";
  if (!(forms.legalIssues as readonly string[]).includes(issue)) errors.issue = "Please choose one.";
  if (f.get("consent") !== "on") errors.consent = "Please tick this so we can call you.";
  if (Object.keys(errors).length) return { status: "error", errors };

  const time = text(f, "time", 20);
  const ok = await deliver({
    subject: `Legal help request — ${issue} (${district})`,
    form: "Legal help",
    heading: `${name} from ${district} needs help: ${issue}`,
    name,
    phone,
    note: `${time ? `Best time to call: ${time}. ` : ""}They asked for a call, not an email.`,
    rows: [
      ["Name", name],
      ["Phone / WhatsApp", phone],
      ["District", district],
      ["Needs help with", issue],
      ["Best time to call", time],
      ["Details", text(f, "details", 2000)],
    ],
    long: ["Details"],
  });
  return ok ? { status: "sent" } : { status: "error", message: FALLBACK };
}

const involvedHeading: Record<InvolvedKind, string> = {
  volunteer: "wants to volunteer",
  donate: "wants to donate",
  school: "wants to invite you to their school or college",
  other: "wants to get involved",
};

export async function sendInvolved(_: FormState, f: FormData): Promise<FormState> {
  if (looksLikeBot(f)) return { status: "sent" };

  const kind = forms.involvedKinds.find((k) => k.value === text(f, "kind", 20));
  const name = text(f, "name", 80);
  const phone = text(f, "phone", 20);
  const email = text(f, "email", 120);
  const errors: Record<string, string> = {};
  if (!kind) errors.kind = "Please choose one.";
  if (!name) errors.name = "Please enter your name.";
  if (digits(phone).length < 10) errors.phone = "Please enter a 10-digit phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "This email doesn't look right.";
  if (kind?.value === "school" && !text(f, "institution")) errors.institution = "Please enter the school or college.";
  if (Object.keys(errors).length || !kind) return { status: "error", errors };

  const rows: [string, string][] = [
    ["Wants to", kind.label],
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["City", text(f, "city", 60)],
  ];
  if (kind.value === "volunteer") rows.push(["Can help with", f.getAll("roles").map(String).join(", ").slice(0, 200)]);
  if (kind.value === "donate") rows.push(["Would like to give", text(f, "give", 60)]);
  if (kind.value === "school")
    rows.push(["School / college", text(f, "institution", 120)], ["Students (about)", text(f, "students", 20)]);
  rows.push(["Message", text(f, "message", 2000)]);

  const ok = await deliver({
    subject: `Get involved — ${kind.label}: ${name}`,
    form: "Get involved",
    heading: `${name} ${involvedHeading[kind.value]}`,
    name,
    phone,
    note: email ? undefined : "They did not give an email.",
    rows,
    long: ["Message"],
    senderEmail: email,
  });
  return ok ? { status: "sent" } : { status: "error", message: FALLBACK };
}

export async function sendCsr(_: FormState, f: FormData): Promise<FormState> {
  if (looksLikeBot(f)) return { status: "sent" };

  const who = String(f.get("who") ?? "");
  const individual = who === "Individual";
  const ways = forms.partnerWays.filter((w) => f.getAll("ways").includes(w.value)).map((w) => w.label);
  const company = individual ? "" : text(f, "company", 120);
  const name = text(f, "name", 80);
  const email = text(f, "email", 120);
  const phone = text(f, "phone", 20);
  const errors: Record<string, string> = {};
  if (!ways.length) errors.ways = "Please choose at least one way.";
  if (!individual && !company) errors.company = "Please enter the name.";
  if (!name) errors.name = individual ? "Please enter your name." : "Please enter a contact person.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  if (phone && digits(phone).length < 10) errors.phone = "Please enter a 10-digit phone number.";
  if (Object.keys(errors).length) return { status: "error", errors };

  const areas = f
    .getAll("areas")
    .map(String)
    .filter((a) => (forms.csrAreas as readonly string[]).includes(a));
  const ok = await deliver({
    subject: `Partner enquiry (${ways.join(", ")}) — ${company || name}`,
    form: "Partner / CSR",
    heading: company ? `${company} wants to partner with you` : `${name} wants to partner with you`,
    name,
    phone,
    long: ["Message"],
    senderEmail: email,
    rows: [
    ["I am", (forms.partnerTypes as readonly string[]).includes(who) ? who : ""],
    ["How they want to join", ways.join(", ")],
    ["Company / organisation", company],
    ["Contact person", name],
    ["Designation", text(f, "designation", 80)],
    ["Email", email],
    ["Phone", phone],
    ["Areas of interest", areas.join(", ")],
    ["Message", text(f, "message", 2000)],
    ],
  });
  return ok ? { status: "sent" } : { status: "error", message: FALLBACK };
}
