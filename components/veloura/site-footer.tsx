import { Globe, Music2, Send } from "lucide-react";
import { navLinks } from "@/lib/site-data";
import { LogoMark } from "./logo-mark";

export function SiteFooter() {
  return (
    <footer className="section-shell pb-10 pt-8">
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div>
            <LogoMark />
            <p className="mt-4 max-w-xs text-sm text-[color:var(--text-soft)]">
              Crafted moments and perfect coffee in the heart of Berlin.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-[color:var(--text-strong)]">Navigation</p>
            <ul className="mt-3 space-y-2">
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
          </div>

          <div>
            <p className="text-sm font-semibold text-[color:var(--text-strong)]">Follow</p>
            <div className="mt-3 flex items-center gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-strong)] transition hover:border-[color:var(--accent)]/60"
              >
                <Music2 className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[color:var(--border)] pt-5 text-xs text-[color:var(--text-soft)]">
          (c) {new Date().getFullYear()} Veloura Coffee House. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
