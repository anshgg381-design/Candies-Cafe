'use client';

import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '@/lib/cafe-data';
import {
  BotanicalLeafSketch,
  ClubSandwichSketch,
  CornerFlourish,
  CupcakeSketch,
} from './CafeIllustrations';

export default function RedCtaBanner() {
  return (
    <section className="relative overflow-hidden bg-[#FC3845] text-[#FFFFFF] py-28 sm:py-36 lg:py-44 px-6 sm:px-10">
      {/* Four Corner Botanical Ornamental Flourishes (exact match to rumbekeplatse.be) */}
      <div className="absolute left-5 top-5 sm:left-10 sm:top-10">
        <CornerFlourish position="tl" color="#67242B" />
      </div>
      <div className="absolute right-5 top-5 sm:right-10 sm:top-10">
        <CornerFlourish position="tr" color="#67242B" />
      </div>
      <div className="absolute left-5 bottom-5 sm:left-10 sm:bottom-10">
        <CornerFlourish position="bl" color="#67242B" />
      </div>
      <div className="absolute right-5 bottom-5 sm:right-10 sm:bottom-10">
        <CornerFlourish position="br" color="#67242B" />
      </div>

      {/* Center Display Statement + Burgundy Doodles + Twin Oval CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-[960px] flex flex-col items-center text-center"
      >
        {/* Playful Burgundy Line-Art Sketches framing the headline */}
        <div
          className="pointer-events-none hidden sm:block absolute -top-12 left-[52%] -translate-x-1/2 opacity-85"
          aria-hidden="true"
        >
          <BotanicalLeafSketch className="w-20 h-20 rotate-12" color="#67242B" />
        </div>
        <div
          className="pointer-events-none hidden md:block absolute left-[6%] bottom-2 opacity-85"
          aria-hidden="true"
        >
          <ClubSandwichSketch className="w-24 h-20 -rotate-12" color="#67242B" />
        </div>
        <div
          className="pointer-events-none hidden md:block absolute right-[6%] top-[42%] opacity-85"
          aria-hidden="true"
        >
          <CupcakeSketch className="w-20 h-20 rotate-12" color="#67242B" />
        </div>

        <h2 className="font-serif font-normal tracking-[-0.03em] leading-[0.88] text-[clamp(3rem,7.2vw,6.25rem)] text-[#FFFFFF] text-balance">
          Here we bake
          <span className="block">
            <em className="font-serif italic">tradition</em> with time and love
          </span>
        </h2>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[235px] sm:min-w-[255px] items-center justify-center rounded-[50%] border border-[#67242B] px-10 py-6 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#67242B] transition-all duration-200 hover:bg-[#67242B] hover:text-[#F2F2F2] hover:scale-[1.03] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            GET DIRECTIONS
          </a>

          <a
            href="#menu"
            className="inline-flex min-w-[235px] sm:min-w-[255px] items-center justify-center rounded-[50%] border border-[#FFFFFF] px-10 py-6 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#FFFFFF] transition-all duration-200 hover:bg-[#FFFFFF] hover:text-[#FC3845] hover:scale-[1.03] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67242B]"
          >
            VIEW THE MENU
          </a>
        </div>
      </motion.div>
    </section>
  );
}
