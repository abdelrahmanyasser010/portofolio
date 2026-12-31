'use client';

import React, { useRef, useState } from 'react';
import {
  Briefcase,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import { PROFILE } from '@/data/projects';
import { UI_TEXT } from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';
import { getContrastTextColor } from '@/lib/color';

interface NavbarProps {
  accentColor: string;
}

export function Navbar({ accentColor }: NavbarProps) {
  const { lang, toggleLang } = useLanguage();
  const t = UI_TEXT[lang];
  const [activeHref, setActiveHref] = useState('#stage');
  const [hiddenAfterStage, setHiddenAfterStage] = useState(false);
  const lastScrollYRef = useRef(0);
  const contrastText = getContrastTextColor(accentColor);

  const navItems = [
    { href: '#stage', label: t.nav.stage },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ];

  const mobileNavItems = [
    { href: '#stage', label: t.mobileNav.stage, icon: Smartphone },
    { href: '#projects', label: t.mobileNav.projects, icon: Layers },
    { href: '#experience', label: t.mobileNav.experience, icon: Briefcase },
    { href: '#contact', label: t.mobileNav.contact, icon: Mail },
  ];

  React.useEffect(() => {
    const ids = ['stage', 'projects', 'experience', 'skills', 'contact'];
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollY = currentY + 180;
      let current = 'stage';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      if (
        window.innerHeight + currentY >=
        document.documentElement.scrollHeight - 24
      ) {
        current = 'contact';
      }
      setActiveHref(`#${current}`);

      // On desktop, auto-hide the floating navbar while scrolling down past #stage
      // and smoothly reveal it on scroll-up or when returning to #stage.
      const stageEl = document.getElementById('stage');
      const hideAfter = stageEl
        ? stageEl.offsetTop + stageEl.offsetHeight - 120
        : 620;
      if (currentY <= hideAfter) {
        setHiddenAfterStage(false);
      } else if (currentY > lastScrollYRef.current + 6) {
        setHiddenAfterStage(true);
      } else if (currentY < lastScrollYRef.current - 6) {
        setHiddenAfterStage(false);
      }
      lastScrollYRef.current = currentY;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        onFocusCapture={() => setHiddenAfterStage(false)}
        className={`fixed inset-x-0 top-0 z-40 px-3 pt-2 transition-all duration-300 ease-out sm:px-6 sm:pt-2.5 ${
          hiddenAfterStage
            ? 'md:pointer-events-none md:-translate-y-[120%] md:opacity-0'
            : 'md:translate-y-0 md:opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B0F17]/85 px-4 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5">
          <a
            href="#stage"
            className="group flex min-h-[40px] shrink-0 items-center focus:outline-none"
            aria-label="Abdelrahman Yasser Home"
          >
            <span
              dir="ltr"
              className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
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
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors hover:bg-white/[0.06] hover:text-white ${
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
            {/* Bilingual Language Toggle (Compact Globe + AR/EN on mobile) */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.nav.switchLangAria}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-100 transition-colors hover:bg-white/[0.08] focus:outline-none focus-visible:bg-white/[0.12] sm:min-h-[36px] sm:px-3 sm:text-[13px]"
            >
              <Globe className="h-4 w-4 shrink-0 text-slate-200 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span dir="ltr" className="font-mono text-[11px] sm:hidden">
                {lang === 'en' ? 'AR' : 'EN'}
              </span>
              <span className="hidden sm:inline">{t.nav.switchLang}</span>
            </button>

            {/* Quick WhatsApp CTA (Icon-only on mobile, full pill on sm+) */}
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.whatsapp}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/15 text-emerald-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-emerald-500/25 sm:h-auto sm:min-h-[36px] sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-[13px] sm:font-semibold"
            >
              <MessageCircle className="h-5 w-5 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.nav.whatsapp}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom Pill Bar (Thumb-Friendly Quick Navigation) */}
      <nav
        className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Mobile Quick Navigation"
      >
        <div className="grid grid-cols-4 items-center gap-1 rounded-2xl border border-white/15 bg-[#0B1018]/92 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.72)] backdrop-blur-xl">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeHref === item.href ||
              (item.href === '#experience' && activeHref === '#skills');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 text-[10.5px] font-semibold transition-all ${
                  isActive ? 'shadow-md' : 'text-slate-300 hover:text-white'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: accentColor,
                        color: contrastText,
                      }
                    : undefined
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
