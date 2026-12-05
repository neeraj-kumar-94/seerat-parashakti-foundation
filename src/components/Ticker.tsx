import { Spark } from "@/components/ui/icons";
import { marqueeWords } from "@/data/site";

/** Endless campaign ticker. Content is duplicated so the loop is seamless. */
export default function Ticker() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {marqueeWords.map((word) => (
        <li key={word} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-3xl font-light italic sm:text-4xl">
            {word}
          </span>
          <Spark className="h-5 w-5 text-gold" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative -rotate-2 py-6">
      <div className="group flex overflow-hidden bg-primary py-5 text-white shadow-[0_20px_50px_-20px_var(--primary)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] [--marquee-duration:45s]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
