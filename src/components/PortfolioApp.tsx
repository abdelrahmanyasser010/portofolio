'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Download,
  Github,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  HERO_STATS,
  PROFILE,
  PROJECTS,
  type Hotspot,
} from '@/data/projects';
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const [activeViewId, setActiveViewId] = useState<string>('');
  const [xRay, setXRay] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [gridModalOpen, setGridModalOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [mobileFullscreenOpen, setMobileFullscreenOpen] = useState(false);

  const project = PROJECTS[activeIndex];
  const activeStageView =
    project.stageViews && project.stageViews.length > 0
      ? project.stageViews.find((v) => v.id === activeViewId) ?? project.stageViews[0]
      : undefined;
  const activeScreens = activeStageView ? activeStageView.screens : project.screens;

  const selectProjectById = useCallback((projectId: string) => {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    setActiveIndex(idx);
    setScreenIndex(0);
    setActiveViewId('');
    setActiveHotspot(null);
  }, []);

  const handleSelectFromGrid = useCallback(
    (projectId: string) => {
      selectProjectById(projectId);
      const stageEl = document.getElementById('stage');
      if (stageEl) {
        stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // On narrow mobile screens, open native 100dvh mode directly
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setMobileFullscreenOpen(true);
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
      // Do not hijack keys when another interactive control outside #stage is focused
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
          setScreenIndex((prev) => (prev + 1) % activeScreens.length);
        }
      } else if (event.key === 'ArrowLeft') {
        if (activeScreens.length > 1) {
          event.preventDefault();
          setActiveHotspot(null);
          setScreenIndex(
            (prev) => (prev - 1 + activeScreens.length) % activeScreens.length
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

      {/* Floating Top Navbar (outside stage) */}
      <Navbar accentColor={project.brandColor} />

      <main>
      {/* Split-Screen Hero & Interactive Morphing Stage */}
        <section
          id="stage"
          className="mx-auto max-w-7xl px-4 pb-4 pt-[62px] sm:px-6 sm:pt-[64px] lg:pb-3"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Editorial Identity */}
            <div className="min-w-0 lg:col-span-5">
              {/* Vertical Portrait Card beside Full Identity Stack */}
              <div className="mb-3 flex items-center gap-4 sm:gap-5">
                <div className="relative h-36 w-[122px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#080B10] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-[165px] sm:w-[140px]">
                  <img
                    src="/assets/abdelrahman-yasser-studio-2x.webp"
                    srcSet="/assets/abdelrahman-yasser-studio-1x.webp 1x, /assets/abdelrahman-yasser-studio-2x.webp 2x, /assets/abdelrahman-yasser-studio-3x.webp 3x"
                    width={170}
                    height={200}
                    alt={PROFILE.name}
                    className="relative z-10 h-full w-full object-cover object-center"
                    draggable={false}
                  />
                  {/* Very subtle bottom blend into #080B10 */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 bg-gradient-to-t from-[#080B10]/65 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Open to Opportunities
                  </span>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </p>
                  {/* Two-Tone Stacked Name (never clipped) */}
                  <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.03] tracking-tight sm:text-[42px] xl:text-[46px]">
                    <span className="block text-white">Abdelrahman</span>
                    <span
                      className="block transition-colors duration-700"
                      style={{ color: project.brandColor }}
                    >
                      Yasser.
                    </span>
                  </h1>
                  <p
                    className="mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700 sm:text-xs"
                    style={{ color: project.brandColor }}
                  >
                    {PROFILE.title}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-slate-300 sm:text-[14px]">
                {PROFILE.pitch}
              </p>

              {/* Primary CTAs */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-[#080B10] shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
                  style={{ backgroundColor: project.brandColor }}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.1] sm:text-sm"
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View All Projects</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-3 w-3" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Github className="h-3 w-3" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>

              {/* Slim Single-Row Verified KPI Strip */}
              <div className="mt-3 grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0F141D]/65 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="px-3 py-2.5 text-left"
                  >
                    <p className="font-display text-lg font-extrabold leading-tight text-white">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-tight text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Desktop Morphing Interactive Stage */}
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

            {/* MOBILE (< 768px): Frameless Native Preview + 100dvh App Mode Launcher */}
            <MobileInlinePreview
              project={project}
              projects={PROJECTS}
              onSelectProject={selectProjectById}
              onOpenFullscreen={() => setMobileFullscreenOpen(true)}
            />
          </div>

          {/* Desktop macOS-Style Floating Dock (7 Flagships + +6 More) */}
          <ProjectDock
            projects={PROJECTS}
            activeId={project.id}
            onSelect={selectProjectById}
          />
        </section>

        {/* Bento Grid View of All Shipped Projects */}
        <BentoGridSection
          projects={PROJECTS}
          activeId={project.id}
          onSelectProject={handleSelectFromGrid}
          modalOpen={gridModalOpen}
          onCloseModal={() => setGridModalOpen(false)}
        />

        {/* Experience, Education, Skills & Contact */}
        <ExperienceSkillsContact accentColor={project.brandColor} />
      </main>

      {/* Desktop Expand Details Vaul Drawer */}
      <ProjectDetailsDrawer
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        project={project}
        activeHotspot={activeHotspot}
      />

      {/* Mobile 100dvh Immersive App Mode with Vaul 28%/72% Snap Sheet */}
      <MobileStageModal
        open={mobileFullscreenOpen}
        onClose={() => setMobileFullscreenOpen(false)}
        projects={PROJECTS}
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