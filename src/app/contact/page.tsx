import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";
import ContactCard from "@/components/ContactCard";
import { Reveal } from "@/components/ui/motion";
import { ArrowUpRight, Instagram, LinkedIn, Mail, Phone, Pin, Spark } from "@/components/ui/icons";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact — Seerat Parashakti Foundation",
  description:
    "Ask for free legal help, volunteer, donate or invite us to your school. Call, write or visit our offices in Rohtak and Gurugram, Haryana.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="top" className="bg-paper-deep pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <div>
              <Reveal>
                <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                  <Spark className="h-4 w-4" /> Contact
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
                  Ask for help, <em className="text-primary">or lend a hand.</em>
                </h1>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-md leading-relaxed text-ink-soft">
                Free legal aid for women and children, or a place in the work for
                volunteers, donors and schools. Choose a form below, or reach us
                directly.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 sm:mt-12">
            <ContactCard />
          </div>

          {/* direct ways to reach the team */}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card icon={<Phone className="h-5 w-5" />} title="Call us">
              {contact.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="block tabular-nums transition-colors hover:text-primary">
                  {p.label}
                </a>
              ))}
            </Card>
            <Card icon={<Mail className="h-5 w-5" />} title="Write to us">
              <a href={`mailto:${contact.email}`} className="block transition-colors hover:text-primary">
                {/* wrap before the @ rather than mid-word */}
                {contact.email.split("@")[0]}
                <wbr />@{contact.email.split("@")[1]}
              </a>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Instagram className="h-4 w-4" /> {contact.instagramHandle}
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-2 transition-colors hover:text-primary"
              >
                <LinkedIn className="h-4 w-4" /> LinkedIn
              </a>
            </Card>
            {contact.offices.map((o) => (
              <Card key={o.city} icon={<Pin className="h-5 w-5" />} title={o.label}>
                <address className="not-italic">
                  {o.street},<br />
                  {o.city} {o.postalCode}, Haryana
                </address>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  <OutLink href={o.directions}>Get directions</OutLink>
                  {o.label === "Head office" && <OutLink href={contact.googleProfile}>View on Google</OutLink>}
                </div>
              </Card>
            ))}
          </ul>
        </div>
      </main>
      <Footer onHome={false} />
      <MobileDock />
    </>
  );
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1 font-semibold text-primary transition-colors hover:text-primary-dark"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function Card({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="rounded-3xl bg-paper p-6 ring-1 ring-line">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush text-primary">{icon}</span>
      <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-muted uppercase">{title}</p>
      <div className="mt-2 text-sm leading-relaxed text-ink-soft">{children}</div>
    </li>
  );
}
