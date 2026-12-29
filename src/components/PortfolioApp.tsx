'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  Github,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  HERO_STATS,
  PROFILE,
  PROJECTS,
  type Hotspot,
} from '@/data/projects';
import {
  HERO_STATS_AR,
  UI_TEXT,
  getLocalizedProject,
} from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';
import { getContrastTextColor } from '@/lib/color';
import { Navbar } from './Navbar';
import { DeviceStage } from './DeviceStage';
import { ProjectDock } from './ProjectDock';
import {
  MobileInlinePreview,
  MobileStageModal,
} from './MobileStageModal';
import { ProjectDetailsDrawer } from './ProjectDetailsDrawer';
import { BentoGridSection } from './BentoGridSection';
import { ExperienceSkillsContact } from './ExperienceSkillsContact';

export function PortfolioApp() {
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];

  const [activeIndex, setActiveIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const [activeViewId, setActiveViewId] = useState<string>('');
  const [xRay, setXRay] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [gridModalOpen, setGridModalOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [mobileFullscreenOpen, setMobileFullscreenOpen] = useState(false);

  const localizedProjects = useMemo(
    () => PROJECTS.map((p) => getLocalizedProject(p, lang)),
    [lang]
  );

  const project = localizedProjects[activeIndex] ?? localizedProjects[0];
  const heroStats = lang === 'ar' ? HERO_STATS_AR : HERO_STATS;
  const contrastText = getContrastTextColor(project.brandColor);

  const activeStageView =
    project.stageViews && project.stageViews.length > 0
      ? project.stageViews.find((v) => v.id === activeViewId) ?? project.stageViews[0]
      : undefined;
  const activeScreens = activeStageView ? activeStageView.screens : project.screens;

  // Read shareable project link (#project=roadik or ?project=roadik) on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hashMatch = window.location.hash.match(/^#project=([a-z0-9-]+)$/i);
    const paramId = new URLSearchParams(window.location.search).get('project');
    const targetId = hashMatch?.[1] ?? paramId;
    if (!targetId) return;
    const idx = PROJECTS.findIndex((p) => p.id === targetId);
    if (idx !== -1) {
      setActiveIndex(idx);
      setScreenIndex(0);
      setActiveViewId('');
    }
  }, []);

  const syncProjectHash = useCallback((projectId: string) => {
    if (typeof window === 'undefined') return;
    try {
      window.history.replaceState(null, '', `#project=${projectId}`);
    } catch {
      // ignore history errors
    }
  }, []);

  const selectProjectById = useCallback(
    (projectId: string) => {
      const idx = PROJECTS.findIndex((p) => p.id === projectId);
      if (idx === -1) return;
      setActiveIndex(idx);
      setScreenIndex(0);
      setActiveViewId('');
      setActiveHotspot(null);
      syncProjectHash(projectId);
    },
    [syncProjectHash]
  );

  const handleSelectFromGrid = useCallback(
    (projectId: string) => {
      selectProjectById(projectId);
      // On mobile, open full-screen viewer in place WITHOUT scrolling away from #projects
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setMobileFullscreenOpen(true);
        return;
      }
      const stageEl = document.getElementById('stage');
      if (stageEl) {
        stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [selectProjectById]
  );

  // Scoped keyboard shortcuts: ArrowLeft/Right, ArrowUp/Down, X, G, Escape
  useEffect(() => {
    const isStageInScope = (target: HTMLElement | null) => {
      const stageEl = document.getElementById('stage');
      if (!stageEl) return false;
      const rect = stageEl.getBoundingClientRect();
      const stageVisible = rect.bottom > 120 && rect.top < window.innerHeight - 120;
      if (!stageVisible) return false;
      if (
        target &&
        target !== document.body &&
        target !== document.documentElement &&
        !stageEl.contains(target)
      ) {
        const isInteractive = Boolean(
          target.closest('a, button, summary, [role="button"], [tabindex]')
        );
        if (isInteractive) return false;
      }
      return true;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'Escape') {
        if (mobileFullscreenOpen) {
          setMobileFullscreenOpen(false);
        } else if (gridModalOpen) {
          setGridModalOpen(false);
        } else if (detailsOpen) {
          setDetailsOpen(false);
        } else if (activeHotspot) {
          setActiveHotspot(null);
        } else if (xRay) {
          setXRay(false);
        }
        return;
      }

      if (gridModalOpen || detailsOpen) return;

      if (event.key.toLowerCase() === 'g') {
        event.preventDefault();
        setGridModalOpen((prev) => !prev);
        return;
      }

      if (!isStageInScope(target)) return;

      if (event.key.toLowerCase() === 'x') {
        event.preventDefault();
        setXRay((prev) => {
          if (prev) setActiveHotspot(null);
          return !prev;
        });
        return;
      }

      if (event.key === 'ArrowRight') {
        if (activeScreens.length > 1) {
          event.preventDefault();
          setActiveHotspot(null);
          setScreenIndex((prev) =>
            isRtl
              ? (prev - 1 + activeScreens.length) % activeScreens.length
              : (prev + 1) % activeScreens.length
          );
        }
      } else if (event.key === 'ArrowLeft') {
        if (activeScreens.length > 1) {
          event.preventDefault();
          setActiveHotspot(null);
          setScreenIndex((prev) =>
            isRtl
              ? (prev + 1) % activeScreens.length
              : (prev - 1 + activeScreens.length) % activeScreens.length
          );
        }
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveHotspot(null);
        setScreenIndex(0);
        setActiveViewId('');
        setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveHotspot(null);
        setScreenIndex(0);
        setActiveViewId('');
        setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeHotspot,
    activeScreens.length,
    detailsOpen,
    gridModalOpen,
    isRtl,
    mobileFullscreenOpen,
    xRay,
  ]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080B10] text-slate-100">
      {/* Dynamic Ambient Glow transitioning with active project brandColor */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 -z-10 h-[760px] bg-gradient-to-b opacity-80 blur-3xl transition-colors duration-700 ${project.glowClass}`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -top-40 right-[-10%] -z-10 h-[560px] w-[560px] rounded-full opacity-20 blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: project.brandColor }}
        aria-hidden="true"
      />

      {/* Floating Top Navbar + Mobile Floating Bottom Bar */}
      <Navbar accentColor={project.brandColor} />

      <main>
        {/* Split-Screen Hero & Interactive Morphing Stage */}
        <section
          id="stage"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-4 pt-[70px] sm:px-6 sm:pt-[72px] lg:pb-3"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* EDITORIAL IDENTITY COLUMN */}
            <div className="min-w-0 lg:col-span-5">
              {/* Vertical Portrait Card beside Identity Stack */}
              <div className="mb-3 flex items-center gap-3.5 sm:gap-5">
                <div className="relative h-32 w-[108px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#080B10] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-[165px] sm:w-[140px]">
                  <img
                    src="/assets/abdelrahman-yasser-studio-2x.webp"
                    srcSet="/assets/abdelrahman-yasser-studio-1x.webp 1x, /assets/abdelrahman-yasser-studio-2x.webp 2x, /assets/abdelrahman-yasser-studio-3x.webp 3x"
                    width={170}
                    height={200}
                    alt={PROFILE.name}
                    className="relative z-10 h-full w-full object-cover object-center"
                    draggable={false}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 bg-gradient-to-t from-[#080B10]/65 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
                    <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
                    <span className="truncate">{t.hero.availability}</span>
                  </span>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.hero.location}</span>
                  </p>
                  <h1 className="mt-1.5 font-display text-[26px] font-extrabold leading-[1.06] tracking-tight sm:text-[42px] xl:text-[46px]">
                    <span className="block text-white">{t.hero.firstName}</span>
                    <span
                      className="block transition-colors duration-700"
                      style={{ color: project.brandColor }}
                    >
                      {t.hero.lastName}
                    </span>
                  </h1>
                  <p
                    className="mt-1.5 text-[11px] font-semibold tracking-wide transition-colors duration-700 sm:text-xs"
                    style={{ color: project.brandColor }}
                  >
                    {t.hero.title}
                  </p>
                </div>
              </div>

              {/* Client-First Value Proposition */}
              <p className="mt-2.5 max-w-lg text-[14px] font-medium leading-relaxed text-slate-100 sm:text-[15px]">
                {t.hero.pitch}
              </p>
              <p className="mt-1.5 max-w-lg text-[12.5px] leading-relaxed text-slate-300">
                {t.hero.supportLine}
              </p>

              {/* Primary CTAs (44px tall on mobile) */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 sm:min-h-[40px] sm:text-sm"
                  style={{
                    backgroundColor: project.brandColor,
                    color: contrastText,
                  }}
                >
                  <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.seeWork}</span>
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.12] sm:min-h-[40px] sm:text-sm"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.downloadCv}</span>
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/25 sm:hidden"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.whatsapp}</span>
                </a>
              </div>

              {/* Social Links (44px tap targets on mobile) */}
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white sm:min-h-[34px] sm:rounded-lg sm:px-2.5 sm:text-[11px]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.linkedin}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white sm:min-h-[34px] sm:rounded-lg sm:px-2.5 sm:text-[11px]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.github}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white sm:min-h-[34px] sm:rounded-lg sm:px-2.5 sm:text-[11px]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.hero.email}</span>
                </a>
              </div>

              {/* Crisp 2x2 Mobile / 4x1 Desktop Verified KPI Strip */}
              <div className="mt-3.5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/10 sm:grid-cols-4">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#0F141D] px-3 py-2.5 text-start"
                  >
                    <p
                      dir="ltr"
                      className="font-display text-lg font-extrabold leading-tight text-white"
                    >
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-tight text-slate-300">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* DESKTOP MORPHING INTERACTIVE STAGE */}
            <div className="hidden min-w-0 md:block lg:col-span-7">
              <DeviceStage
                project={project}
                screenIndex={screenIndex}
                onScreenChange={setScreenIndex}
                activeViewId={activeStageView?.id}
                onSelectView={(viewId) => {
                  setActiveViewId(viewId);
                  setScreenIndex(0);
                  setActiveHotspot(null);
                }}
                xRay={xRay}
                onToggleXRay={() => {
                  setXRay((prev) => {
                    if (prev) setActiveHotspot(null);
                    return !prev;
                  });
                }}
                onOpenGrid={() => setGridModalOpen(true)}
                onExpandDetails={() => setDetailsOpen(true)}
                activeHotspot={activeHotspot}
                onSelectHotspot={setActiveHotspot}
              />
            </div>

            {/* MOBILE (< 768px): Inline Swipeable Stage + Full-Screen & Details Launchers */}
            <MobileInlinePreview
              project={project}
              projects={localizedProjects}
              activeViewId={activeStageView?.id}
              onSelectView={(viewId) => {
                setActiveViewId(viewId);
                setScreenIndex(0);
                setActiveHotspot(null);
              }}
              screenIndex={screenIndex}
              onScreenChange={setScreenIndex}
              onSelectProject={selectProjectById}
              onOpenFullscreen={() => setMobileFullscreenOpen(true)}
              onExpandDetails={() => setDetailsOpen(true)}
            />
          </div>

          {/* Desktop macOS-Style Floating Dock (7 Flagships + +6 More) */}
          <ProjectDock
            projects={localizedProjects}
            activeId={project.id}
            onSelect={selectProjectById}
          />
        </section>

        {/* Bento Grid View of All Shipped Projects */}
        <BentoGridSection
          projects={localizedProjects}
          activeId={project.id}
          onSelectProject={handleSelectFromGrid}
          modalOpen={gridModalOpen}
          onCloseModal={() => setGridModalOpen(false)}
        />

        {/* Experience, Education, Skills & Contact */}
        <ExperienceSkillsContact accentColor={project.brandColor} />
      </main>

      {/* Expand Details Vaul Drawer (Desktop & Mobile Details CTA) */}
      <ProjectDetailsDrawer
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        project={project}
        activeHotspot={activeHotspot}
      />

      {/* Mobile 100dvh Immersive App Mode with Vaul Snap Sheet */}
      <MobileStageModal
        open={mobileFullscreenOpen}
        onClose={() => setMobileFullscreenOpen(false)}
        projects={localizedProjects}
        project={project}
        onSelectProject={selectProjectById}
        activeViewId={activeStageView?.id}
        onSelectView={(viewId) => {
          setActiveViewId(viewId);
          setScreenIndex(0);
          setActiveHotspot(null);
        }}
        screenIndex={screenIndex}
        onScreenChange={setScreenIndex}
        xRay={xRay}
        onToggleXRay={() => {
          setXRay((prev) => {
            if (prev) setActiveHotspot(null);
            return !prev;
          });
        }}
        activeHotspot={activeHotspot}
        onSelectHotspot={setActiveHotspot}
      />
    </div>
  );
}
