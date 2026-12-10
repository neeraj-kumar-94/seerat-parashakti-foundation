import Image from "next/image";
import ContactForms from "@/components/ContactForms";
import { Reveal } from "@/components/ui/motion";
import { Phone, Spark } from "@/components/ui/icons";
import { contact, photos } from "@/data/site";

const steps = [
  "Fill a short form — two minutes",
  "Our team calls you back",
  "Free legal aid from our advocates",
];

export default function ContactCard() {
  return (
        <Reveal y={30}>
          <div className="grid overflow-hidden rounded-[2rem] bg-paper shadow-[0_40px_80px_-50px_rgba(29,20,32,0.45)] ring-1 ring-line lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="relative isolate flex min-h-[22rem] flex-col justify-end p-7 text-white sm:p-10 lg:p-12">
              <Image
                src={photos.campusGroup.src}
                alt={photos.campusGroup.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="-z-20 object-cover"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night/95 via-night/45 to-night/10" />

              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary-light uppercase">
                <Spark className="h-4 w-4" /> Contact
              </p>
              <p className="mt-5 font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.02] font-light tracking-[-0.03em]">
                We are here <em className="text-primary-light">to listen.</em>
              </p>
              <ol className="mt-7 grid gap-3">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 text-[0.95rem] text-white/85">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-semibold">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <div className="mt-8 border-t border-white/20 pt-6 text-sm text-white/70">
                Prefer to talk now?
                <a
                  href={`tel:${contact.phones[0].tel}`}
                  className="mt-1.5 flex items-center gap-2.5 font-display text-2xl text-white transition-colors hover:text-primary-light"
                >
                  <Phone className="h-5 w-5" /> {contact.phones[0].label}
                </a>
              </div>
            </aside>

            <div className="p-6 sm:p-10 lg:p-12">
              <ContactForms />
            </div>
          </div>
        </Reveal>
  );
}
