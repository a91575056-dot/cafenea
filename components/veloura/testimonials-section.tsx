"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site-data";

const AUTO_ROTATE_MS = 5800;

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % testimonials.length);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(interval);
  }, []);

  const showNext = () => {
    setDirection(1);
    setIndex((current) => (current + 1) % testimonials.length);
  };

  const showPrevious = () => {
    setDirection(-1);
    setIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const active = testimonials[index];

  return (
    <section id="testimonials" className="section-shell section-gap">
      <Reveal>
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Berlin creatives and remote teams."
          description="A few notes from people who treat Veloura as their second workspace and favorite daily ritual."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-8">
          <Quote className="absolute right-6 top-6 h-7 w-7 text-[color:var(--accent)]/75" aria-hidden />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={active.name}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 44 : -44 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -44 : 44 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) showNext();
                if (info.offset.x > 70) showPrevious();
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={active.avatar}
                  alt={active.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full border border-[color:var(--border)] object-cover"
                />
                <div>
                  <p className="text-base font-semibold text-[color:var(--text-strong)]">{active.name}</p>
                  <p className="text-sm text-[color:var(--text-soft)]">{active.role}</p>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[color:var(--text-strong)] sm:text-xl">
                {active.review}
              </p>
            </motion.article>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {testimonials.map((review, itemIndex) => (
                <button
                  key={review.name}
                  type="button"
                  onClick={() => {
                    setDirection(itemIndex > index ? 1 : -1);
                    setIndex(itemIndex);
                  }}
                  className={`h-2 rounded-full transition ${
                    itemIndex === index
                      ? "w-8 bg-[color:var(--accent)]"
                      : "w-2 bg-[color:var(--border)] hover:bg-[color:var(--text-soft)]"
                  }`}
                  aria-label={`Show review ${itemIndex + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={showPrevious}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/70"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/70"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
