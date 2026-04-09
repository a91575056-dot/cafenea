"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 70]);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-24">
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=2000&q=80"
          alt="Coffee being poured with latte art at Veloura Coffee House"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#171411]/78 via-[#171411]/56 to-[color:var(--bg)]" />

      <div className="section-shell flex min-h-[82vh] items-center justify-center pb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-3xl px-4 text-center sm:px-0"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--secondary)]/90">
            Crafted Moments. Perfect Coffee.
          </p>

          <h1 className="mt-4 font-display text-4xl leading-tight text-white [text-shadow:0_8px_28px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl">
            Experience Coffee,
            <span className="ml-2 text-[color:var(--accent)]">Elevated</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[1.03rem] leading-relaxed text-[color:var(--secondary)]/88 [text-shadow:0_6px_18px_rgba(0,0,0,0.42)]">
            Veloura Coffee House is Berlin&apos;s modern artisan cafe for focused mornings,
            creative afternoons, and beautifully crafted espresso rituals.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#menu" className="btn-primary">
              View Menu
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#visit"
              className="btn-secondary border-white/35 bg-white/5 text-white hover:border-[color:var(--accent)]/70"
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
