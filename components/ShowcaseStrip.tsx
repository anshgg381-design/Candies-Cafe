'use client';

import React from 'react';
import Image from 'next/image';
import { Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_PHOTOS } from '@/lib/cafe-data';

interface ShowcaseStripProps {
  onOpenGiftModal: () => void;
}

export default function ShowcaseStrip({ onOpenGiftModal }: ShowcaseStripProps) {
  return (
    <section className="relative bg-[#F2F2F2] text-[#67242B] pt-10 pb-20 sm:pb-28 overflow-hidden">
      {/* Centered Editorial Heading ("Elke dag een reden om langs te komen") */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[920px] px-6 text-center"
      >
        <h2 className="font-serif font-normal tracking-[-0.03em] leading-[0.88] text-[clamp(3rem,6.5vw,6rem)] text-[#67242B] text-balance">
          Every day a reason
          <span className="block">
            to <em className="font-serif italic text-[#FC3845]">stop by</em>
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-[540px] text-[13px] sm:text-[14px] font-medium uppercase leading-[1.4] tracking-[0.01em] text-[#67242B]/90">
          SHADED TERRACES, ECLECTIC LANTERNS, AND COUNTERS PACKED WITH CUPCAKES, QUICHES, AND COLD
          COFFEE. THIS IS WHAT MAKES CANDIES A BANDRA RITUAL.
        </p>
      </motion.div>

      {/* Tilted Horizontal Photo Strip + Coral-Red Gift Box Card (exact signature motif from rumbekeplatse.be) */}
      <div className="mt-14 sm:mt-16 w-full overflow-hidden py-8">
        <div className="animate-gallery-drift flex items-center gap-6 sm:gap-8 px-4">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              className="flex items-center gap-6 sm:gap-8 shrink-0"
              aria-hidden={loopIndex === 1}
            >
              {/* Signature Tilted Coral-Red Interactive Gift Card (mirroring "Cadeaubon kopen") */}
              <button
                type="button"
                onClick={onOpenGiftModal}
                tabIndex={loopIndex === 1 ? -1 : 0}
                style={{ transform: 'rotate(-3.5deg)' }}
                className="group relative flex flex-col justify-end text-left w-[270px] sm:w-[320px] md:w-[345px] aspect-[3/4] rounded-[24px] bg-[#FC3845] text-[#F2F2F2] p-7 sm:p-8 shadow-lg transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67242B] cursor-pointer shrink-0"
              >
                <div className="mb-auto flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                    <Gift className="h-6 w-6 text-[#F2F2F2]" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F2F2F2]/85">
                    BAKERY BOXES
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-[38px] sm:text-[42px] leading-[0.95] tracking-[-0.02em] text-[#F2F2F2]">
                    Gift a Candies treat
                  </h3>
                  <p className="mt-3 text-[12px] sm:text-[13px] font-medium uppercase leading-[1.35] text-[#F2F2F2]/90">
                    NOT SURE WHAT TO BRING TO A BANDRA HANGOUT? RESERVE A BOX OF DECORATED CUPCAKES
                    OR A COUNTER VOUCHER.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] underline underline-offset-4 group-hover:translate-x-1 transition-transform">
                    Reserve a gift box →
                  </span>
                </div>
              </button>

              {/* Real Candies at Bandra Reclamation Tilted Portrait Cards */}
              {GALLERY_PHOTOS.map((photo) => (
                <figure
                  key={`${loopIndex}-${photo.id}`}
                  style={{ transform: `rotate(${photo.tilt}deg)` }}
                  className="group relative w-[270px] sm:w-[320px] md:w-[345px] aspect-[3/4] rounded-[24px] overflow-hidden shadow-lg bg-[#67242B]/10 transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 shrink-0"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 270px, 345px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#361116]/85 via-[#361116]/35 to-transparent p-5 pt-14">
                    <figcaption className="text-xs font-semibold uppercase tracking-[0.06em] text-[#F2F2F2]">
                      {photo.caption}
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
