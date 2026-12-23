'use client';

import React from 'react';
import {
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

interface ExperienceSkillsContactProps {
  accentColor: string;
}

export function ExperienceSkillsContact({
  accentColor,
}: ExperienceSkillsContactProps) {
  return (
    <>
      {/* Experience & Education */}
      <section
        id="experience"
        className="border-t border-white/10 bg-[#0A0E15]/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-700"
                style={{ color: accentColor }}
              >
                03 · Track Record
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Experience &amp; Education
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Production delivery across retail POS terminals, Gulf service
                marketplaces, legal consulting, and enterprise logistics.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="space-y-4">
                {EXPERIENCE.map((item) => (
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
                        <p className="mt-1 text-sm font-medium text-slate-300">
                          {item.company}{' '}
                          <span className="text-slate-500">· {item.type}</span>
                        </p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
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
              {EDUCATION.map((edu) => (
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
                  <span className="self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300 sm:self-center">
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
        className="mx-auto max-w-7xl border-t border-white/10 px-4 py-20 sm:px-6 lg:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-700"
              style={{ color: accentColor }}
            >
              04 · Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Skills &amp; Architecture Stack
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => (
              <span
                key={lang.name}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
              >
                {lang.name}: <strong className="text-white">{lang.level}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-white/10 bg-[#0F141D]/75 p-5"
            >
              <h3
                className="font-mono text-[11px] font-semibold uppercase tracking-widest transition-colors duration-700"
                style={{ color: accentColor }}
              >
                {group.category}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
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

      {/* Contact & Footer */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:pb-20"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#121826] via-[#0D121C] to-[#080B10] p-7 sm:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl transition-colors duration-700"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-700"
                style={{ color: accentColor }}
              >
                05 · Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Let&apos;s work together.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Open to software engineering opportunities. Feel free to reach
                out via email or LinkedIn to connect.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-[#080B10] transition-all hover:-translate-y-0.5 hover:brightness-110"
                  style={{ backgroundColor: accentColor }}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  label: 'LinkedIn',
                  value: 'in/abdelrahman-yasser',
                  href: PROFILE.linkedin,
                  icon: Linkedin,
                  external: true,
                },
                {
                  label: 'GitHub',
                  value: '@AbdelrahmanYasserDev',
                  href: PROFILE.github,
                  icon: Github,
                  external: true,
                },
                {
                  label: 'WhatsApp Direct',
                  value: 'Chat on WhatsApp',
                  href: PROFILE.whatsappUrl,
                  icon: MessageCircle,
                  external: true,
                },
              ].map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <row.icon
                      className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-white"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {row.label}
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {row.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-display text-base font-extrabold text-white">
              AY<span style={{ color: accentColor }}>.</span>
            </span>
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider">
            {PROFILE.title} · {PROFILE.location}
          </p>
        </footer>
      </section>
    </>
  );
}
