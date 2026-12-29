'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  Github,
  Globe,
  Grid2X2,
  Home,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  User,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '@/data/projects';
import { getLocalizedProject } from '@/data/ar';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';
import { PhoneStatusBar } from './PhoneStatusBar';
import { PhoneHomeScreen } from './PhoneHomeScreen';
import { PhoneProjectScreen } from './PhoneProjectScreen';
import { PhoneAppsScreen } from './PhoneAppsScreen';
import { PhoneProfileScreen } from './PhoneProfileScreen';
import { PhoneSkillsScreen } from './PhoneSkillsScreen';

type PhoneRoute =
  | { view: 'home' }
  | { view: 'apps' }
  | { view: 'profile'; focusContact?: boolean }
  | { view: 'skills' }
  | { view: 'project'; projectId: string };

function parseHashToRoute(hash: string): PhoneRoute {
  const clean = hash.replace(/^#/, '').trim();
  if (!clean || clean === 'home' || clean === 'stage') {
    return { view: 'home' };
  }
  if (clean === 'apps' || clean === 'projects') {
    return { view: 'apps' };
  }
  if (clean === 'profile' || clean === 'experience') {
    return { view: 'profile', focusContact: false };
  }
  if (clean === 'contact') {
    return { view: 'profile', focusContact: true };
  }
  if (clean === 'skills') {
    return { view: 'skills' };
  }
  const appMatch = clean.match(/^(?:app\/|project=)([a-z0-9-]+)$/i);
  if (appMatch) {
    const found = PROJECTS.find((p) => p.id === appMatch[1]);
    if (found) {
      return { view: 'project', projectId: found.id };
    }
  }
  return { view: 'home' };
}

function routeToHash(route: PhoneRoute): string {
  switch (route.view) {
    case 'home':
      return '#home';
    case 'apps':
      return '#apps';
    case 'profile':
      return route.focusContact ? '#contact' : '#profile';
    case 'skills':
      return '#skills';
    case 'project':
      return `#app/${route.projectId}`;
  }
}

export function PhonePortfolioShell() {
  const { lang, toggleLang } = useLanguage();
  const t = PHONE_TEXT[lang];

  const [route, setRoute] = useState<PhoneRoute>({ view: 'home' });
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const desktopScrollRef = useRef<HTMLDivElement>(null);

  const resetScrollTop = useCallback(() => {
    if (mobileScrollRef.current) mobileScrollRef.current.scrollTop = 0;
    if (desktopScrollRef.current) desktopScrollRef.current.scrollTop = 0;
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const localizedProjects = useMemo(
    () => PROJECTS.map((p) => getLocalizedProject(p, lang)),
    [lang]
  );

  // Sync route from URL hash on mount and browser back/forward
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sync = () => {
      setRoute(parseHashToRoute(window.location.hash));
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const navigate = useCallback((nextRoute: PhoneRoute) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      const nextHash = routeToHash(nextRoute);
      if (window.location.hash !== nextHash) {
        try {
          window.history.pushState(null, '', nextHash);
        } catch {
          window.location.hash = nextHash;
        }
      }
    }
    resetScrollTop();
  }, [resetScrollTop]);

  // Ensure every route change lands cleanly at top of the new screen (both mobile & desktop containers)
  useEffect(() => {
    resetScrollTop();
    const raf = window.requestAnimationFrame(() => resetScrollTop());
    const afterTransition = window.setTimeout(() => resetScrollTop(), 230);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(afterTransition);
    };
  }, [route, resetScrollTop]);

  // Keyboard Escape -> Home when inside a project app
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && route.view === 'project') {
        navigate({ view: 'home' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, route.view]);

  const activeProjectIndex =
    route.view === 'project'
      ? Math.max(
          0,
          localizedProjects.findIndex((p) => p.id === route.projectId)
        )
      : 0;
  const activeProject = localizedProjects[activeProjectIndex] ?? localizedProjects[0];
  const nextProject =
    localizedProjects[(activeProjectIndex + 1) % localizedProjects.length] ??
    localizedProjects[0];

  const handleNextProject = useCallback(() => {
    navigate({ view: 'project', projectId: nextProject.id });
  }, [navigate, nextProject.id]);

  const navTabs = [
    { id: 'home' as const, label: t.tabs.home, icon: Home },
    { id: 'apps' as const, label: t.tabs.apps, icon: Grid2X2 },
    { id: 'profile' as const, label: t.tabs.profile, icon: User },
    { id: 'skills' as const, label: t.tabs.skills, icon: Layers },
  ];

  const screenKey =
    route.view === 'project'
      ? `project-${route.projectId}`
      : route.view === 'profile'
      ? `profile-${route.focusContact ? 'contact' : 'main'}`
      : route.view;

  // Factory function so mobile & desktop viewports each get their OWN dedicated scroll container ref
  const renderPhoneViewport = (
    scrollRef: React.RefObject<HTMLDivElement>
  ) => (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#080B10] text-slate-100">
      <PhoneStatusBar
        mode={route.view}
        projectTitle={
          route.view === 'project'
            ? activeProject.shortName ?? activeProject.name
            : undefined
        }
        onBack={() => navigate({ view: 'home' })}
        onOpenProfile={() => navigate({ view: 'profile', focusContact: false })}
      />

      {/* Scrollable Screen Body with crisp 200ms transitions */}
      <div
        ref={scrollRef}
        className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
      >
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            if (scrollRef.current) scrollRef.current.scrollTop = 0;
          }}
        >
          <motion.div
            key={screenKey}
            initial={
              route.view === 'project'
                ? { opacity: 0, scale: 0.95 }
                : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              route.view === 'project'
                ? { opacity: 0, scale: 0.97 }
                : { opacity: 0, y: -4 }
            }
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="min-h-full"
          >
            {route.view === 'home' && (
              <PhoneHomeScreen
                projects={localizedProjects}
                onOpenProject={(id) =>
                  navigate({ view: 'project', projectId: id })
                }
                onOpenProfile={(scrollToContact) =>
                  navigate({ view: 'profile', focusContact: scrollToContact })
                }
                onOpenSkills={() => navigate({ view: 'skills' })}
              />
            )}

            {route.view === 'project' && (
              <PhoneProjectScreen
                project={activeProject}
                nextProject={nextProject}
                onNextProject={handleNextProject}
              />
            )}

            {route.view === 'apps' && (
              <PhoneAppsScreen
                projects={localizedProjects}
                onOpenProject={(id) =>
                  navigate({ view: 'project', projectId: id })
                }
              />
            )}

            {route.view === 'profile' && (
              <PhoneProfileScreen focusContact={Boolean(route.focusContact)} />
            )}

            {route.view === 'skills' && <PhoneSkillsScreen />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fixed 4-Tab Bottom Phone Navigation Bar */}
      <nav
        aria-label="Phone Navigation"
        className="shrink-0 border-t border-white/10 bg-[#0A0E16]/95 px-2 pb-1.5 pt-1 backdrop-blur-xl"
        style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
      >
        <div className="grid grid-cols-4 gap-1">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              route.view === tab.id ||
              (tab.id === 'apps' && route.view === 'project');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === 'profile') {
                    navigate({ view: 'profile', focusContact: false });
                  } else {
                    navigate({ view: tab.id });
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[10.5px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'bg-amber-500/18 text-amber-400'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Subtle Android Home Gesture Pill inside desktop frame */}
        <div
          className="mx-auto mt-1 hidden h-[3px] w-24 rounded-full bg-white/20 md:block"
          aria-hidden="true"
        />
      </nav>
    </div>
  );

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#080B10] text-slate-100">
      {/* Subtle Ambient Warm Amber Studio Glow (Desktop backdrop) */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 hidden md:block"
        style={{
          background:
            'radial-gradient(circle at 68% 45%, rgba(245, 158, 11, 0.14) 0%, rgba(245, 158, 11, 0.03) 38%, #080B10 72%)',
        }}
        aria-hidden="true"
      />

      {/* MOBILE (< 768px): Pure Full-Screen App Experience (ZERO phone bezel) */}
      <div className="h-[100dvh] w-full md:hidden">
        {renderPhoneViewport(mobileScrollRef)}
      </div>

      {/* DESKTOP (>= 768px): Centered Realistic Phone + Calm Executive Quick-Access Panel */}
      <div className="mx-auto hidden min-h-[100dvh] max-w-6xl items-center justify-center gap-10 px-6 py-5 md:flex lg:gap-16 lg:px-10">
        {/* Executive Quick-Access Column (for busy clients/HR who want info right away) */}
        <aside className="min-w-0 max-w-md flex-1 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span
              dir="ltr"
              className="font-display text-2xl font-extrabold tracking-tight text-white"
            >
              AY<span className="text-amber-400">.</span>
            </span>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.aria.switchLang}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-slate-100 transition-colors hover:border-amber-400/40 hover:bg-white/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Globe className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span dir="ltr" className="font-mono text-[11px]">
                {lang === 'en' ? 'AR' : 'EN'}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <img
              src="/assets/abdelrahman-yasser-studio-2x.webp"
              alt="Abdelrahman Yasser studio portrait"
              className="h-24 w-[82px] shrink-0 rounded-2xl border border-amber-400/35 object-cover object-top shadow-xl"
              draggable={false}
            />
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{t.desktop.badge}</span>
              </span>
              <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.06] tracking-tight lg:text-4xl">
                <span className="block text-white">{t.desktop.firstName}</span>
                <span className="block text-amber-400">{t.desktop.lastName}</span>
              </h1>
              <p className="mt-1 text-xs font-semibold text-slate-300">
                {t.desktop.role}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[15px] font-medium leading-relaxed text-slate-100">
              {t.desktop.pitch}
            </p>
            <p className="text-xs leading-relaxed text-slate-300">
              {t.desktop.support}
            </p>
          </div>

          {/* Verified Stats */}
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/10">
            {t.home.stats.map((stat) => (
              <div key={stat.label} className="bg-[#0F141D] px-3 py-2.5">
                <p
                  dir="ltr"
                  className="font-display text-lg font-extrabold leading-tight text-amber-400"
                >
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Direct Client & HR CTAs */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.cvUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-[#080B10] shadow-[0_12px_30px_rgba(245,158,11,0.25)] transition-all hover:-translate-y-0.5 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.desktop.downloadCv}</span>
            </a>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-sm font-bold text-emerald-200 transition-all hover:-translate-y-0.5 hover:bg-emerald-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.desktop.whatsapp}</span>
            </a>
          </div>

          {/* Contact Links Row */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Mail className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span dir="ltr">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Linkedin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Github className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Quick-Launch Shortcuts into the Live Phone */}
          <div className="border-t border-white/10 pt-4">
            <p className="text-[11px] font-medium text-slate-400">
              {t.desktop.phoneCue}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {['tog', 'roadik', 'medskai'].map((pid) => {
                const item = localizedProjects.find((p) => p.id === pid);
                if (!item) return null;
                const active =
                  route.view === 'project' && route.projectId === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() =>
                      navigate({ view: 'project', projectId: pid })
                    }
                    className={`min-h-[34px] rounded-full border px-3 py-1 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      active
                        ? 'border-amber-400 bg-amber-500 text-[#080B10]'
                        : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-amber-400/40'
                    }`}
                  >
                    {item.shortName ?? item.name}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() =>
                  navigate({ view: 'profile', focusContact: false })
                }
                className={`min-h-[34px] rounded-full border px-3 py-1 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  route.view === 'profile'
                    ? 'border-amber-400 bg-amber-500 text-[#080B10]'
                    : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-amber-400/40'
                }`}
              >
                {t.desktop.openProfile}
              </button>
            </div>
          </div>
        </aside>

        {/* Realistic Titanium Flagship Phone Hardware Frame */}
        <section
          aria-label="Interactive Phone Portfolio"
          className="relative shrink-0"
        >
          {/* Ambient studio halo */}
          <div
            className="pointer-events-none absolute -inset-10 -z-10 rounded-[60px] bg-amber-500/18 blur-3xl"
            aria-hidden="true"
          />

          {/* Side hardware buttons */}
          <span
            className="pointer-events-none absolute -right-[3px] top-[120px] h-16 w-[3px] rounded-r-sm bg-gradient-to-b from-[#9AA1AE] via-[#535A67] to-[#272B33]"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -right-[3px] top-[204px] h-10 w-[3px] rounded-r-sm bg-gradient-to-b from-[#A3AAB7] via-[#535A67] to-[#272B33]"
            aria-hidden="true"
          />

          {/* Outer Titanium Shell */}
          <div className="relative h-[min(790px,calc(100dvh-40px))] w-[392px] rounded-[46px] bg-gradient-to-br from-[#7B8392] via-[#2B303B] to-[#58606E] p-[3px] shadow-[0_36px_96px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(255,255,255,0.35)]">
            {/* Inner Bezel */}
            <div className="relative h-full w-full overflow-hidden rounded-[43px] bg-[#040507] p-[7px] ring-1 ring-inset ring-white/10">
              {/* Top Punch-Hole Camera */}
              <div
                className="pointer-events-none absolute left-1/2 top-[13px] z-40 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full bg-[#090B10] ring-1 ring-white/15"
                aria-hidden="true"
              >
                <span className="h-[5px] w-[5px] rounded-full bg-[#131D2E] ring-1 ring-sky-400/25" />
              </div>

              {/* Screen Viewport */}
              <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-[#080B10]">
                {renderPhoneViewport(desktopScrollRef)}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
