'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '@/lib/cafe-data';
import { getMumbaiOpenStatus, OpenStatus } from '@/lib/cafe-logic';
import { CandiesEmblem } from './CafeIllustrations';

interface TopMarqueeAndNavProps {
  onOpenFindUs: () => void;
}

export default function TopMarqueeAndNav({ onOpenFindUs }: TopMarqueeAndNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState<OpenStatus>({
    state: 'open',
    badgeLabel: 'OPEN NOW',
    tickerText: 'OPEN DAILY FROM 8:30 AM · FRESH CUPCAKES, QUICHES & TERRACE SEATING',
    shortLabel: 'Opens 8:30 AM',
    todayHours: '8:30 AM – 10:00 PM',
    detailLabel: 'Open until 10:00 PM',
    istTimeFormatted: 'Mumbai IST',
  });

  useEffect(() => {
    const syncStatus = () => setStatus(getMumbaiOpenStatus(new Date()));
    const initialTimer = setTimeout(syncStatus, 0);
    const interval = setInterval(syncStatus, 60_000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const marqueeItems = Array.from({ length: 10 }, (_, idx) => idx);

  const navItems = [
    { label: 'ABOUT US,', href: '#about', external: false },
    { label: 'GALLERY,', href: '#gallery', external: false },
    { label: 'MENU,', href: '#menu', external: false },
    { label: 'CONTACT,', href: '#contact', external: false },
  ];

  return (
    <header className="relative z-40 w-full">
      {/* Top Mustard-Yellow Continuous Marquee Strip (matching rumbekeplatse.be) */}
      <div
        className="w-full overflow-hidden bg-[#E8D538] text-[#1A1314] py-2 border-b border-[#67242B]/15"
        role="region"
        aria-label="Opening hours announcement"
      >
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
              {marqueeItems.map((i) => (
                <span
                  key={`${dup}-${i}`}
                  className="inline-flex items-center text-[11px] sm:text-xs font-bold tracking-[0.06em] uppercase"
                >
                  <span className="px-5">{status.tickerText}</span>
                  <span className="opacity-60" aria-hidden="true">
                    -
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main Header Row sitting seamlessly over the burgundy hero */}
      <div className="w-full bg-[#67242B]">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-14 pt-6 pb-2">
          <a
            href="#top"
            aria-label="Candies at Bandra Reclamation Home"
            className="shrink-0 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
          >
            <CandiesEmblem variant="light" className="h-14 sm:h-16 w-auto" />
          </a>

          {/* Desktop Horizontal Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium tracking-[0.02em] text-[#FC3845] transition-colors duration-200 hover:text-[#F2F2F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenFindUs}
              className="rounded-full border border-[#E8D538] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.05em] text-[#E8D538] transition-colors duration-200 hover:bg-[#E8D538] hover:text-[#67242B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
            >
              FIND US ON
            </button>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-[#F2F2F2] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D538]"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden absolute left-0 right-0 top-full z-50 bg-[#571D23] border-b border-white/10 shadow-xl px-6 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-serif text-[#F2F2F2] hover:text-[#FC3845] transition-colors py-1"
                >
                  {item.label.replace(',', '')}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenFindUs();
                }}
                className="mt-1 self-start rounded-full border border-[#E8D538] px-5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#E8D538] hover:bg-[#E8D538] hover:text-[#67242B] transition-colors cursor-pointer"
              >
                FIND US ON
              </button>
              <p className="pt-3 border-t border-white/15 text-xs tracking-wide uppercase text-[#F2F2F2]/75">
                {BUSINESS_INFO.addressLine1} · {status.shortLabel}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
