"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navLinks } from "@/lib/site-data";
import { LogoMark } from "./logo-mark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--glass)] px-4 py-3 shadow-[var(--soft-shadow)] backdrop-blur-xl sm:px-5">
        <Link href="#hero" aria-label="Veloura Coffee House home" className="shrink-0">
          <LogoMark compact />
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="text-sm text-[color:var(--text-soft)] transition hover:text-[color:var(--text-strong)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#reserve" className="btn-primary hidden sm:inline-flex">
            Reserve
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((state) => !state)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--glass)] text-[color:var(--text-strong)] backdrop-blur-xl md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 w-full max-w-6xl rounded-2xl border border-[color:var(--border)] bg-[color:var(--glass)] p-4 shadow-[var(--soft-shadow)] backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className="block rounded-xl px-3 py-2 text-sm text-[color:var(--text-soft)] transition hover:bg-[color:var(--surface-soft)] hover:text-[color:var(--text-strong)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#reserve"
              onClick={closeMenu}
              className="btn-primary mt-4 inline-flex w-full justify-center"
            >
              Reserve a Table
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
