'use client';

import React from 'react';
import { ExternalLink, Globe, Monitor, Play, Smartphone } from 'lucide-react';
import type { ProjectLink } from '@/data/projects';

interface StoreBadgeLinkProps {
  link: ProjectLink;
  compact?: boolean;
  accentColor?: string;
}

export function StoreBadgeLink({
  link,
  compact = false,
  accentColor,
}: StoreBadgeLinkProps) {
  const Icon =
    link.kind === 'play'
      ? Play
      : link.kind === 'apple'
      ? Smartphone
      : link.kind === 'microsoft'
      ? Monitor
      : Globe;

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] font-medium text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.1] ${
        compact ? 'min-h-[36px] px-3 py-1.5 text-xs' : 'min-h-[44px] px-3.5 py-2 text-xs sm:min-h-[38px] sm:text-[13px]'
      }`}
      style={
        accentColor
          ? ({
              ['--hover-glow' as string]: accentColor,
            } as React.CSSProperties)
          : undefined
      }
    >
      <Icon
        className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-colors group-hover:text-white"
        aria-hidden="true"
      />
      <span>{link.label}</span>
      <ExternalLink
        className="h-3 w-3 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-200"
        aria-hidden="true"
      />
    </a>
  );
}
