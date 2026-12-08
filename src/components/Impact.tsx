import Image from "next/image";
import { CountGroup, CountRing, Counter, MaskText, Reveal } from "@/components/ui/motion";
import { Spark } from "@/components/ui/icons";
import { impactStats, photos } from "@/data/site";

export default function Impact() {
  const [hero, ...rest] = impactStats;

  return (
    <section id="impact" className="py-20 sm:py-28 lg:py-32">
      {/* Counters start together once half the section is on screen */}
      <CountGroup
        amount={0.4}
        className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20"
      >
        {/* words + numbers */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
              <Spark className="h-4 w-4" /> Our impact · 2025 — today
            </p>
          </Reveal>

          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.06] font-light tracking-tight text-ink">
            <MaskText
              segments={[
                { text: "In just over a year, a" },
                { text: "movement", className: "italic text-primary" },
                { text: "for justice and equality." },
              ]}
            />
          </h2>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
              Legal aid camps, school sessions and street campaigns — run by
              advocates and volunteers across Haryana.
            </p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-2">
            {rest.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className="flex flex-col border-t border-line py-5 pr-4 even:border-l even:pl-5 sm:py-6 sm:even:pl-7"
              >
                <dt className="order-2 mt-2 text-sm text-ink-soft">{s.label}</dt>
                <dd className="font-display text-[2.6rem] leading-none font-light tracking-tight text-ink sm:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
            <Reveal
              delay={0.24}
              className="flex flex-col border-t border-line py-5 pr-4 even:border-l even:pl-5 sm:py-6 sm:even:pl-7"
            >
              <dt className="order-2 mt-2 text-sm text-ink-soft">Founded · Haryana</dt>
                <dd className="font-display text-[2.6rem] leading-none font-light tracking-tight text-ink sm:text-6xl">
                2025
              </dd>
            </Reveal>
          </dl>
        </div>

        {/* tall photo with the headline number floating on it */}
        <Reveal y={30} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper-deep sm:aspect-[5/4] lg:aspect-auto lg:h-[clamp(30rem,70svh,38rem)]">
            <Image
              src={photos.communityEvening.src}
              alt={photos.communityEvening.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-night/70 px-4 py-2 text-xs text-white backdrop-blur-md sm:top-6 sm:right-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Still growing
            </span>
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-3xl bg-white px-5 py-4 shadow-[0_30px_60px_-25px_rgba(29,20,32,0.45)] sm:bottom-10 sm:px-6 sm:py-5 lg:-left-10">
            {/* fills up together with the 500+ counter */}
            <CountRing className="h-14 w-14 shrink-0 text-primary sm:h-16 sm:w-16">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </CountRing>
            <div>
              <p className="font-display text-4xl leading-none font-light tracking-tight sm:text-5xl">
                <span className="bg-gradient-to-br from-primary via-primary-light to-accent bg-clip-text text-transparent">
                  <Counter value={hero.value} suffix={hero.suffix} />
                </span>
              </p>
              <p className="mt-1 text-xs text-muted sm:text-sm">{hero.label}</p>
            </div>
          </div>
        </Reveal>
      </CountGroup>
    </section>
  );
}
