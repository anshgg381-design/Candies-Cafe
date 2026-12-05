'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Replicates rumbekeplatse.be GSAP ScrollTrigger fan-out (-10deg / +10deg & horizontal spread)
  const leftRotate = useTransform(scrollYProgress, [0, 1], [0, -9]);
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [0, 9]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F2F2F2] text-[#67242B] py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-14 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1260px] grid grid-cols-1 lg:grid-cols-12 items-center gap-14 lg:gap-16">
        {/* Left: Two Overlapping Rounded Portrait Photos that Fan Apart on Scroll */}
        <div className="lg:col-span-6 flex items-center justify-center py-6">
          <div className="relative flex items-center justify-center w-full max-w-[520px] min-h-[360px] sm:min-h-[460px]">
            <motion.div
              style={{ rotate: leftRotate, x: leftX }}
              className="relative z-10 w-[56%] sm:w-[54%] aspect-[3/4] rounded-[24px] overflow-hidden shadow-xl bg-[#67242B]/10 -mt-12 -mr-8 sm:-mr-10 will-change-transform"
            >
              <Image
                src="/images/cafe/bakery-counter.jpg"
                alt="Candies at Bandra Reclamation glass bakery counter with the red Candies script sign"
                fill
                priority
                sizes="(max-width: 768px) 55vw, 280px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.div
              style={{ rotate: rightRotate, x: rightX }}
              className="relative z-20 w-[56%] sm:w-[54%] aspect-[3/4] rounded-[24px] overflow-hidden shadow-2xl bg-[#67242B]/10 mt-16 -ml-4 sm:-ml-6 will-change-transform"
            >
              <Image
                src="/images/cafe/decorated-cupcakes.jpg"
                alt="Colorful hand-decorated character cupcakes at Candies Bandra Reclamation"
                fill
                priority
                sizes="(max-width: 768px) 55vw, 280px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>

        {/* Right: Editorial Story Column matching rumbekeplatse.be ("Hey, ik ben Jamie") */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 max-w-[540px] mx-auto lg:mx-0"
        >
          <h2 className="font-serif font-normal text-[#FC3845] tracking-[-0.03em] leading-[0.88] text-[clamp(3.2rem,6vw,5.75rem)] text-balance">
            Welcome to Candies
          </h2>

          <p className="mt-7 text-[15px] sm:text-[16px] leading-[1.55] text-[#67242B]/90">
            Tucked beside the green planters of ONGC Complex near Lilavati Hospital, Candies at
            Bandra Reclamation has been Mumbai’s beloved bohemian hangout for decades. From early
            8:30 AM coffee runs to late-evening terrace catch-ups, our self-service counters stay
            brimming with light global bites, flaky puffs, and playful bakes.
          </p>

          <blockquote className="mt-8 font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.12] tracking-[-0.02em] text-[#67242B]">
            “For us, two things have always mattered: fresh counter favourites baked every morning,
            and leafy terraces where everyone feels at home.”
          </blockquote>

          <p className="mt-8 text-[15px] sm:text-[16px] font-semibold leading-[1.45] text-[#67242B]">
            Drop by our Bandra Reclamation outpost, pick up a tray at the bakery glass, and taste
            why over 3,500 Mumbaikars keep coming back.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
