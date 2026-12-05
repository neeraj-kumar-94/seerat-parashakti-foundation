import Image from "next/image";
import { MaskText, Reveal } from "@/components/ui/motion";
import { founderQuote as q } from "@/data/site";

/** A founder's words, set large between the team and the gallery. */
export default function FounderQuote() {
  return (
    <section aria-label={`A word from ${q.author}`} className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_50%_50%,var(--blush)_0%,transparent_70%)]"
      />
      {/* oversized quote mark sitting behind the text */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[16rem] leading-none text-primary/10 select-none sm:text-[22rem]"
      >
        &ldquo;
      </span>

      <figure className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <blockquote className="font-display text-[clamp(1.9rem,4.4vw,3.9rem)] leading-[1.15] font-light tracking-[-0.02em] text-ink">
          <MaskText segments={q.parts} stagger={0.045} />
        </blockquote>

        <Reveal delay={0.5}>
          <figcaption className="mt-12 inline-flex items-center gap-4 rounded-full bg-white/70 py-2 pr-6 pl-2 text-left shadow-[0_18px_40px_-24px_rgba(29,20,32,0.35)] ring-1 ring-line backdrop-blur">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/30">
              <Image src={q.photo} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span>
              <span className="block font-display text-lg text-ink">{q.author}</span>
              <span className="block text-sm font-medium text-primary">{q.role}</span>
            </span>
          </figcaption>
        </Reveal>
      </figure>
    </section>
  );
}
