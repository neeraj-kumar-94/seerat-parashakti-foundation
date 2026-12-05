"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, ScrollHighlight } from "@/components/ui/motion";
import { Spark } from "@/components/ui/icons";
import { photos, pillars } from "@/data/site";

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            <Spark className="h-4 w-4" /> About us
          </p>
        </Reveal>

        <ScrollHighlight
          className="mt-8 max-w-5xl font-display text-[clamp(1.85rem,4vw,3.4rem)] leading-[1.15] font-light tracking-tight text-ink"
          text="Seerat Parashakti Foundation is a non-governmental organisation founded in 2025, committed to creating a just and equitable society — where every woman and child has access to their fundamental rights, legal protection, and opportunities for growth."
        />

        <div className="mt-20 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div
            ref={imgRef}
            className="relative aspect-[16/11] overflow-hidden rounded-[2rem] bg-paper-deep lg:aspect-auto"
          >
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src={photos.classroom.src}
                alt={photos.classroom.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className={`object-cover ${photos.classroom.focus}`}
              />
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent p-6 pt-20 text-white">
              <p className="font-display text-xl italic">
                Classroom sessions
              </p>
              <p className="mt-1 text-sm text-white/70">
                Educating students about their rights · {"Haryana"}
              </p>
            </div>
          </div>

          <div>
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                Our team of dedicated advocates and social workers provides free
                legal aid, conducts awareness drives in schools and
                communities, and runs campaigns that challenge social norms and
                promote safety, education, and empowerment.
              </p>
            </Reveal>

            <ol className="mt-12 border-t border-line">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} y={18}>
                  <div className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-6 sm:grid-cols-[4rem_1fr_1.3fr]">
                    <span className="font-display text-sm text-muted italic">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-2xl font-normal text-ink transition-colors duration-300 group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="col-start-2 text-ink-soft sm:col-start-3">
                      {p.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
