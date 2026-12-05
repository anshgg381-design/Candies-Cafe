'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { LOADER_FOOD_IMAGES } from '@/lib/cafe-data';
import { getNextBouncingFoodIndex } from '@/lib/cafe-logic';
import { CandiesEmblem } from './CafeIllustrations';

export default function BouncingFoodLoader() {
  const [visible, setVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shouldSkip =
      params.get('autostart') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (shouldSkip) {
      const immediate = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(immediate);
    }

    // Dismiss automatically after ~4 full bounces (2.56s)
    const dismissTimer = setTimeout(() => {
      setVisible(false);
    }, 2650);

    return () => {
      clearTimeout(dismissTimer);
    };
  }, []);

  const currentFood = LOADER_FOOD_IMAGES[activeIndex] ?? LOADER_FOOD_IMAGES[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="candies-bouncing-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading Candies at Bandra Reclamation"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#67242B] text-[#F2F2F2] px-6 select-none"
        >
          {/* Top Emblem */}
          <div className="mb-12">
            <CandiesEmblem variant="light" className="h-14 sm:h-16 w-auto" />
          </div>

          {/* Bouncing Circular Food Medallion Stage (recreating the attached Lottie GIF physics) */}
          <div className="relative flex h-44 w-44 flex-col items-center justify-end">
            {/* Bouncing Circular Food Disc */}
            <div
              onAnimationIteration={() =>
                setActiveIndex((prev) =>
                  getNextBouncingFoodIndex(prev, LOADER_FOOD_IMAGES.length)
                )
              }
              className="animate-food-bounce relative z-10 h-24 w-24 sm:h-28 sm:w-28 rounded-full p-[4px] shadow-[0_14px_30px_rgba(0,0,0,0.32)]"
              style={{ backgroundColor: currentFood.ringColor }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#FFFFFF] bg-[#571D23]">
                {LOADER_FOOD_IMAGES.map((food, idx) => (
                  <Image
                    key={food.id}
                    src={food.src}
                    alt={food.label}
                    fill
                    priority
                    sizes="112px"
                    referrerPolicy="no-referrer"
                    className={`object-cover transition-opacity duration-75 ${
                      idx === activeIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Ground Contact Shadow (inversely scales with bounce height) */}
            <div
              aria-hidden="true"
              className="animate-food-shadow mt-2 h-3.5 w-20 sm:w-24 rounded-full bg-[#24090C] blur-[3px]"
            />
          </div>

          {/* Current Bouncing Bite Label */}
          <div className="mt-7 text-center">
            <p className="font-serif text-3xl sm:text-4xl tracking-[-0.01em] text-[#F2F2F2]">
              {currentFood.label}
            </p>
            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8D538]">
              BANDRA RECLAMATION · FRESH FROM 8:30 AM
            </p>
          </div>

          {/* Bounce Step Indicators */}
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            {LOADER_FOOD_IMAGES.map((food, idx) => (
              <span
                key={food.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeIndex ? 'w-6 bg-[#FC3845]' : 'w-1.5 bg-[#F2F2F2]/30'
                }`}
              />
            ))}
          </div>

          {/* Accessible Instant Skip */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-10 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2F2F2]/65 hover:text-[#E8D538] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D538]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
