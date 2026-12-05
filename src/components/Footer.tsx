import Image from "next/image";
import { Instagram, Mail, Pin } from "@/components/ui/icons";
import { contact, navLinks } from "@/data/site";
import Wordmark from "@/components/Wordmark";

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-20 pb-8 sm:pt-28 lg:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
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
                  <a href={l.href} className="text-ink-soft transition-colors hover:text-primary">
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
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm [overflow-wrap:anywhere] transition-colors hover:text-primary">
                  <Mail className="h-4 w-4 shrink-0" /> {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Pin className="h-4 w-4 shrink-0" /> {contact.location}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <Wordmark />

      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-line px-5 pt-6 text-sm text-muted sm:flex-row sm:px-8">
        <p>&copy; 2025&ndash;2026 Seerat Parashakti Foundation. All rights reserved.</p>
        <a href="#top" className="transition-colors hover:text-primary">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
