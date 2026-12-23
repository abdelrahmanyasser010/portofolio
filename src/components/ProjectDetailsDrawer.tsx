'use client';

import React from 'react';
import { Drawer } from 'vaul';
import { CheckCircle2, Cpu, Layers, X } from 'lucide-react';
import type { Hotspot, Project } from '@/data/projects';
import { StoreBadgeLink } from './StoreBadgeLink';

interface ProjectDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  activeHotspot: Hotspot | null;
}

export function ProjectDetailsDrawer({
  open,
  onOpenChange,
  project,
  activeHotspot,
}: ProjectDetailsDrawerProps) {
  const allHotspots = project.stageViews
    ? project.stageViews.flatMap((v) => v.screens.flatMap((s) => s.hotspots))
    : project.screens.flatMap((s) => s.hotspots);
  const uniqueHotspots = allHotspots.filter(
    (spot, index, arr) =>
      arr.findIndex((item) => item.label === spot.label) === index
  );

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
        <Drawer.Content
          className="fixed inset-x-0 bottom-0 z-[55] mx-auto flex max-h-[88dvh] max-w-4xl flex-col rounded-t-3xl border border-white/15 bg-[#0C111B]/95 text-slate-100 shadow-[0_-24px_80px_rgba(0,0,0,0.8)] backdrop-blur-2xl outline-none"
          aria-label={`${project.name} Engineering Breakdown`}
        >
          <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-white/20" />

          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 pb-4 pt-4">
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: project.brandColor }}
                >
                  {project.category}
                </span>
                {project.distributionBadge && (
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-indigo-200">
                    {project.distributionBadge}
                  </span>
                )}
              </div>
              <Drawer.Title dir="auto" className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                {project.name}
              </Drawer.Title>
              <Drawer.Description className="mt-1 text-sm text-slate-300">
                {project.role}
              </Drawer.Description>
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close details drawer"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="space-y-5 md:col-span-7">
                {activeHotspot && (
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: `${project.brandColor}55`,
                      backgroundColor: `${project.brandColor}12`,
                    }}
                  >
                    <p
                      className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: project.brandColor }}
                    >
                      <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                      Active X-Ray Node · {activeHotspot.shortTag}
                    </p>
                    <h4 className="mt-1 font-display text-base font-bold text-white">
                      {activeHotspot.label}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      {activeHotspot.detail}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Product Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {project.summary}
                  </p>
                </div>

                {project.myContribution && project.myContribution.length > 0 && (
                  <div>
                    <h4 className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        style={{ color: project.brandColor }}
                        aria-hidden="true"
                      />
                      My Contribution
                    </h4>
                    <ul className="space-y-2">
                      {project.myContribution.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs leading-relaxed text-slate-100 sm:text-[13px]"
                          style={{
                            borderColor: `${project.brandColor}30`,
                            backgroundColor: `${project.brandColor}0D`,
                          }}
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.brandColor }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Engineering & Architecture Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.architectureNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs leading-relaxed text-slate-200 sm:text-[13px]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: project.brandColor }}
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-5 md:col-span-5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {m.label}
                      </p>
                      <p
                        className="mt-0.5 font-display text-base font-bold"
                        style={{ color: project.brandColor }}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                {uniqueHotspots.length > 0 && (
                  <div>
                    <h4 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      X-Ray Components ({uniqueHotspots.length})
                    </h4>
                    <div className="space-y-2">
                      {uniqueHotspots.map((spot) => (
                        <div
                          key={spot.id}
                          className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                        >
                          <p className="text-xs font-semibold text-white">
                            {spot.label}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {spot.shortTag}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Stack & Tools
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {project.links.map((link) => (
                    <StoreBadgeLink
                      key={link.url}
                      link={link}
                      accentColor={project.brandColor}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
