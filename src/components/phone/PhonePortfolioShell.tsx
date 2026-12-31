'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Grid2X2, Home, Layers, User } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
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

export function MobilePhoneOS() {
  const { lang } = useLanguage();
  const t = PHONE_TEXT[lang];

  const [route, setRoute] = useState<PhoneRoute>({ view: 'home' });
  const scrollRef = useRef<HTMLDivElement>(null);

  const resetScrollTop = useCallback(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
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

  const navigate = useCallback(
    (nextRoute: PhoneRoute) => {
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
    },
    [resetScrollTop]
  );

  // Ensure every route switch lands cleanly at the top of the new screen
  useEffect(() => {
    resetScrollTop();
    const raf = window.requestAnimationFrame(() => resetScrollTop());
    const afterTransition = window.setTimeout(() => resetScrollTop(), 220);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(afterTransition);
    };
  }, [route, resetScrollTop]);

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

  const isProjectView = route.view === 'project';

  return (
    <main className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#080B10] text-slate-100">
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

      {/* Screen Body (Full-height locked for Project View; scrollable for others) */}
      <div
        ref={scrollRef}
        className={`no-scrollbar relative min-h-0 flex-1 ${
          isProjectView
            ? 'overflow-hidden'
            : 'overflow-y-auto overflow-x-hidden'
        }`}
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
              isProjectView
                ? { opacity: 0, scale: 0.96 }
                : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              isProjectView
                ? { opacity: 0, scale: 0.98 }
                : { opacity: 0, y: -4 }
            }
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={isProjectView ? 'h-full' : 'min-h-full'}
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

      {/* Fixed 4-Tab Bottom Phone Navigation Bar (hidden in Project View to prevent stacked bars) */}
      {!isProjectView && (
        <nav
          aria-label="Phone Navigation"
          className="shrink-0 border-t border-white/10 bg-[#0A0E16]/95 px-2 pb-1.5 pt-1 backdrop-blur-xl"
          style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
        >
          <div className="grid grid-cols-4 gap-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = route.view === tab.id;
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
        </nav>
      )}
    </main>
  );
}
