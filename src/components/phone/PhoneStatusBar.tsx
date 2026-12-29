'use client';

import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { PROFILE } from '@/data/projects';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';

interface PhoneStatusBarProps {
  mode: 'home' | 'apps' | 'profile' | 'skills' | 'project';
  projectTitle?: string;
  onBack?: () => void;
  onOpenProfile: () => void;
}

export function PhoneStatusBar({
  mode,
  projectTitle,
  onBack,
  onOpenProfile,
}: PhoneStatusBarProps) {
  const { lang, isRtl, toggleLang } = useLanguage();
  const t = PHONE_TEXT[lang];
  const BackIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <header className="shrink-0 border-b border-white/10 bg-[#0A0E16]/95 backdrop-blur-xl">
      {/* Slim Compact App Bar (no fake battery/wifi bar; Avatar always opens Profile) */}
      <div className="flex h-11 items-center justify-between gap-2 px-3">
        {mode === 'project' && onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label={t.project.back}
            className="inline-flex h-10 items-center gap-1 rounded-xl px-2 text-xs font-semibold text-amber-400 transition-colors hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <BackIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.project.back}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={t.aria.openProfile}
            className="group flex h-10 items-center gap-2 rounded-xl pe-2 transition-colors hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <img
              src="/assets/abdelrahman-yasser-studio-1x.webp"
              alt="Abdelrahman Yasser portrait"
              className="h-7 w-7 rounded-full border border-amber-400/50 object-cover object-top shadow-sm transition-transform group-hover:scale-105"
              draggable={false}
            />
            <span
              dir="ltr"
              className="font-display text-sm font-extrabold tracking-tight text-white"
            >
              AY<span className="text-amber-400">.</span>
            </span>
          </button>
        )}

        {/* Center title on Project / Sub-screens */}
        {mode === 'project' && projectTitle ? (
          <p
            dir="auto"
            className="min-w-0 flex-1 truncate text-center font-display text-xs font-bold text-white"
          >
            {projectTitle}
          </p>
        ) : mode !== 'home' ? (
          <p className="min-w-0 flex-1 truncate text-center font-display text-xs font-bold text-white">
            {mode === 'apps'
              ? t.tabs.apps
              : mode === 'profile'
              ? t.tabs.profile
              : t.tabs.skills}
          </p>
        ) : (
          <div className="flex-1" />
        )}

        {/* Right Controls: Globe AR/EN + Icon-only WhatsApp (or Avatar on Project screen) */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.aria.switchLang}
            className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/[0.05] px-2 text-slate-100 transition-colors hover:border-amber-400/40 hover:bg-white/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Globe className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span dir="ltr" className="font-mono text-[10px] font-bold">
              {lang === 'en' ? 'AR' : 'EN'}
            </span>
          </button>

          {mode === 'project' ? (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label={t.aria.openProfile}
              className="flex h-9 w-9 items-center justify-center rounded-full p-0.5 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <img
                src="/assets/abdelrahman-yasser-studio-1x.webp"
                alt="Abdelrahman Yasser portrait"
                className="h-7 w-7 rounded-full border border-amber-400/60 object-cover object-top"
                draggable={false}
              />
            </button>
          ) : (
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.aria.whatsapp}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
