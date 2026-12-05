'use client';

import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '@/lib/cafe-data';
import { getMumbaiOpenStatus, OpenStatus } from '@/lib/cafe-logic';
import {
  BotanicalLeafSketch,
  ClubSandwichSketch,
  CupcakeSketch,
  IcedCoffeeSketch,
  QuicheSliceSketch,
} from './CafeIllustrations';

interface HeroSectionProps {
  onOpenFindUs: () => void;
}

export default function HeroSection({ onOpenFindUs }: HeroSectionProps) {
  const [openStatus, setOpenStatus] = useState<OpenStatus>({
    state: 'open',
    badgeLabel: 'OPEN NOW',
    tickerText: 'OPEN DAILY FROM 8:30 AM · FRESH CUPCAKES, QUICHES & TERRACE SEATING',
    shortLabel: 'Opens 8:30 AM',
    todayHours: '8:30 AM – 10:00 PM',
    detailLabel: 'Open until 10:00 PM',
    istTimeFormatted: 'Mumbai IST',
  });

  useEffect(() => {
    const sync = () => setOpenStatus(getMumbaiOpenStatus(new Date()));
    const initialTimer = setTimeout(sync, 0);
    const interval = setInterval(sync, 30_000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const statusTone =
    openStatus.state === 'open'
      ? {
          barBorder: 'border-[#4ADE80]/35',
          badgeBg: 'bg-[#166534]/50 text-[#86EFAC]',
          accentText: 'text-[#86EFAC]',
        }
      : openStatus.state === 'closing-soon'
        ? {
            barBorder: 'border-[#E8D538]/45',
            badgeBg: 'bg-[#E8D538]/20 text-[#E8D538]',
            accentText: 'text-[#E8D538]',
          }
        : {
            barBorder: 'border-[#FC3845]/45',
            badgeBg: 'bg-[#FC3845]/20 text-[#FF8C94]',
            accentText: 'text-[#FF8C94]',
          };
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#67242B] text-[#F2F2F2] min-h-[calc(100vh-118px)] flex flex-col justify-between pt-8 pb-10 sm:pb-12 px-6 sm:px-10 lg:px-14"
    >
      {/* Floating Hand-Drawn Cafe Illustrations (mirroring rumbekeplatse.be's orbiting doodles) */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
        aria-hidden="true"
      >
        {/* Top-left yellow quiche slice */}
        <div
          className="animate-float absolute left-[16%] sm:left-[20%] top-[10%] sm:top-[13%] opacity-95"
          style={{ ['--float-rot' as string]: '-14deg' }}
        >
          <QuicheSliceSketch className="w-24 sm:w-32 md:w-36 h-auto" color="#E8D538" />
        </div>

        {/* Top-right yellow leaf */}
        <div
          className="animate-float-delayed absolute right-[12%] sm:right-[22%] top-[4%] sm:top-[7%] opacity-90"
          style={{ ['--float-rot' as string]: '18deg' }}
        >
          <BotanicalLeafSketch className="w-16 sm:w-20 md:w-24 h-auto" color="#E8D538" />
        </div>

        {/* Mid-left coral-red cupcake — tucked beside headline on mobile so body copy stays 100% legible */}
        <div
          className="animate-float-slow absolute -left-5 top-[21%] sm:left-[2%] sm:top-[38%] opacity-90 sm:opacity-95"
          style={{ ['--float-rot' as string]: '-22deg' }}
        >
          <CupcakeSketch className="w-16 sm:w-28 md:w-32 h-auto" color="#FC3845" />
        </div>

        {/* Center-right small yellow cupcake playfully grazing the italic subtitle */}
        <div
          className="animate-float absolute right-[24%] lg:right-[28%] top-[47%] hidden sm:block opacity-90"
          style={{ ['--float-rot' as string]: '16deg' }}
        >
          <CupcakeSketch className="w-12 md:w-14 h-auto" color="#E8D538" />
        </div>

        {/* Lower-left tiny yellow quiche */}
        <div
          className="animate-float-delayed absolute left-[14%] sm:left-[18%] bottom-[29%] opacity-80 hidden md:block"
          style={{ ['--float-rot' as string]: '28deg' }}
        >
          <QuicheSliceSketch className="w-14 h-auto" color="#E8D538" />
        </div>

        {/* Mid-lower-right large yellow leaf */}
        <div
          className="animate-float-slow absolute right-[4%] sm:right-[14%] bottom-[22%] sm:bottom-[20%] opacity-95"
          style={{ ['--float-rot' as string]: '-12deg' }}
        >
          <BotanicalLeafSketch className="w-20 sm:w-28 md:w-36 h-auto" color="#E8D538" />
        </div>

        {/* Bottom-right coral-red club sandwich peeking near corner (just like reference burger) */}
        <div
          className="animate-float absolute -right-4 sm:right-[-1%] bottom-[-18px] sm:bottom-[-10px] opacity-90"
          style={{ ['--float-rot' as string]: '14deg' }}
        >
          <ClubSandwichSketch className="w-28 sm:w-36 md:w-44 h-auto" color="#FC3845" />
        </div>

        {/* Subtle coral iced coffee on small screens / right edge */}
        <div
          className="animate-float-delayed absolute right-[8%] top-[24%] hidden lg:block opacity-75"
          style={{ ['--float-rot' as string]: '12deg' }}
        >
          <IcedCoffeeSketch className="w-16 h-auto" color="#FC3845" />
        </div>
      </div>

      {/* Center Display Composition */}
      <div className="relative z-10 mx-auto my-auto flex max-w-[1160px] flex-col items-center text-center py-8 sm:py-12">
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(3.6rem,9.8vw,8.75rem)] text-balance"
        >
          <span className="block text-[#F2F2F2]">Candies Bandra</span>
          <em className="block font-serif italic text-[#FC3845] mt-1">always fresh</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 max-w-[500px] text-[13px] sm:text-[15px] font-medium uppercase leading-[1.35] tracking-[-0.01em] text-[#F2F2F2]/95"
        >
          BOHEMIAN TERRACES, LUSH PLANTERS, AND FRESH COUNTER BAKES EVERY MORNING. DROP BY BANDRA
          RECLAMATION FOR SANDWICHES, QUICHES, AND COLORFUL CUPCAKES.
        </motion.p>

        {/* Live Open / Closed Status Bar (syncs automatically with Mumbai IST cafe hours) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          data-testid="hero-open-status-bar"
          data-status={openStatus.state}
          role="status"
          aria-live="polite"
          className={`mt-7 sm:mt-8 w-full max-w-[660px] rounded-2xl sm:rounded-full bg-[#531B21]/92 border ${statusTone.barBorder} px-4 sm:px-6 py-3 shadow-[0_10px_28px_rgba(32,8,11,0.28)]`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-[11px] sm:text-[12px] uppercase tracking-[0.06em]">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold ${statusTone.badgeBg}`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{openStatus.badgeLabel}</span>
              </span>
              <span className="font-semibold text-[#F2F2F2]">{openStatus.detailLabel}</span>
            </div>

            <div className="flex items-center gap-2.5 text-[#F2F2F2]/75 tabular-nums">
              <span>TODAY: {openStatus.todayHours}</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span className={`font-bold ${statusTone.accentText}`}>
                {openStatus.istTimeFormatted}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Anchor Row (3 zones matching rumbekeplatse.be: Address | 2 Oval CTAs | Rating/Est.) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-[1380px] grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-8 md:gap-6 pt-4"
      >
        {/* Left: Location Address */}
        <div className="order-2 md:order-1 flex justify-between md:block text-left text-[12px] sm:text-[13px] leading-[1.35] tracking-[0.01em] uppercase">
          <div>
            <p className="font-bold text-[#F2F2F2]">ONGC COMPLEX,</p>
            <p className="font-normal text-[#F2F2F2]/85">BANDRA RECLAMATION, MUMBAI</p>
          </div>
          {/* Mobile right-aligned companion stamp */}
          <div className="md:hidden text-right">
            <p className="font-bold text-[#F2F2F2] tabular-nums">4.2 ★ GOOGLE</p>
            <p className="text-[#F2F2F2]/85 tabular-nums">3,587 REVIEWS</p>
          </div>
        </div>

        {/* Center: Signature Wide Geometric Oval Buttons */}
        <div className="order-1 md:order-2 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-center gap-3.5 sm:gap-4">
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-w-[210px] items-center justify-center rounded-[50%] border border-[#FC3845] px-8 py-5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#FC3845] transition-all duration-200 hover:bg-[#FC3845] hover:text-[#F2F2F2] hover:scale-[1.03] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
          >
            GET DIRECTIONS
          </a>

          <a
            href="#menu"
            className="group inline-flex min-w-[210px] items-center justify-center rounded-[50%] bg-[#F2F2F2] border border-[#F2F2F2] px-8 py-5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#67242B] transition-all duration-200 hover:bg-[#FC3845] hover:border-[#FC3845] hover:text-[#F2F2F2] hover:scale-[1.03] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
          >
            VIEW THE MENU
          </a>

          <button
            type="button"
            onClick={onOpenFindUs}
            className="group inline-flex min-w-[210px] items-center justify-center rounded-[50%] border border-[#E8D538] px-8 py-5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#E8D538] transition-all duration-200 hover:bg-[#E8D538] hover:text-[#67242B] hover:scale-[1.03] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
          >
            FIND US ON
          </button>
        </div>

        {/* Right: Rating & Heritage Stamp (Desktop) */}
        <div className="hidden md:block order-3 text-right text-[13px] leading-[1.35] uppercase">
          <p className="font-bold text-[#F2F2F2] tabular-nums">4.2 ★ · 3,587 REVIEWS</p>
          <p className="text-[#F2F2F2]/85">OPENS 8:30 AM · ₹200–800</p>
        </div>
      </motion.div>
    </section>
  );
}
