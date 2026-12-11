"use client";

import { Suspense, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { useSearchParams } from "next/navigation";
import { sendCsr, sendInvolved, sendLegalRequest, type FormState } from "@/app/actions/contact";
import { forms, type InvolvedKind, type PartnerWay } from "@/data/site";

type Tab = "legal" | "involved" | "csr";
const idle: FormState = { status: "idle" };
const EXIT_URL = "https://www.google.com";

const input =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/12 aria-[invalid=true]:border-primary";

/** Leaves for a neutral page without adding this site to the back stack. */
function quickExit() {
  window.location.replace(EXIT_URL);
}

/**
 * /contact?for=volunteer (from the Get involved cards) opens that choice.
 * The page is prerendered with the legal form; the link's choice is read
 * in the browser.
 */
export default function ContactFormsFromUrl() {
  return (
    <Suspense fallback={<ContactForms />}>
      <FromUrl />
    </Suspense>
  );
}

function FromUrl() {
  const wanted = useSearchParams().get("for");
  const kind = forms.involvedKinds.find((k) => k.value === wanted)?.value;
  const way = forms.partnerWays.find((w) => w.value === wanted)?.value;
  const tab: Tab = way ? "csr" : kind ? "involved" : "legal";
  return <ContactForms key={wanted ?? "legal"} initialTab={tab} initialKind={kind} initialWay={way} />;
}

function ContactForms({
  initialTab = "legal",
  initialKind = "volunteer",
  initialWay,
}: {
  initialTab?: Tab;
  initialKind?: InvolvedKind;
  initialWay?: PartnerWay;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [kind, setKind] = useState<InvolvedKind>(initialKind);

  // Esc is the quick exit while the legal help form is open.
  useEffect(() => {
    if (tab !== "legal") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && quickExit();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Choose a form" className="grid w-full grid-cols-3 gap-1 rounded-full bg-paper-deep p-1.5 sm:inline-flex sm:w-auto">
          {(
            [
              ["legal", "I need legal help", "Legal help"],
              ["involved", "I want to help", "Get involved"],
              ["csr", "Partner / CSR", "Partner"],
            ] as const
          ).map(([id, label, short]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              onClick={() => setTab(id)}
              className="tab-glow rounded-full px-2 py-2.5 text-sm font-semibold whitespace-nowrap text-ink-soft transition-all duration-300 hover:text-ink aria-selected:bg-white aria-selected:text-ink aria-selected:shadow-[0_6px_16px_-8px_rgba(29,20,32,0.35)] sm:px-5"
            >
              <span className="sm:hidden">{short}</span>
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
        {tab === "legal" && (
          <a
            href={EXIT_URL}
            onClick={(e) => {
              e.preventDefault();
              quickExit();
            }}
            title="Leaves this site straight away"
            className="inline-flex items-center gap-2 rounded-full bg-night px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-black"
          >
            Quick exit
            <kbd className="hidden rounded border border-white/30 px-1.5 font-sans text-[0.65rem] opacity-70 sm:inline">Esc</kbd>
          </a>
        )}
      </div>

      <div className="mt-7">
        <div role="tabpanel" id="panel-legal" aria-labelledby="tab-legal" hidden={tab !== "legal"}>
          <LegalForm />
        </div>
        <div role="tabpanel" id="panel-involved" aria-labelledby="tab-involved" hidden={tab !== "involved"}>
          <InvolvedForm kind={kind} setKind={setKind} />
        </div>
        <div role="tabpanel" id="panel-csr" aria-labelledby="tab-csr" hidden={tab !== "csr"}>
          <CsrForm initialWay={initialWay} />
        </div>
      </div>
    </div>
  );
}

function LegalForm() {
  const [state, action, pending] = useActionState(sendLegalRequest, idle);
  const e = state.errors ?? {};

  if (state.status === "sent")
    return <Sent form="legal_help" title="Thank you." line="Your request has reached our team. We will contact you on the number you gave." />;

  return (
    <form action={action} noValidate className="grid gap-5">
      <BotGuard />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" hint="(first name is fine)" error={e.name}>
          <input name="name" autoComplete="given-name" placeholder="e.g. Priya" className={input} aria-invalid={!!e.name} />
        </Field>
        <Field label="Phone / WhatsApp" error={e.phone}>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" className={input} aria-invalid={!!e.phone} />
        </Field>
      </div>
      <Field label="District" error={e.district}>
        <input name="district" placeholder="e.g. Rohtak" className={input} aria-invalid={!!e.district} />
      </Field>
      <Choices legend="What do you need help with?" name="issue" options={forms.legalIssues} defaultValue={forms.legalIssues[0]} error={e.issue} />
      <Field label="Tell us a little" hint="(optional)">
        <textarea name="details" rows={3} placeholder="Only what you are comfortable sharing." className={`${input} resize-none`} />
      </Field>
      <Choices legend="Best time to call" name="time" options={forms.callTimes} defaultValue="Afternoon" />
      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
          <input type="checkbox" name="consent" defaultChecked className="mt-1 h-4 w-4 shrink-0 accent-primary" />
          I agree that Seerat Parashakti Foundation may contact me about this request.
        </label>
        {e.consent && <p className="mt-1.5 text-xs font-medium text-primary">{e.consent}</p>}
      </div>
      <Submit pending={pending} message={state.message}>Request a call back</Submit>
    </form>
  );
}

function InvolvedForm({ kind, setKind }: { kind: InvolvedKind; setKind: (k: InvolvedKind) => void }) {
  const [state, action, pending] = useActionState(sendInvolved, idle);
  const e = state.errors ?? {};

  if (state.status === "sent")
    return <Sent form="get_involved" title="Thank you for reaching out." line="Your message has reached our team. We will get in touch with you soon." />;

  return (
    <form action={action} noValidate className="grid gap-5">
      <BotGuard />
      <fieldset>
        <legend className="mb-2 text-[0.8rem] font-semibold text-ink-soft">I want to</legend>
        <div className="flex flex-wrap gap-2">
          {forms.involvedKinds.map((k) => (
            <Chip key={k.value} type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)}>
              {k.label}
            </Chip>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={e.name}>
          <input name="name" autoComplete="name" placeholder="Your name" className={input} aria-invalid={!!e.name} />
        </Field>
        <Field label="Phone" error={e.phone}>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" className={input} aria-invalid={!!e.phone} />
        </Field>
        <Field label="Email" hint="(optional)" error={e.email}>
          <input name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={input} aria-invalid={!!e.email} />
        </Field>
        <Field label="City">
          <input name="city" autoComplete="address-level2" placeholder="e.g. Gurugram" className={input} />
        </Field>
      </div>

      {kind === "volunteer" && (
        <fieldset>
          <legend className="mb-2 text-[0.8rem] font-semibold text-ink-soft">How would you like to help?</legend>
          <div className="flex flex-wrap gap-2">
            {forms.volunteerRoles.map((r, i) => (
              <Chip key={r} type="checkbox" name="roles" value={r} defaultChecked={i === 0}>
                {r}
              </Chip>
            ))}
          </div>
        </fieldset>
      )}
      {kind === "donate" && <Choices legend="What would you like to give?" name="give" options={forms.donateTypes} defaultValue={forms.donateTypes[0]} />}
      {kind === "school" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="School / college name" error={e.institution}>
            <input name="institution" placeholder="Institution" className={input} aria-invalid={!!e.institution} />
          </Field>
          <Field label="About how many students?">
            <input name="students" inputMode="numeric" placeholder="e.g. 200" className={input} />
          </Field>
        </div>
      )}

      <Field label="Message" hint="(optional)">
        <textarea name="message" rows={3} placeholder="Anything we should know" className={`${input} resize-none`} />
      </Field>
      <Submit pending={pending} message={state.message}>Send</Submit>
    </form>
  );
}

function CsrForm({ initialWay }: { initialWay?: PartnerWay }) {
  const [state, action, pending] = useActionState(sendCsr, idle);
  const [who, setWho] = useState<string>(initialWay === "csr" ? "Company" : initialWay ? "Individual" : "Company");
  const e = state.errors ?? {};
  const individual = who === "Individual";

  if (state.status === "sent")
    return <Sent form="partner" title="Thank you for your interest." line="Your message has reached our team. We will get in touch to talk about working together." />;

  return (
    <form action={action} noValidate className="grid gap-5">
      <BotGuard />
      <fieldset>
        <legend className="mb-2 text-[0.8rem] font-semibold text-ink-soft">I am</legend>
        <div className="flex flex-wrap gap-2">
          {forms.partnerTypes.map((t) => (
            <Chip key={t} type="radio" name="who" value={t} checked={who === t} onChange={() => setWho(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-[0.8rem] font-semibold text-ink-soft">
          How would you like to join? <span className="font-medium text-muted">(choose any)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {forms.partnerWays.map((w) => (
            <Chip key={w.value} type="checkbox" name="ways" value={w.value} defaultChecked={w.value === initialWay}>
              {w.label}
            </Chip>
          ))}
        </div>
        {e.ways && <p className="mt-1.5 text-xs font-medium text-primary">{e.ways}</p>}
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        {!individual && (
          <Field label={who === "Company" ? "Company" : "Organisation / institution"} error={e.company}>
            <input name="company" autoComplete="organization" placeholder="Name" className={input} aria-invalid={!!e.company} />
          </Field>
        )}
        <Field label={individual ? "Your name" : "Contact person"} error={e.name}>
          <input name="name" autoComplete="name" placeholder="Full name" className={input} aria-invalid={!!e.name} />
        </Field>
        {!individual && (
          <Field label="Designation" hint="(optional)">
            <input name="designation" autoComplete="organization-title" placeholder="e.g. CSR Manager" className={input} />
          </Field>
        )}
        <Field label="Email" error={e.email}>
          <input name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" className={input} aria-invalid={!!e.email} />
        </Field>
        <Field label="Phone" hint="(optional)" error={e.phone}>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" className={input} aria-invalid={!!e.phone} />
        </Field>
      </div>
      <fieldset>
        <legend className="mb-2 text-[0.8rem] font-semibold text-ink-soft">Areas of interest <span className="font-medium text-muted">(choose any)</span></legend>
        <div className="flex flex-wrap gap-2">
          {forms.csrAreas.map((a) => (
            <Chip key={a} type="checkbox" name="areas" value={a}>
              {a}
            </Chip>
          ))}
        </div>
      </fieldset>
      <Field label="Message" hint="(optional)">
        <textarea name="message" rows={3} placeholder="Tell us how you would like to work with us" className={`${input} resize-none`} />
      </Field>
      <Submit pending={pending} message={state.message}>Send message</Submit>
    </form>
  );
}

/* ---------- pieces ---------- */

/** A field real people never see, and the time the form was opened. */
function BotGuard() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.value = String(Date.now());
  }, []);
  return (
    <>
      <input ref={ref} type="hidden" name="started" />
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-[0.8rem] font-semibold text-ink-soft">
        {label} {hint && <span className="font-medium text-muted">{hint}</span>}
      </span>
      {children}
      {error && <span className="text-xs font-medium text-primary">{error}</span>}
    </label>
  );
}

function Chip({
  children,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { type: "radio" | "checkbox"; children: ReactNode }) {
  return (
    <label className="cursor-pointer">
      <input {...props} className="peer sr-only" />
      <span className="inline-block rounded-full bg-white px-4 py-2.5 text-sm font-medium text-ink-soft ring-1 ring-line transition-all duration-300 ring-inset peer-checked:bg-ink peer-checked:text-white peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary hover:text-primary hover:ring-primary peer-checked:hover:text-white">
        {children}
      </span>
    </label>
  );
}

function Choices({
  legend,
  name,
  options,
  defaultValue,
  error,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.8rem] font-semibold text-ink-soft">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <Chip key={o} type="radio" name={name} value={o} defaultChecked={o === defaultValue}>
            {o}
          </Chip>
        ))}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-primary">{error}</p>}
    </fieldset>
  );
}

function Submit({ pending, message, children }: { pending: boolean; message?: string; children: ReactNode }) {
  return (
    <div className="grid gap-3">
      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-2.5 justify-self-start rounded-full bg-primary px-6 py-4 text-[15px] font-semibold text-white shadow-[0_16px_34px_-16px_var(--primary)] transition-all duration-500 ease-out-expo hover:gap-3.5 hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Sending…" : children}
        <span aria-hidden>→</span>
      </button>
      <p aria-live="polite" className="text-sm font-medium text-primary empty:hidden">
        {message}
      </p>
    </div>
  );
}

// Counts a sent form in Google Analytics as "generate_lead", with the form's name.
// Only the form name goes to Google, never what the person typed.
function Sent({ form, title, line }: { form: string; title: string; line: string }) {
  useEffect(() => {
    if (typeof window !== "undefined" && "gtag" in window) sendGAEvent("event", "generate_lead", { form_name: form });
  }, [form]);

  return (
    <div role="status" className="rounded-3xl bg-blush/60 p-8 sm:p-10">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl text-white shadow-[0_18px_36px_-16px_var(--primary)]">
        ✓
      </span>
      <p className="mt-6 font-display text-3xl text-ink">{title}</p>
      <p className="mt-2 max-w-md leading-relaxed text-ink-soft">{line}</p>
    </div>
  );
}
