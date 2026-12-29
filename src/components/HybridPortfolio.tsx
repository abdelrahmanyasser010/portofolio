'use client';

import React, { useEffect, useState } from 'react';
import { PortfolioApp } from './PortfolioApp';
import { MobilePhoneOS } from './phone/PhonePortfolioShell';

type ViewportMode = 'ssr' | 'mobile' | 'desktop';

export function HybridPortfolio() {
  const [mode, setMode] = useState<ViewportMode>('ssr');

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      setMode(mq.matches ? 'mobile' : 'desktop');
    };
    sync();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, []);

  if (mode === 'mobile') {
    return <MobilePhoneOS />;
  }

  if (mode === 'desktop') {
    return <PortfolioApp />;
  }

  // SSR / pre-hydration: hidden on <768px so mobile never flashes V2,
  // immediately visible on Desktop >=768px and fully indexable for SEO crawlers.
  return (
    <div className="min-h-screen bg-[#080B10]">
      <div className="hidden md:block">
        <PortfolioApp />
      </div>
    </div>
  );
}
