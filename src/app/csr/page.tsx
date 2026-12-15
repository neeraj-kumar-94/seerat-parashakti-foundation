import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";
import { Reveal } from "@/components/ui/motion";
import { LinkedIn, Mail, Phone, Spark } from "@/components/ui/icons";
import { contact, csr, photos, type CsrIcon, type PartnerWay } from "@/data/site";

export const metadata: Metadata = {
  title: "CSR & Partnerships — Seerat Parashakti Foundation",
  description:
    "Partner with Seerat Parashakti Foundation: work with us on an initiative, fund one, or build a CSR project in legal aid and awareness, education, women empowerment, community development, the environment and health awareness.",
  alternates: { canonical: "/csr" },
};

const PARTNER = "/contact?for=csr";

export default function CsrPage() {
  return (
    <>
      <Header />
      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pb-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                  <Spark className="h-4 w-4" /> CSR &amp; Partnerships
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] font-light tracking-[-0.03em] text-ink">
                  Building partnerships. <em className="text-primary">Creating impact.</em> Transforming lives.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 font-display text-xl text-ink-soft italic sm:text-2xl">
                  Together, we can make a difference.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-blush px-4 py-2 text-sm font-semibold text-primary-dark">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  {csr.lookingFor}
                </p>
                <Buttons className="mt-6" />
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft" aria-label="Registration">
                  {csr.registration.map((r) => (
                    <li key={r} className="flex items-center gap-2">
                      <Tick /> {r}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.1} y={30}>
              <div className="relative h-[clamp(20rem,52vw,30rem)]">
                <div className="absolute inset-0 right-[18%] bottom-[18%] overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(29,20,32,0.5)]">
                  <Image
                    src={photos.classroom.src}
                    alt={photos.classroom.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 80vw, 40vw"
                    className={`object-cover ${photos.classroom.focus}`}
                  />
                </div>
                <div className="absolute right-0 bottom-0 h-[46%] w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-paper shadow-[0_30px_60px_-30px_rgba(29,20,32,0.5)]">
                  <Image src={photos.campusGroup.src} alt={photos.campusGroup.alt} fill sizes="(max-width: 1024px) 40vw, 20vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- ways to partner ---------- */}
        <section id="ways" className="scroll-mt-24 pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>Ways to partner</Eyebrow>
              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
                <h2 className="font-display text-[clamp(2.2rem,4.5vw,3rem)] leading-[1.05] font-light tracking-[-0.03em] text-ink">
                  Be part of <em className="text-primary">the change.</em>
                </h2>
                <p className="leading-relaxed text-ink-soft lg:pb-2">{csr.waysLead}</p>
              </div>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {csr.ways.map((w, i) => (
                <Reveal as="li" key={w.way} delay={i * 0.06} className="h-full">
                  <a
                    href={`/contact?for=${w.way}`}
                    className={`group flex h-full flex-col rounded-[1.75rem] p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 sm:p-8 ${
                      w.way === "csr"
                        ? "bg-night text-white hover:shadow-[0_30px_50px_-30px_rgba(23,15,25,0.8)]"
                        : "bg-white text-ink ring-1 ring-line hover:shadow-[0_30px_50px_-30px_rgba(29,20,32,0.4)] hover:ring-primary/40"
                    }`}
                  >
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${w.way === "csr" ? "bg-primary text-white" : "bg-blush text-primary"}`}>
                      <WayIcon name={w.way} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-normal">{w.title}</h3>
                    <p className={`mt-3 flex-1 text-[0.95rem] leading-relaxed ${w.way === "csr" ? "text-white/70" : "text-ink-soft"}`}>{w.desc}</p>
                    <span className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-500 ease-out-expo group-hover:gap-3 ${w.way === "csr" ? "text-primary-light" : "text-primary"}`}>
                      {w.cta} <span aria-hidden>→</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- why partner ---------- */}
        <section className="bg-paper-deep py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Why partner</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,4vw,2.8rem)] leading-[1.05] font-light tracking-[-0.03em] text-ink">
                From shared commitment <em className="text-primary">to lasting change.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              {csr.intro.map((p) => (
                <p key={p} className="mb-4 leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              <blockquote className="mt-6 border-l-[3px] border-primary pl-5 font-display text-xl leading-snug text-ink sm:text-[1.35rem]">
                {csr.pullQuote}
              </blockquote>
              <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-7">
                <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">Registration</p>
                <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {csr.registrationDetails.map((r) => (
                    <div key={r.label}>
                      <dt className="text-sm text-muted">{r.label}</dt>
                      <dd className="mt-1 font-semibold tracking-wide break-all text-ink tabular-nums">{r.value}</dd>
                      <dd className="mt-0.5 text-xs text-muted">{r.note}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-ink-soft">{csr.csr1Note}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- areas of impact ---------- */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>Our areas of impact</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3rem)] leading-[1.05] font-light tracking-[-0.03em] text-ink">
                Six areas, <em className="text-primary">one vision.</em>
              </h2>
            </Reveal>
            <ol className="mt-10 border-t border-line">
              {csr.areas.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.05}>
                  <div className="group grid gap-3 border-b border-line py-6 transition-colors duration-500 hover:bg-white sm:grid-cols-[4rem_1fr] sm:gap-x-6 sm:py-7 lg:grid-cols-[4.5rem_1fr_1.3fr_9.5rem] lg:items-center lg:gap-8">
                    <span className="font-display text-xl text-primary italic sm:pl-2">0{i + 1}</span>
                    <h3 className="font-display text-2xl leading-tight font-normal text-ink">{a.title}</h3>
                    <p className="text-[0.95rem] leading-relaxed text-ink-soft sm:col-start-2 lg:col-start-auto">{a.desc}</p>
                    <div className="relative hidden h-24 overflow-hidden rounded-2xl lg:mr-2 lg:block">
                      {a.photo ? (
                        <Image
                          src={a.photo.src}
                          alt={a.photo.alt}
                          fill
                          sizes="152px"
                          className={`object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110 ${"focus" in a.photo ? a.photo.focus : ""}`}
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center bg-blush text-primary">
                          <AreaIcon name={a.icon} className="h-8 w-8" />
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- approach ---------- */}
        <section className="pb-16 sm:pb-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>Our approach to CSR partnerships</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,2.6rem)] leading-[1.05] font-light tracking-[-0.03em] text-ink">
                Collaboration, accountability, <em className="text-primary">and a shared vision.</em>
              </h2>
              <p className="mt-5 leading-relaxed text-ink-soft">{csr.approachLead}</p>
              <p className="mt-4 leading-relaxed text-ink-soft">Our approach focuses on:</p>
            </Reveal>
            <div className="self-center">
              <ul className="grid gap-3">
                {csr.approach.map((t, i) => (
                  <Reveal as="li" key={t} delay={i * 0.06}>
                    <div className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-line">
                      <Tick size="lg" />
                      <span className="text-ink">{t}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={0.3}>
                <p className="mt-6 leading-relaxed text-ink-soft">{csr.approachClose}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- partner band ---------- */}
        <section className="px-3 pb-16 sm:px-6 sm:pb-24">
          <Reveal y={30}>
            <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-white bg-[radial-gradient(55%_80%_at_100%_0%,var(--blush)_0%,transparent_70%),radial-gradient(40%_60%_at_0%_100%,#fff1e6_0%,transparent_70%)] px-6 py-12 shadow-[0_40px_80px_-50px_rgba(232,23,127,0.45)] ring-1 ring-line sm:px-12 sm:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-14 lg:px-16">
              <div>
                <Eyebrow>Partner with Seerat Parashakti Foundation</Eyebrow>
                <h2 className="mt-5 font-display text-[clamp(2.3rem,5vw,3.4rem)] leading-[1.02] font-light tracking-[-0.03em] text-ink">
                  Let’s create <em className="text-primary">impact together.</em>
                </h2>
                {csr.partner.map((p) => (
                  <p key={p} className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
                <Buttons className="mt-8" />
              </div>
              <div className="rounded-3xl bg-paper p-6 text-sm leading-relaxed text-ink ring-1 ring-line">
                <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">
                  For CSR collaborations, project proposals and institutional partnerships
                </p>
                <a href={`mailto:${contact.email}`} className="mt-4 flex items-center gap-3 transition-colors hover:text-primary">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {contact.email.split("@")[0]}
                    <wbr />@{contact.email.split("@")[1]}
                  </span>
                </a>
                {csr.contacts.map((c) => (
                  <div key={c.tel} className="mt-4 border-t border-line pt-4">
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-muted">{c.role}</p>
                    <a href={`tel:${c.tel}`} className="mt-1.5 flex items-center gap-3 tabular-nums transition-colors hover:text-primary">
                      <Phone className="h-4 w-4 shrink-0 text-primary" /> {c.label}
                    </a>
                  </div>
                ))}
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-3 border-t border-line pt-4 transition-colors hover:text-primary">
                  <LinkedIn className="h-4 w-4 shrink-0 text-primary" /> Follow us on LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer onHome={false} />
      <MobileDock />
    </>
  );
}

function Tick({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-blush text-primary ${size === "lg" ? "h-7 w-7" : "h-5 w-5"}`}>
      <svg viewBox="0 0 24 24" className={size === "lg" ? "h-3.5 w-3.5" : "h-3 w-3"} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12.5l4.5 4.5L19 7" />
      </svg>
    </span>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
      <Spark className="h-4 w-4" /> {children}
    </p>
  );
}

function Buttons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={PARTNER}
        className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-6 py-4 font-semibold text-white shadow-[0_16px_34px_-16px_var(--primary)] transition-all duration-500 ease-out-expo hover:gap-3.5 hover:bg-primary-dark"
      >
        Partner With Us <span aria-hidden>→</span>
      </a>
      <a
        href={PARTNER}
        className="inline-flex items-center rounded-full bg-white px-6 py-4 font-semibold text-ink ring-1 ring-line transition-colors duration-300 hover:text-primary hover:ring-primary"
      >
        Request a CSR Proposal
      </a>
    </div>
  );
}

const iconPaths: Record<CsrIcon, string> = {
  legal: "M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 006 0zM19 7l-3 6a3 3 0 006 0z",
  education: "M3 9l9-5 9 5-9 5zM7 11v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5",
  women: "M12 14a5 5 0 100-10 5 5 0 000 10zM12 14v7M9 18h6",
  community:
    "M8 12a3 3 0 100-6 3 3 0 000 6zM16.5 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM3 19c.6-3 2.6-5 5-5s4.4 2 5 5M13.5 15.2c.9-.8 1.9-1.2 3-1.2 2 0 3.6 1.7 4.2 4.5",
  environment: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19c3-4 6-7 9-9",
  health: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10zM10 12h4M12 10v4",
};

const wayPaths: Record<PartnerWay, string> = {
  partner: "M3 13l4-1 5 3h4a2 2 0 010 4H9M3 19h6l7-1 5-4a1.6 1.6 0 00-2-2.4l-3 2M12 8.5a3 3 0 100-6 3 3 0 000 6z",
  fund: "M12 21a9 9 0 100-18 9 9 0 000 18zM9 8h6M9 11h6M12 11c2 0 3 1 3 2.5S13.5 16 12 16H9l4 3",
  csr: "M4 21V7l8-4 8 4v14M9 21v-5h6v5M8 10h.01M12 10h.01M16 10h.01M8 13h.01M16 13h.01M2 21h20",
};

function WayIcon({ name, className }: { name: PartnerWay; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={wayPaths[name]} />
    </svg>
  );
}

function AreaIcon({ name, className }: { name: CsrIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={iconPaths[name]} />
    </svg>
  );
}
