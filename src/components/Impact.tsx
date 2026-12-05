import { CountGroup, Counter, MaskText, Reveal } from "@/components/ui/motion";
import { Spark } from "@/components/ui/icons";
import { impactStats } from "@/data/site";

export default function Impact() {
  const [hero, ...rest] = impactStats;

  return (
    <section id="impact" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Light card with the same blush/peach wash as the hero */}
        {/* Counters start together once half the card is on screen */}
        <CountGroup
          amount={0.5}
          className="relative isolate overflow-hidden rounded-[2rem] bg-white/60 p-8 ring-1 ring-line sm:p-12 lg:p-14"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_0%_0%,var(--blush)_0%,transparent_70%),radial-gradient(45%_60%_at_100%_100%,#fff1e6_0%,transparent_70%)]"
          />

          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
              <Spark className="h-4 w-4" /> Our impact · 2025 — today
            </p>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            {/* One big number */}
            <div>
              <p className="font-display text-[clamp(5.5rem,16vw,11rem)] leading-[0.85] font-light tracking-[-0.05em]">
                <span className="bg-gradient-to-br from-primary via-primary-light to-accent bg-clip-text text-transparent">
                  <Counter value={hero.value} suffix={hero.suffix} />
                </span>
              </p>
              <p className="mt-4 font-display text-2xl text-ink sm:text-3xl">
                {hero.label}
              </p>
              <p className="mt-1 text-ink-soft">{hero.desc}</p>
            </div>

            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-light tracking-tight text-ink lg:text-right">
              <MaskText
                segments={[
                  { text: "In just over a year, a" },
                  { text: "movement", className: "italic text-primary" },
                  { text: "for justice and equality." },
                ]}
              />
            </h2>
          </div>

          {/* three across at every size; phones show number + label only */}
          <dl className="mt-10 grid grid-cols-3 border-t border-line sm:mt-14">
            {rest.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.1}
                className="flex flex-col py-6 pl-3 first:pl-0 sm:px-8 sm:py-8 sm:first:pl-0 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-line"
              >
                <dt className="order-2 mt-2 text-xs leading-snug font-semibold text-ink-soft sm:order-none sm:mt-0 sm:text-sm">
                  {s.label}
                </dt>
                <dd className="order-1 font-display text-[2.4rem] leading-none font-light tracking-tight text-ink sm:order-none sm:mt-4 sm:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-3 hidden text-sm text-muted sm:block">{s.desc}</dd>
              </Reveal>
            ))}
          </dl>
        </CountGroup>
      </div>
    </section>
  );
}
