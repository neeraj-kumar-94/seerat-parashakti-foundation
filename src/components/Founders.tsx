import Image from "next/image";
import { MaskText, Reveal } from "@/components/ui/motion";
import { Instagram, Spark } from "@/components/ui/icons";
import { founders } from "@/data/site";

export default function Founders() {
  return (
    <section id="founders" className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                <Spark className="h-4 w-4" /> Our team
              </p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
              <MaskText
                segments={[
                  { text: "Meet the" },
                  { text: "founders.", className: "italic text-primary" },
                ]}
              />
            </h2>
          </div>
          <Reveal className="max-w-md text-lg text-ink-soft lg:justify-self-end">
            Three women united by a shared vision of justice, equality, and
            empowerment for all.
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-8 md:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal as="li" key={f.name} delay={i * 0.12} className={i === 1 ? "md:mt-16" : ""}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper-deep">
                  <Image
                    src={f.photo}
                    alt={`Portrait of ${f.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top grayscale-[35%] transition-all duration-[1.2s] ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
                  />
                  {/* bio slides up on hover (always visible on touch below) */}
                  <div className="absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-primary-dark/95 via-primary/70 to-transparent p-6 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 md:flex">
                    <p className="translate-y-6 text-sm leading-relaxed transition-transform duration-700 ease-out-expo group-hover:translate-y-0">
                      {f.bio}
                    </p>
                  </div>
                  <a
                    href={f.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} on Instagram`}
                    className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink backdrop-blur transition-colors hover:bg-primary hover:text-white"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-2xl text-ink">{f.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{f.role}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {f.credentials.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 leading-relaxed text-ink-soft md:hidden">{f.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
