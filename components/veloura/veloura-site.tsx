"use client";

import { motion } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";
import { AboutSection } from "./about-section";
import { CTASection } from "./cta-section";
import { GallerySection } from "./gallery-section";
import { HeroSection } from "./hero-section";
import { LocationSection } from "./location-section";
import { MenuSection } from "./menu-section";
import { Navbar } from "./navbar";
import { SiteFooter } from "./site-footer";
import { TestimonialsSection } from "./testimonials-section";

export function VelouraSite() {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      duration: 1.05,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
    });

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-x-clip"
    >
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
      <CTASection />
      <SiteFooter />
    </motion.div>
  );
}
