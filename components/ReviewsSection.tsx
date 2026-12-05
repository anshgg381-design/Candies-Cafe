'use client';

import React, { useRef } from 'react';
import { Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BUSINESS_INFO, GUEST_REVIEWS } from '@/lib/cafe-data';
import { CandiesEmblem } from './CafeIllustrations';

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Matches rumbekeplatse.be ScrollTrigger scrub: odd cards rotate 0 -> -6deg, even cards 0 -> +6deg
  const oddRotation = useTransform(scrollYProgress, [0.1, 0.9], [0, -5.5]);
  const evenRotation = useTransform(scrollYProgress, [0.1, 0.9], [0, 5.5]);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative bg-[#F2F2F2] text-[#67242B] py-24 sm:py-32 px-6 sm:px-10"
    >
      <div className="mx-auto max-w-[1160px] relative">
        {/* Sticky Giant Centered "Reviews" Anchor (cards glide over it just like rumbekeplatse.be) */}
        <div className="sticky top-[34vh] z-0 flex flex-col items-center justify-center text-center pointer-events-none select-none pb-12">
          <div className="inline-flex items-center gap-4 sm:gap-6">
            <CandiesEmblem variant="dark" className="h-14 sm:h-20 w-auto hidden sm:inline-flex" />
            <h2 className="font-serif font-normal text-[#FC3845] tracking-[-0.03em] leading-[0.85] text-[clamp(4.2rem,11vw,9.5rem)]">
              Reviews
            </h2>
          </div>
          <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-[#67242B]/70 tabular-nums">
            {BUSINESS_INFO.rating} ★ ON GOOGLE · {BUSINESS_INFO.reviewCount} REVIEWS
          </p>
        </div>

        {/* Staggered Frosted White Review Cards Scrolling Over the Sticky Title */}
        <div className="relative z-10 mt-12 sm:mt-16 flex flex-col gap-16 sm:gap-24 pb-16">
          {GUEST_REVIEWS.map((review, index) => {
            const isOdd = index % 2 === 0;
            return (
              <motion.article
                key={review.id}
                style={{ rotate: isOdd ? oddRotation : evenRotation }}
                className={`w-full max-w-[560px] rounded-[24px] bg-white/85 backdrop-blur-md p-7 sm:p-9 shadow-[0_12px_36px_rgba(103,36,43,0.07)] border border-white/70 will-change-transform ${
                  isOdd ? 'self-start md:ml-[6%]' : 'self-end md:mr-[6%]'
                }`}
              >
                <div
                  className="flex items-center gap-1 text-[#FC3845]"
                  aria-label={`Rated ${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`h-4 w-4 ${
                        starIdx < review.rating
                          ? 'fill-[#FC3845] text-[#FC3845]'
                          : 'text-[#FC3845]/30'
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-6 text-[13px] sm:text-[14px] font-semibold uppercase leading-[1.45] tracking-[0.01em] text-[#67242B]">
                  {review.text}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium uppercase tracking-[0.03em] text-[#67242B]/55">
                  <span>{review.author}</span>
                  <span>{review.context}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
