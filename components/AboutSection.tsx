'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Eye, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';

interface AboutPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  description: string;
}

const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    id: 'about-bakery-counter',
    src: '/images/cafe/bakery-counter.jpg',
    alt: 'Candies at Bandra Reclamation glass bakery counter with the red Candies script sign',
    title: 'The Red-Sign Bakery Counter',
    subtitle: 'Self-Service Line · Since Morning 8:30 AM',
    description:
      'Tiered glass showcases stocked fresh each morning beneath the iconic red Candies script awning at Bandra Reclamation.',
  },
  {
    id: 'about-character-cupcakes',
    src: '/images/cafe/decorated-cupcakes.jpg',
    alt: 'Colorful hand-decorated character cupcakes at Candies Bandra Reclamation',
    title: 'Character Cupcakes',
    subtitle: 'Signature Bakery Bakes · Bandra West',
    description:
      'Playful hand-frosted sharks, owls, penguins, and colourful buttercream toppers that Bandra regulars line up for every day.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.25,
  });

  // Dramatic scroll-driven split: photos begin tightly stacked and split apart smoothly on scroll
  const leftX = useTransform(smoothProgress, [0.1, 0.52, 0.9], [46, -24, -64]);
  const leftY = useTransform(smoothProgress, [0.1, 0.52, 0.9], [10, -16, -34]);
  const leftRotate = useTransform(smoothProgress, [0.1, 0.52, 0.9], [-1.5, -8.5, -13]);

  const rightX = useTransform(smoothProgress, [0.1, 0.52, 0.9], [-46, 24, 64]);
  const rightY = useTransform(smoothProgress, [0.1, 0.52, 0.9], [-10, 18, 36]);
  const rightRotate = useTransform(smoothProgress, [0.1, 0.52, 0.9], [1.5, 8.5, 13]);

  const activePhoto = selectedIndex !== null ? ABOUT_PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % ABOUT_PHOTOS.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + ABOUT_PHOTOS.length) % ABOUT_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleNavigate = (dir: -1 | 1) => {
    setSelectedIndex((prev) => {
      if (prev === null) return 0;
      return (prev + dir + ABOUT_PHOTOS.length) % ABOUT_PHOTOS.length;
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F2F2F2] text-[#67242B] py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-14 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1260px] grid grid-cols-1 lg:grid-cols-12 items-center gap-14 lg:gap-16">
        {/* Left: Two Overlapping Portrait Photos that Split Apart on Scroll + Hover + View Modal */}
        <div className="lg:col-span-6 flex items-center justify-center py-8 sm:py-10">
          <div className="relative flex items-center justify-center w-full max-w-[540px] min-h-[360px] sm:min-h-[470px]">
            {/* Left Photo Card */}
            <motion.div
              data-testid="about-photo-left"
              style={{ x: leftX, y: leftY, rotate: leftRotate }}
              className="relative z-10 hover:z-30 focus-within:z-30 w-[50%] sm:w-[48%] aspect-[3/4] will-change-transform"
            >
              <motion.button
                type="button"
                data-cursor="view"
                onClick={() => setSelectedIndex(0)}
                aria-label={`View ${ABOUT_PHOTOS[0].title} in full size`}
                whileHover={{ y: -10, scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative block h-full w-full rounded-[24px] overflow-hidden shadow-xl hover:shadow-[0_22px_45px_rgba(103,36,43,0.28)] bg-[#67242B]/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC3845]"
              >
                <Image
                  src={ABOUT_PHOTOS[0].src}
                  alt={ABOUT_PHOTOS[0].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 50vw, 270px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                  referrerPolicy="no-referrer"
                />

                {/* Hover Gradient Scrim & View Option */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#320E13]/88 via-[#320E13]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#67242B]/80 text-[#F2F2F2] backdrop-blur-sm opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="font-serif text-xl sm:text-2xl leading-tight text-[#FFFFFF]">
                    {ABOUT_PHOTOS[0].title}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#E8D538]">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </div>
              </motion.button>
            </motion.div>

            {/* Right Photo Card */}
            <motion.div
              data-testid="about-photo-right"
              style={{ x: rightX, y: rightY, rotate: rightRotate }}
              className="relative z-20 hover:z-30 focus-within:z-30 w-[50%] sm:w-[48%] aspect-[3/4] mt-14 will-change-transform"
            >
              <motion.button
                type="button"
                data-cursor="view"
                onClick={() => setSelectedIndex(1)}
                aria-label={`View ${ABOUT_PHOTOS[1].title} in full size`}
                whileHover={{ y: -10, scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative block h-full w-full rounded-[24px] overflow-hidden shadow-2xl hover:shadow-[0_24px_48px_rgba(103,36,43,0.32)] bg-[#67242B]/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC3845]"
              >
                <Image
                  src={ABOUT_PHOTOS[1].src}
                  alt={ABOUT_PHOTOS[1].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 50vw, 270px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                  referrerPolicy="no-referrer"
                />

                {/* Hover Gradient Scrim & View Option */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#320E13]/88 via-[#320E13]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#67242B]/80 text-[#F2F2F2] backdrop-blur-sm opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="font-serif text-xl sm:text-2xl leading-tight text-[#FFFFFF]">
                    {ABOUT_PHOTOS[1].title}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#E8D538]">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </div>
              </motion.button>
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

      {/* Accessible Full-Size Photo Viewer Modal */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0B0F]/88 backdrop-blur-sm p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[26px] bg-[#67242B] text-[#F2F2F2] shadow-2xl border border-white/10"
            >
              <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E8D538]">
                    {activePhoto.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl leading-tight text-[#FFFFFF]">
                    {activePhoto.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#F2F2F2]/70 tabular-nums">
                    {selectedIndex + 1} / {ABOUT_PHOTOS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close about photo viewer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F2F2F2] hover:bg-[#FC3845] transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-[4/3] max-h-[68vh] bg-[#3B1116]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={() => handleNavigate(-1)}
                  aria-label="Previous about photo"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#67242B]/85 text-[#FFFFFF] border border-white/15 hover:bg-[#FC3845] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate(1)}
                  aria-label="Next about photo"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#67242B]/85 text-[#FFFFFF] border border-white/15 hover:bg-[#FC3845] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="px-5 sm:px-7 py-4 bg-[#571D23] text-xs sm:text-[13px] leading-relaxed text-[#F2F2F2]/85">
                {activePhoto.description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
