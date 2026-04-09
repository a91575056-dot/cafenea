"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function CTASection() {
  return (
    <section id="reserve" className="section-shell section-gap">
      <Reveal>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 160, damping: 15 }}
          className="relative overflow-hidden rounded-3xl border border-[color:var(--accent)]/35 bg-gradient-to-br from-[color:var(--accent)]/20 via-[color:var(--surface)] to-[color:var(--secondary)]/35 p-8 shadow-[var(--deep-shadow)] sm:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[color:var(--accent)]/30 blur-[90px]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--accent)]">
                Reserve Your Spot
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-[color:var(--text-strong)] sm:text-4xl">
                Ready for your next crafted moment?
              </h2>
              <p className="mt-4 max-w-2xl text-sm text-[color:var(--text-soft)] sm:text-base">
                Book a table for focused work sessions, creative meetings, or evening catch-ups.
              </p>
            </div>

            <a
              href="#visit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[color:var(--primary)] px-6 py-3 text-sm font-medium text-[color:var(--secondary)] shadow-[var(--soft-shadow)] transition hover:-translate-y-0.5 hover:bg-[#111] sm:w-auto"
            >
              Reserve a Table
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
