'use client';

import React from 'react';
import { LANGUAGES, SKILL_GROUPS } from '@/data/projects';
import { LANGUAGES_AR, SKILL_GROUPS_AR } from '@/data/ar';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';

export function PhoneSkillsScreen() {
  const { lang } = useLanguage();
  const t = PHONE_TEXT[lang];

  const skillGroups = lang === 'ar' ? SKILL_GROUPS_AR : SKILL_GROUPS;
  const languageList = lang === 'ar' ? LANGUAGES_AR : LANGUAGES;

  return (
    <div className="space-y-3.5 px-3.5 pb-6 pt-3">
      <div>
        <h1 className="font-display text-lg font-extrabold text-white">
          {t.skills.title}
        </h1>
        <p className="mt-0.5 text-xs text-slate-300">{t.skills.subtitle}</p>
      </div>

      {/* 6 Skill Group Cards */}
      <div className="space-y-2.5">
        {skillGroups.map((group) => (
          <section
            key={group.category}
            className="rounded-2xl border border-white/10 bg-[#0F141D]/90 p-3.5"
          >
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {group.category}
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  dir="ltr"
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Languages */}
      <section className="rounded-2xl border border-white/10 bg-[#0F141D]/90 p-3.5">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
          {t.skills.languagesTitle}
        </h2>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {languageList.map((item) => (
            <span
              key={item.name}
              className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200"
            >
              {item.name}: <strong className="text-white">{item.level}</strong>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
