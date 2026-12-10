import Image from "next/image";
import { Reveal } from "@/components/ui/motion";
import { ArrowUpRight, Instagram, LinkedIn, Mail, Phone, Pin, Spark } from "@/components/ui/icons";
import { contact, navLinks, sectionHref } from "@/data/site";
import Wordmark from "@/components/Wordmark";

export default function Footer({ onHome = true }: { onHome?: boolean }) {
  return (
    <footer className="overflow-hidden pt-16 sm:pt-20 lg:pt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* "Have a question?" with the email as one big link */}
        <div className="grid items-end gap-10 border-b border-line pb-12 sm:pb-14 lg:grid-cols-[1fr_auto] lg:pb-8">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                <Spark className="h-4 w-4" /> Get in touch
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,3.5rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
                Have a question? <em className="text-primary">Write to us.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <a
                href={`mailto:${contact.email}`}
                className="group mt-7 inline-flex lg:mt-5 max-w-full items-center gap-3 border-b border-line pb-2 font-display text-[clamp(1rem,4.4vw,1.6rem)] text-ink transition-all duration-500 ease-out-expo hover:gap-5 hover:border-primary hover:text-primary"
              >
                <span className="min-w-0">{contact.email}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 ease-out-expo group-hover:rotate-45 sm:h-6 sm:w-6" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-primary text-center text-sm leading-tight font-semibold text-white shadow-[0_24px_50px_-20px_var(--primary)] transition-transform duration-500 ease-out-expo hover:scale-105 hover:-rotate-6 sm:h-36 sm:w-36 lg:h-28 lg:w-28"
            >
              <Instagram className="mb-1.5 h-6 w-6" />
              Follow us
              <br />
              on Instagram
            </a>
          </Reveal>
        </div>

        <div className="grid gap-12 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.1fr_0.7fr_1.3fr_1fr] lg:gap-10 lg:py-8">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/logo.jpg" alt="" width={48} height={48} className="rounded-full" />
              <p className="font-display text-xl font-semibold text-ink">
                Seerat Parashakti Foundation
              </p>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
              For Rights, For Justice, For Change. Empowering women and children
              through free legal aid, awareness campaigns, and community action.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold tracking-[0.25em] text-muted uppercase">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={sectionHref(l.href, onHome)} className="text-ink-soft transition-colors hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.25em] text-muted uppercase">
              Connect
            </h3>
            <ul className="mt-5 space-y-3 text-ink-soft">
              <li>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-primary">
                  <Instagram className="h-4 w-4 shrink-0" /> {contact.instagramHandle}
                </a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-primary">
                  <LinkedIn className="h-4 w-4 shrink-0" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm [overflow-wrap:anywhere] transition-colors hover:text-primary">
                  <Mail className="h-4 w-4 shrink-0" /> {contact.email}
                </a>
              </li>
              {contact.phones.map((ph) => (
                <li key={ph.tel}>
                  <a href={`tel:${ph.tel}`} className="flex items-center gap-3 tabular-nums transition-colors hover:text-primary">
                    <Phone className="h-4 w-4 shrink-0" /> {ph.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.25em] text-muted uppercase">
              Visit us
            </h3>
            <ul className="mt-5 space-y-4 text-ink-soft">
              {contact.offices.map((o) => (
                <li key={o.city} className="flex gap-3">
                  <Pin className="mt-1 h-4 w-4 shrink-0" />
                  <address className="text-sm leading-relaxed not-italic">
                    <span className="block text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                      {o.label}
                    </span>
                    {o.street}, {o.city} {o.postalCode}, Haryana
                  </address>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* giant wordmark that writes itself as the page ends */}
      <Wordmark />

      {/* copyright · who made the site · back to top */}
      <div className="bg-paper-deep pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto grid max-w-7xl gap-3 px-5 pt-5 text-center text-sm text-muted sm:px-8 md:grid-cols-[1fr_auto_1fr] md:items-center md:text-left">
          <p>&copy; 2025&ndash;2026 Seerat Parashakti Foundation</p>
          <p>
            Designed &amp; developed by{" "}
            <a
              href="https://www.softles.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 font-semibold text-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              Softles
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </p>
          <a href="#top" className="transition-colors hover:text-primary md:justify-self-end">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
