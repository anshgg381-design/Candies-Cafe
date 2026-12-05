'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MASONRY_GALLERY_ITEMS,
  MasonryCategory,
  MasonryGalleryItem,
} from '@/lib/cafe-data';
import { filterGalleryItems } from '@/lib/cafe-logic';

const GALLERY_FILTERS: { id: MasonryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'interior', label: 'Cafe Interior' },
  { id: 'terrace', label: 'Terrace Views' },
  { id: 'food', label: 'Signature Food' },
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<MasonryCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => filterGalleryItems(MASONRY_GALLERY_ITEMS, activeCategory),
    [activeCategory]
  );

  const selectedIndex = useMemo(
    () => (selectedId ? visibleItems.findIndex((item) => item.id === selectedId) : -1),
    [selectedId, visibleItems]
  );

  const selectedItem: MasonryGalleryItem | null =
    selectedIndex >= 0 ? visibleItems[selectedIndex] : null;

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIndex = (selectedIndex + 1) % visibleItems.length;
        setSelectedId(visibleItems[nextIndex].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIndex = (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
        setSelectedId(visibleItems[prevIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, selectedIndex, visibleItems]);

  const handleCategoryChange = (category: MasonryCategory) => {
    setActiveCategory(category);
    setSelectedId(null);
  };

  const handleNavigate = (direction: -1 | 1) => {
    if (visibleItems.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + direction + visibleItems.length) % visibleItems.length;
    setSelectedId(visibleItems[nextIdx].id);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F2F2F2] text-[#67242B] py-16 sm:py-24 px-6 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#FC3845] mb-3">
              BANDRA RECLAMATION PHOTO ALBUM
            </p>
            <h2
              id="gallery-heading"
              className="font-serif font-normal text-[clamp(2.8rem,6.5vw,5.1rem)] leading-[0.92] tracking-[-0.02em] text-[#67242B]"
            >
              Inside Candies <em className="font-serif italic text-[#FC3845]">Bandra</em>
            </h2>
          </div>

          <p className="text-[12px] sm:text-[13px] font-medium uppercase leading-[1.6] tracking-[0.02em] text-[#67242B]/80 max-w-sm">
            Stained-glass Moroccan lanterns, breezy planter-lined terraces, and glass counters
            brimming with morning cupcakes &amp; flaky quiches.
          </p>
        </motion.div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="flex flex-wrap items-center gap-2.5 mb-8 sm:mb-10"
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(filter.id)}
                className={`rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.05em] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FC3845] ${
                  isActive
                    ? 'bg-[#67242B] text-[#FFFFFF] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#67242B] border border-[#67242B]/15 hover:border-[#FC3845] hover:text-[#FC3845]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* True Masonry Multi-Column Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.04, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-label={`View ${item.title} in full size`}
                className="group relative block w-full overflow-hidden rounded-[24px] bg-[#FFFFFF] text-left shadow-[0_8px_28px_rgba(103,36,43,0.07)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC3845]"
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />

                  {/* Bottom editorial gradient scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#320E13]/85 via-[#320E13]/15 to-transparent transition-opacity duration-300 group-hover:from-[#320E13]/90"
                  />

                  {/* Subtle zoom indicator */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#67242B]/70 text-[#F2F2F2] backdrop-blur-sm opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>

                  {/* Caption overlay */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#E8D538] mb-1">
                      {item.subtitle}
                    </p>
                    <p className="font-serif text-[26px] sm:text-[28px] leading-[1.02] text-[#FFFFFF]">
                      {item.title}
                    </p>
                  </figcaption>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0B0F]/88 backdrop-blur-sm p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[26px] bg-[#67242B] text-[#F2F2F2] shadow-2xl border border-white/10"
            >
              {/* Top Lightbox Header */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E8D538]">
                    {selectedItem.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl leading-tight text-[#FFFFFF]">
                    {selectedItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#F2F2F2]/70 tabular-nums">
                    {selectedIndex + 1} / {visibleItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close photo viewer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F2F2F2] hover:bg-[#FC3845] transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Photo Stage */}
              <div className="relative w-full aspect-[4/3] max-h-[68vh] bg-[#3B1116]">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleNavigate(-1)}
                      aria-label="Previous photo"
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#67242B]/85 text-[#FFFFFF] border border-white/15 hover:bg-[#FC3845] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigate(1)}
                      aria-label="Next photo"
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#67242B]/85 text-[#FFFFFF] border border-white/15 hover:bg-[#FC3845] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Caption */}
              <div className="px-5 sm:px-7 py-4 bg-[#571D23] text-xs sm:text-[13px] text-[#F2F2F2]/85">
                {selectedItem.alt}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
