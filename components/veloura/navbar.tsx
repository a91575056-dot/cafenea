"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navLinks } from "@/lib/site-data";
import { LogoMark } from "./logo-mark";

export function Navbar() {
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
        </div>
      </nav>
    </header>
  );
}
