import Image from "next/image";
import { MaskText, Reveal } from "@/components/ui/motion";
import { ArrowUpRight, Instagram, Spark } from "@/components/ui/icons";
import { contact, waysToHelp } from "@/data/site";

export default function CTA() {
  return (
    <section id="get-involved" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <div>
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
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-lg leading-relaxed text-ink-soft lg:ml-auto">
              Whether you want to volunteer, donate, or simply spread the word
              — every action counts. Together, we can build a world where every
              woman and child has access to justice, safety, and opportunity.
            </p>
          </Reveal>
        </div>

        {/* one photo card per way to help; Donate is magenta so it leads */}
        <ul className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 lg:gap-5">
          {waysToHelp.map((w, i) => {
            const instagram = i === 2;
            const lead = i === 1;
            return (
              <Reveal as="li" key={w.title} delay={i * 0.1} y={30}>
                <a
                  href={instagram ? contact.instagram : `/contact?for=${lead ? "donate" : "volunteer"}`}
                  {...(instagram
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group relative isolate flex h-[24rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-night p-6 text-white sm:p-7 lg:h-[28rem]"
                >
                  <Image
                    src={w.photo.src}
                    alt={w.photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`-z-20 object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105 ${
                      "focus" in w.photo ? w.photo.focus : ""
                    }`}
                  />
                  <div
                    aria-hidden
                    className={`absolute inset-0 -z-10 ${
                      lead
                        ? "bg-gradient-to-t from-primary-dark/95 via-primary/55 to-primary/10"
                        : "bg-gradient-to-t from-night/95 via-night/55 to-night/5"
                    }`}
                  />

                  <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.12em] text-ink uppercase backdrop-blur sm:top-6 sm:left-6">
                    {w.tag}
                  </span>

                  <h3 className="font-display text-3xl font-normal">{w.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/80">
                    {w.desc}
                  </p>
                  <span
                    className={`mt-5 inline-flex items-center gap-2 self-start rounded-full px-5 py-3 text-sm font-semibold transition-all duration-500 ease-out-expo group-hover:gap-3 ${
                      lead
                        ? "bg-white text-primary"
                        : "bg-primary text-white shadow-[0_14px_30px_-14px_var(--primary)] group-hover:bg-primary-dark"
                    }`}
                  >
                    {instagram && <Instagram className="h-4 w-4" />}
                    {w.action}
                    {!instagram && <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-ink-soft">
            Need legal help for yourself or someone you know?{" "}
            <a
              href="/contact"
              className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
            >
              Talk to us →
            </a>
          </p>
        </Reveal>

      </div>
    </section>
  );
}
