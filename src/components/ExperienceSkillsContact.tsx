'use client';

import React from 'react';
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
import {
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
} from '@/data/projects';
import {
  EDUCATION_AR,
  EXPERIENCE_AR,
  LANGUAGES_AR,
  SKILL_GROUPS_AR,
  UI_TEXT,
} from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';
import { getContrastTextColor } from '@/lib/color';

interface ExperienceSkillsContactProps {
  accentColor: string;
}

export function ExperienceSkillsContact({
  accentColor,
}: ExperienceSkillsContactProps) {
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];
  const contrastText = getContrastTextColor(accentColor);

  const experienceList = lang === 'ar' ? EXPERIENCE_AR : EXPERIENCE;
  const educationList = lang === 'ar' ? EDUCATION_AR : EDUCATION;
  const skillGroups = lang === 'ar' ? SKILL_GROUPS_AR : SKILL_GROUPS;
  const languageList = lang === 'ar' ? LANGUAGES_AR : LANGUAGES;
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      {/* Experience & Education */}
      <section
        id="experience"
        className="scroll-mt-20 border-t border-white/10 bg-[#0A0E15]/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-700"
                style={{ color: accentColor }}
              >
                {t.experience.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t.experience.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {t.experience.subtitle}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="space-y-4">
                {experienceList.map((item) => (
                  <article
                    key={`${item.company}-${item.period}`}
                    className="rounded-3xl border border-white/10 bg-[#0F141D]/80 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <Briefcase
                            className="h-4 w-4 shrink-0"
                            style={{ color: accentColor }}
                            aria-hidden="true"
                          />
                          <h3 className="font-display text-lg font-bold text-white">
                            {item.role}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm font-medium text-slate-200">
                          {item.company}{' '}
                          <span className="text-slate-400">· {item.type}</span>
                        </p>
                      </div>
                      <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: accentColor }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* Education */}
              {educationList.map((edu) => (
                <article
                  key={edu.degree}
                  className="flex flex-col justify-between gap-3 rounded-3xl border border-white/10 bg-[#0F141D]/60 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]"
                      style={{ color: accentColor }}
                    >
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white sm:text-lg">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-300">
                        {edu.faculty}
                      </p>
                    </div>
                  </div>
                  <span className="self-start rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200 sm:self-center">
                    {edu.period}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Architecture Stack */}
      <section
        id="skills"
        className="mx-auto max-w-7xl scroll-mt-20 border-t border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-700"
              style={{ color: accentColor }}
            >
              {t.skills.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.skills.heading}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {languageList.map((item) => (
              <span
                key={item.name}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-200"
              >
                {item.name}: <strong className="text-white">{item.level}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-white/10 bg-[#0F141D]/75 p-5"
            >
              <h3
                className="font-mono text-[11.5px] font-semibold uppercase tracking-widest transition-colors duration-700"
                style={{ color: accentColor }}
              >
                {group.category}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    dir="ltr"
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Footer (pb-28 on mobile leaves clearance for floating bottom bar) */}
      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-28 pt-6 sm:px-6 md:pb-20"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#121826] via-[#0D121C] to-[#080B10] p-6 sm:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl transition-colors duration-700"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-700"
                style={{ color: accentColor }}
              >
                {t.contact.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {t.contact.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {t.contact.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  dir="ltr"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    backgroundColor: accentColor,
                    color: contrastText,
                  }}
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact.downloadCv}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  label: t.contact.whatsappDirect,
                  value: t.contact.chatWhatsapp,
                  href: PROFILE.whatsappUrl,
                  icon: MessageCircle,
                  ltrValue: false,
                },
                {
                  label: t.contact.linkedinLabel,
                  value: t.contact.linkedinValue,
                  href: PROFILE.linkedin,
                  icon: Linkedin,
                  ltrValue: true,
                },
                {
                  label: t.contact.githubLabel,
                  value: '@abdelrahmanyasser010',
                  href: PROFILE.github,
                  icon: Github,
                  ltrValue: true,
                },
              ].map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[58px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <row.icon
                      className="h-4 w-4 shrink-0 text-slate-200 group-hover:text-white"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                        {row.label}
                      </p>
                      <p
                        dir={row.ltrValue ? 'ltr' : 'auto'}
                        className="truncate text-sm font-medium text-white"
                      >
                        {row.value}
                      </p>
                    </div>
                  </div>
                  <ExternalArrow
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <span dir="ltr" className="font-display text-base font-extrabold text-white">
              AY<span style={{ color: accentColor }}>.</span>
            </span>
            <span>
              © {new Date().getFullYear()}{' '}
              {lang === 'ar' ? 'عبدالرحمن ياسر' : PROFILE.name}
            </span>
          </div>
          <p className="font-mono text-[10.5px] uppercase tracking-wider">
            {t.contact.footerLocation}
          </p>
        </footer>
      </section>
    </>
  );
}
