'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, MessageCircle } from 'lucide-react';
import type { Project } from '@/data/projects';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';

interface PhoneHomeScreenProps {
  projects: Project[];
  onOpenProject: (projectId: string) => void;
  onOpenProfile: (scrollToContact?: boolean) => void;
  onOpenSkills: () => void;
}

export function PhoneHomeScreen({
  projects,
  onOpenProject,
  onOpenProfile,
  onOpenSkills,
}: PhoneHomeScreenProps) {
  const { lang } = useLanguage();
  const t = PHONE_TEXT[lang];

  return (
    <div className="space-y-4 px-3.5 pb-5 pt-3">
      {/* Compact Hero Identity Widget (10-second clarity without clicking) */}
      <section
        aria-label="Developer Overview"
        className="relative overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-[#171310] via-[#101218] to-[#0A0D13] p-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.5)]"
      >
        <div
          className="pointer-events-none absolute -end-10 -top-10 h-36 w-36 rounded-full bg-amber-500/[0.16] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenProfile(false)}
            aria-label={t.aria.openProfile}
            className="shrink-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <img
              src="/assets/abdelrahman-yasser-studio-2x.webp"
              alt="Abdelrahman Yasser studio portrait"
              className="h-14 w-14 rounded-2xl border border-amber-400/40 object-cover object-top shadow-md"
              draggable={false}
            />
          </button>

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="truncate">{t.home.availability}</span>
            </span>
            <h1 className="mt-1 truncate font-display text-lg font-extrabold leading-tight text-white">
              {t.home.fullName}
            </h1>
            <p className="truncate text-[11.5px] font-semibold text-amber-400">
              {t.home.title}
            </p>
          </div>
        </div>

        {/* Client-First Value Proposition */}
        <p className="relative mt-2.5 text-[12.5px] leading-relaxed text-slate-200">
          {t.home.pitch}
        </p>

        {/* Verified 3-Metric Strip */}
        <div className="relative mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-amber-400/15 bg-amber-400/[0.12]">
          {t.home.stats.map((stat) => (
            <div key={stat.label} className="bg-[#0D0F14] px-2 py-2 text-center">
              <p
                dir="ltr"
                className="font-display text-sm font-extrabold leading-none text-amber-400"
              >
                {stat.value}
              </p>
              <p className="mt-1 truncate text-[10px] font-medium text-stone-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Home Screen 4x4 App Grid (13 Shipped Projects + Profile + Skills + Contact = 16 icons!) */}
      <section aria-label={t.home.gridTitle}>
        <div className="mb-2.5 flex items-center justify-between px-1">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
            {t.home.gridTitle}
          </h2>
          <span className="text-[10.5px] text-slate-400">{t.home.tapHint}</span>
        </div>

        <div className="grid grid-cols-4 gap-x-2 gap-y-3.5">
          {projects.map((project) => (
            <motion.button
              key={project.id}
              type="button"
              whileTap={{ scale: 0.91 }}
              onClick={() => onOpenProject(project.id)}
              aria-label={`Open ${project.name}`}
              className="group flex flex-col items-center gap-1.5 rounded-2xl py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span className="relative flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-[16px] border border-white/14 bg-[#121824] shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-amber-400/50">
                {project.iconImage ? (
                  <img
                    src={project.iconImage}
                    alt={`${project.name} app icon`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                ) : (
                  <span
                    dir="ltr"
                    className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-500/25 to-amber-500/5 font-display text-sm font-extrabold text-amber-400"
                  >
                    {project.monogram}
                  </span>
                )}
              </span>
              <span
                dir="auto"
                className="w-full truncate text-center text-[11px] font-medium leading-tight text-slate-200 group-hover:text-white"
              >
                {project.shortName ?? project.name}
              </span>
            </motion.button>
          ))}

          {/* System App Icon 14: Profile (User Avatar) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.91 }}
            onClick={() => onOpenProfile(false)}
            aria-label={t.home.systemApps.profile}
            className="group flex flex-col items-center gap-1.5 rounded-2xl py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span className="relative flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-[16px] border border-amber-400/40 bg-[#121824] shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:-translate-y-0.5">
              <img
                src="/assets/abdelrahman-yasser-studio-1x.webp"
                alt="Abdelrahman Yasser Profile"
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
            </span>
            <span className="w-full truncate text-center text-[11px] font-medium leading-tight text-amber-300 group-hover:text-amber-200">
              {t.home.systemApps.profile}
            </span>
          </motion.button>

          {/* System App Icon 15: Skills */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.91 }}
            onClick={onOpenSkills}
            aria-label={t.home.systemApps.skills}
            className="group flex flex-col items-center gap-1.5 rounded-2xl py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span className="flex h-[58px] w-[58px] items-center justify-center rounded-[16px] border border-amber-400/35 bg-gradient-to-br from-amber-500/25 via-[#171C28] to-[#0E131D] text-amber-400 shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:-translate-y-0.5">
              <Layers className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="w-full truncate text-center text-[11px] font-medium leading-tight text-slate-200 group-hover:text-white">
              {t.home.systemApps.skills}
            </span>
          </motion.button>

          {/* System App Icon 16: Contact */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.91 }}
            onClick={() => onOpenProfile(true)}
            aria-label={t.home.systemApps.contact}
            className="group flex flex-col items-center gap-1.5 rounded-2xl py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span className="flex h-[58px] w-[58px] items-center justify-center rounded-[16px] border border-emerald-400/35 bg-gradient-to-br from-emerald-500/25 via-[#102020] to-[#0B1318] text-emerald-300 shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:-translate-y-0.5">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="w-full truncate text-center text-[11px] font-medium leading-tight text-slate-200 group-hover:text-white">
              {t.home.systemApps.contact}
            </span>
          </motion.button>
        </div>
      </section>
    </div>
  );
}
