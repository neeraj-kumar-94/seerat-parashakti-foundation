import { Magnetic, MaskText, Reveal } from "@/components/ui/motion";
import { ArrowUpRight, Instagram, Mail, Spark } from "@/components/ui/icons";
import { contact, waysToHelp } from "@/data/site";

export default function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative isolate grid gap-12 overflow-hidden rounded-[2rem] bg-white/60 p-8 ring-1 ring-line sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
          {/* same blush/peach wash as the Impact card, mirrored */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_100%_0%,var(--blush)_0%,transparent_70%),radial-gradient(45%_60%_at_0%_100%,#fff1e6_0%,transparent_70%)]"
          />

          <div className="flex flex-col">
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                <Spark className="h-4 w-4" /> Get involved
              </p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
              <MaskText
                segments={[
                  { text: "Join the" },
                  { text: "movement.", className: "italic text-primary" },
                ]}
              />
            </h2>
            <Reveal>
              <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
                Whether you want to volunteer, donate, or simply spread the word
                — every action counts. Together, we can build a world where every
                woman and child has access to justice, safety, and opportunity.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-10">
              <Magnetic>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  <Instagram className="h-4 w-4" /> Connect on Instagram
                </a>
              </Magnetic>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-ink ring-1 ring-ink/15 transition-colors hover:ring-primary hover:text-primary"
              >
                <Mail className="h-4 w-4" /> Email us
              </a>
            </div>
          </div>

          <ol className="border-t border-line self-center">
            {waysToHelp.map((w, i) => {
              const external = i === 2;
              return (
                <Reveal as="li" key={w.title} delay={i * 0.08} y={18}>
                  <a
                    href={
                      external
                        ? contact.instagram
                        : `mailto:${contact.email}?subject=${encodeURIComponent(w.title)}`
                    }
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-line py-6"
                  >
                    <span className="font-display text-sm text-muted italic">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-2xl text-ink transition-colors duration-300 group-hover:text-primary">
                        {w.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                        {w.desc}
                      </span>
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary ring-1 ring-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-primary group-hover:text-white group-hover:ring-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
