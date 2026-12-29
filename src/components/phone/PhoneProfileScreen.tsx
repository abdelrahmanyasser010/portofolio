'use client';

import React, { useEffect, useRef } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Briefcase,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE } from '@/data/projects';
import { EDUCATION_AR, EXPERIENCE_AR } from '@/data/ar';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';

interface PhoneProfileScreenProps {
  focusContact?: boolean;
}

export function PhoneProfileScreen({
  focusContact = false,
}: PhoneProfileScreenProps) {
  const { lang, isRtl } = useLanguage();
  const t = PHONE_TEXT[lang];
  const contactRef = useRef<HTMLDivElement>(null);

  const experienceList = lang === 'ar' ? EXPERIENCE_AR : EXPERIENCE;
  const educationList = lang === 'ar' ? EDUCATION_AR : EDUCATION;
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!focusContact) return;
    const timer = window.setTimeout(() => {
      contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 240);
    return () => window.clearTimeout(timer);
  }, [focusContact]);

  return (
    <div className="space-y-4 px-3.5 pb-6 pt-3">
      {/* Identity Card */}
      <section className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#131926] to-[#0B0F17] p-4">
        <div className="flex items-center gap-3.5">
          <img
            src="/assets/abdelrahman-yasser-studio-2x.webp"
            alt="Abdelrahman Yasser studio portrait"
            className="h-20 w-[68px] shrink-0 rounded-2xl border border-amber-400/40 object-cover object-top shadow-lg"
            draggable={false}
          />
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="truncate">{t.home.availability}</span>
            </span>
            <h1 className="mt-1.5 font-display text-xl font-extrabold leading-tight text-white">
              {t.home.fullName}
            </h1>
            <p className="mt-0.5 text-xs font-semibold text-amber-400">
              {t.home.title}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-slate-200">
          {t.home.pitch}
        </p>

        {/* Primary Action Buttons */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <a
            href={PROFILE.cvUrl}
            download
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-extrabold text-[#080B10] shadow-lg transition-colors hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.profile.downloadCv}</span>
          </a>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.profile.whatsapp}</span>
          </a>
        </div>
      </section>

      {/* Work Experience */}
      <section className="space-y-2.5">
        <h2 className="px-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
          {t.profile.experienceTitle}
        </h2>
        {experienceList.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="rounded-2xl border border-white/10 bg-[#0F141D]/90 p-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Briefcase
                    className="h-3.5 w-3.5 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-sm font-bold text-white">
                    {item.role}
                  </h3>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-200">
                  {item.company}{' '}
                  <span className="text-slate-400">· {item.type}</span>
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-200">
                {item.period}
              </span>
            </div>

            <ul className="mt-2.5 space-y-1.5">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Education */}
      <section className="space-y-2">
        <h2 className="px-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
          {t.profile.educationTitle}
        </h2>
        {educationList.map((edu) => (
          <article
            key={edu.degree}
            className="rounded-2xl border border-white/10 bg-[#0F141D]/85 p-3.5"
          >
            <div className="flex items-start gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-amber-400">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm font-bold text-white">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-xs text-slate-300">{edu.faculty}</p>
                <p className="mt-1 font-mono text-[10.5px] text-amber-400">
                  {edu.period}
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Direct Contact Links */}
      <section ref={contactRef} id="phone-contact-card" className="space-y-2">
        <h2 className="px-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
          {t.profile.contactTitle}
        </h2>

        <div className="space-y-2">
          {[
            {
              label: t.profile.emailLabel,
              value: PROFILE.email,
              href: `mailto:${PROFILE.email}`,
              icon: Mail,
              ltrValue: true,
              external: false,
            },
            {
              label: t.profile.whatsappLabel,
              value: t.profile.whatsappValue,
              href: PROFILE.whatsappUrl,
              icon: MessageCircle,
              ltrValue: false,
              external: true,
            },
            {
              label: t.profile.linkedinLabel,
              value: t.profile.linkedinValue,
              href: PROFILE.linkedin,
              icon: Linkedin,
              ltrValue: true,
              external: true,
            },
            {
              label: t.profile.githubLabel,
              value: '@abdelrahmanyasser010',
              href: PROFILE.github,
              icon: Github,
              ltrValue: true,
              external: true,
            },
          ].map((row) => (
            <a
              key={row.label}
              href={row.href}
              target={row.external ? '_blank' : undefined}
              rel={row.external ? 'noopener noreferrer' : undefined}
              className="group flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0F141D]/90 px-3.5 py-2.5 transition-colors hover:border-amber-400/40 hover:bg-[#131A26] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <div className="flex min-w-0 items-center gap-3">
                <row.icon
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {row.label}
                  </p>
                  <p
                    dir={row.ltrValue ? 'ltr' : 'auto'}
                    className="truncate text-xs font-semibold text-white"
                  >
                    {row.value}
                  </p>
                </div>
              </div>
              <ExternalArrow
                className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-white"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
