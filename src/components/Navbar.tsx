'use client';

import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '@/data/projects';

interface NavbarProps {
  accentColor: string;
}

const NAV_ITEMS = [
  { href: '#stage', label: 'Stage' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ accentColor }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#stage');

  React.useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.slice(1));
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = 'stage';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        current = 'contact';
      }
      setActiveHref(`#${current}`);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-2 sm:px-6 sm:pt-2.5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B0F17]/80 px-4 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5">
        <a
          href="#stage"
          className="group flex shrink-0 items-center focus:outline-none"
          aria-label="Abdelrahman Yasser Home"
        >
          <span className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            AY
            <span
              className="transition-colors duration-700"
              style={{ color: accentColor }}
            >
              .
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors hover:bg-white/[0.06] hover:text-white ${
                  isActive ? 'text-white' : 'text-slate-300'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="pointer-events-none absolute inset-x-3 bottom-0.5 h-[2px] rounded-full transition-colors duration-700"
                    style={{ backgroundColor: accentColor }}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PROFILE.cvUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.09] sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-[#0B0F17]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
