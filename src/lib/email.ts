/**
 * The email the team gets when someone fills a form on the website,
 * in a letterhead style: logo and name on top, the details, then Reply
 * and Call buttons. Email apps ignore stylesheets, so every style is
 * inline and the layout is tables. A plain-text copy goes with it.
 */
import { contact } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

export type EmailRow = [label: string, value: string];

type Message = {
  /** Which form: "Legal help", "Get involved" or "Partner / CSR". */
  form: string;
  /** One sentence saying who wrote and why, e.g. "Asha Sharma wants to volunteer". */
  heading: string;
  rows: EmailRow[];
  /** Labels whose value is long text, shown below the table. */
  long?: string[];
  /** Name for the buttons and the plain-text next step. */
  name: string;
  /** The sender's email, for the Reply button. Empty if they gave none. */
  email?: string;
  /** The sender's phone, for the Call button. */
  phone?: string;
  /** A line under the buttons, e.g. the best time to call. */
  note?: string;
};

const C = {
  ink: "#1d1420",
  muted: "#7a6f7d",
  paper: "#fbf7f2",
  line: "#eee5dc",
  border: "#e8ddd2",
  primary: "#e8177f",
  primaryDark: "#c4106a",
};
const SANS = "Arial,Helvetica,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const isEmail = (v: string) => /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v);
/** The last ten digits, for a tel: link with the India code. */
const tenDigits = (v: string) => {
  const d = v.replace(/\D/g, "").slice(-10);
  return d.length === 10 ? d : "";
};

const link = (href: string, label: string) =>
  `<a href="${href}" style="color:${C.primaryDark};text-decoration:none">${label}</a>`;

/** Email addresses and phone numbers become links the team can tap. */
function valueHtml(label: string, value: string) {
  if (!value) return `<span style="color:${C.muted}">—</span>`;
  if (/email/i.test(label) && isEmail(value)) return link(`mailto:${esc(value)}`, esc(value));
  if (/phone/i.test(label) && tenDigits(value)) return link(`tel:+91${tenDigits(value)}`, esc(value));
  return esc(value).replace(/\n/g, "<br>");
}

const when = () =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(
    new Date(),
  );

export function renderEmail({ form, heading, rows, long = [], name, email = "", phone = "", note }: Message) {
  const sent = `${when()} IST`;
  const office = contact.offices[0];
  const address = `${office.street}, ${office.city} ${office.postalCode}, Haryana`;
  const first = name.split(/\s+/)[0] || name;
  const replyable = isEmail(email);
  const tel = tenDigits(phone);

  const short = rows.filter(([k]) => !long.includes(k));
  const blocks = rows.filter(([k, v]) => long.includes(k) && v);

  const cell = (i: number, last: boolean) =>
    `padding:10px 0;border-top:1px solid ${C.line};${last ? `border-bottom:1px solid ${C.line};` : ""}vertical-align:top`;
  const table = short
    .map(([k, v], i) => {
      const last = i === short.length - 1;
      return `<tr><td style="${cell(i, last)};width:36%;color:${C.muted}">${esc(k)}</td><td style="${cell(i, last)};color:${C.ink}">${valueHtml(k, v)}</td></tr>`;
    })
    .join("");

  const longHtml = blocks
    .map(
      ([k, v]) =>
        `<div style="font-size:13px;color:${C.muted};margin-top:18px">${esc(k)}</div>` +
        `<div style="font-size:14px;line-height:1.6;margin-top:6px;padding:14px 16px;background:${C.paper};border-radius:8px;color:${C.ink}">${valueHtml(k, v)}</div>`,
    )
    .join("");

  const buttons = [
    replyable &&
      `<a href="mailto:${esc(email)}" style="display:inline-block;margin:0 8px 8px 0;background:${C.primary};color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:11px 20px;border-radius:999px">Reply to ${esc(first)}</a>`,
    tel &&
      `<a href="tel:+91${tel}" style="display:inline-block;margin:0 8px 8px 0;${replyable ? `color:${C.ink};border:1px solid ${C.border};padding:10px 19px` : `background:${C.primary};color:#ffffff;padding:11px 20px`};text-decoration:none;font-weight:bold;font-size:14px;border-radius:999px">Call ${esc(phone)}</a>`,
  ]
    .filter(Boolean)
    .join("");

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#ffffff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:${SANS};color:${C.ink};background:#ffffff">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
  <tr><td style="padding:28px 32px 0">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:12px;vertical-align:middle"><img src="${siteUrl}/icon-512.png" width="44" height="44" alt="Seerat Parashakti Foundation" style="display:block;border:0;border-radius:50%"></td>
      <td style="vertical-align:middle">
        <div style="font-family:${SERIF};font-size:18px;color:${C.ink}">Seerat Parashakti Foundation</div>
        <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted};margin-top:2px">Website form</div>
      </td>
    </tr></table>
    <div style="height:2px;width:48px;background:${C.primary};margin-top:20px;font-size:0;line-height:0">&nbsp;</div>
  </td></tr>
  <tr><td style="padding:22px 32px 0">
    <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:${C.primary};font-weight:bold">${esc(form)}</div>
    <div style="font-family:${SERIF};font-size:24px;line-height:1.25;margin-top:6px;color:${C.ink}">${esc(heading)}</div>
    <div style="font-size:13px;color:${C.muted};margin-top:6px">${esc(sent)}</div>
  </td></tr>
  <tr><td style="padding:20px 32px 0">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">${table}</table>
    ${longHtml}
  </td></tr>
  <tr><td style="padding:24px 32px 20px">
    ${buttons}
    ${note ? `<div style="font-size:13px;color:${C.muted};margin-top:4px">${esc(note)}</div>` : ""}
  </td></tr>
  <tr><td style="padding:16px 32px 28px;border-top:1px solid ${C.line};font-size:12px;line-height:1.6;color:${C.muted}">
    Seerat Parashakti Foundation · ${esc(address)}<br>Sent from the contact form on the website.
  </td></tr>
</table>
</td></tr>
</table>
</body></html>`;

  const next = [
    replyable && `Reply to this email to write to ${name}.`,
    tel && `Call: ${phone}`,
    note,
  ].filter(Boolean);

  const text = [
    `${form}: ${heading}`,
    sent,
    "",
    ...rows.map(([k, v]) => (long.includes(k) ? `\n${k}:\n${v || "—"}` : `${k}: ${v || "—"}`)),
    "",
    ...next,
    "",
    "Seerat Parashakti Foundation · Sent from the contact form on the website.",
  ].join("\n");

  return { html, text };
}
