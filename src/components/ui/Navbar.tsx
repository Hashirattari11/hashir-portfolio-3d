// src/components/ui/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Mobile", href: "#mobile" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pt-4">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl glass-panel rounded-2xl px-5 py-3 flex items-center justify-between"
      >
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-wider text-white flex items-center gap-2.5"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-purple-500 to-blue-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
          HASHIR
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm text-zinc-300">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:text-purple-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:brightness-110"
        >
          Let&apos;s Connect
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="md:hidden rounded-lg p-2 text-zinc-300 hover:text-white"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden mt-2 mx-auto max-w-7xl glass-panel rounded-2xl p-4">
          <ul className="flex flex-col gap-3 text-sm text-zinc-200">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 hover:bg-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
