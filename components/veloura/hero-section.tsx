"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 130]);
  const fade = useTransform(scrollY, [0, 450], [1, 0.2]);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-32">
      <motion.div style={{ y: parallaxY, opacity: fade }} className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=2000&q=80"
          alt="Coffee being poured with latte art at Veloura Coffee House"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1a1a1a]/70 via-[#1a1a1a]/45 to-[color:var(--bg)]" />
      <div className="absolute -left-36 top-24 -z-10 h-72 w-72 rounded-full bg-[color:var(--accent)]/35 blur-[110px]" />
      <div className="absolute -right-28 bottom-16 -z-10 h-72 w-72 rounded-full bg-[#f5e9dc]/25 blur-[110px]" />

      <div className="section-shell flex min-h-[78vh] flex-col justify-end pb-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl rounded-3xl border border-white/25 bg-black/30 p-7 shadow-[var(--deep-shadow)] backdrop-blur-xl sm:p-10"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[color:var(--secondary)]">
            Crafted Moments. Perfect Coffee.
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            Experience Coffee,
            <span className="ml-2 text-[color:var(--accent)]">Elevated</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[color:var(--secondary)]/95 sm:text-base">
            Veloura Coffee House is Berlin&apos;s modern artisan cafe for focused mornings,
            creative afternoons, and beautifully crafted espresso rituals.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#menu" className="btn-primary">
              View Menu
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#visit"
              className="btn-secondary border-white/40 text-white hover:border-[color:var(--accent)]/80"
            >
              Visit Us
              <MapPin className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
