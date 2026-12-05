'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuCategoryId,
  MONTHLY_SPECIAL,
} from '@/lib/cafe-data';
import { filterMenuItems } from '@/lib/cafe-logic';
import {
  CandiesEmblem,
  ClubSandwichSketch,
  CupcakeSketch,
  IcedCoffeeSketch,
  QuicheSliceSketch,
  WarmPlateSketch,
} from './CafeIllustrations';

function CategoryDoodle({ type }: { type: MenuCategory['iconType'] }) {
  switch (type) {
    case 'sandwich':
      return <ClubSandwichSketch className="w-12 h-10 mb-1" color="#FC3845" />;
    case 'quiche':
      return <QuicheSliceSketch className="w-14 h-9 mb-1" color="#FC3845" />;
    case 'cupcake':
      return <CupcakeSketch className="w-11 h-11 mb-1" color="#FC3845" />;
    case 'plate':
      return <WarmPlateSketch className="w-12 h-9 mb-1" color="#FC3845" />;
    case 'drink':
      return <IcedCoffeeSketch className="w-9 h-11 mb-1" color="#FC3845" />;
  }
}

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        category: selectedCategory,
        vegOnly,
        query: searchQuery,
      }),
    [selectedCategory, vegOnly, searchQuery]
  );

  const leftCategories = MENU_CATEGORIES.filter((c) => c.column === 'left');
  const rightCategories = MENU_CATEGORIES.filter((c) => c.column === 'right');

  const renderCategoryBlock = (cat: MenuCategory) => {
    const items = filteredItems.filter((item) => item.category === cat.id);
    if (items.length === 0) return null;

    return (
      <div key={cat.id} className="mb-12 last:mb-0">
        <div className="mb-5">
          <CategoryDoodle type={cat.iconType} />
          <h3 className="font-serif font-normal text-[40px] sm:text-[46px] leading-[0.95] tracking-[-0.02em] text-[#67242B]">
            {cat.title}
          </h3>
        </div>

        <ul className="space-y-3.5">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 sm:gap-3 text-[13px] sm:text-[14px]"
            >
              <span className="font-bold uppercase tracking-[0.01em] text-[#67242B] leading-snug">
                {item.name}
                {item.veg && (
                  <span className="ml-2 text-[11px] font-medium normal-case text-[#67242B]/55">
                    Veg
                  </span>
                )}
              </span>

              {/* Dotted coral-red leader line matching rumbekeplatse.be */}
              <span
                aria-hidden="true"
                className="flex-1 min-w-[20px] border-b border-dotted border-[#FC3845]/45 translate-y-[2px]"
              />

              {/* Coral-red outlined pill price tag */}
              <span className="shrink-0 inline-flex items-center justify-center rounded-full border border-[#FC3845] px-3.5 py-0.5 text-[12px] sm:text-[13px] font-medium text-[#FC3845] tabular-nums whitespace-nowrap">
                {item.priceLabel}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const hasVisibleItems = filteredItems.length > 0;

  return (
    <section
      id="menu"
      className="relative bg-[#F2F2F2] text-[#67242B] py-10 sm:py-16 px-4 sm:px-8 lg:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-[1220px] rounded-[28px] bg-[#FFFFFF] px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16 shadow-[0_8px_40px_rgba(103,36,43,0.05)]"
      >
        {/* Header with compact brand emblem inside menu card */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 mb-8 border-b border-[#67242B]/10">
          <div>
            <h2 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[0.9] tracking-[-0.03em] text-[#67242B]">
              Counter Menu
            </h2>
            <p className="mt-2 text-xs sm:text-[13px] font-medium uppercase tracking-[0.03em] text-[#67242B]/70">
              SELF-SERVICE BAKERY &amp; CAFE · ROUGHLY ₹200–800 PER PERSON
            </p>
          </div>
          <CandiesEmblem variant="dark" className="h-12 sm:h-14 w-auto opacity-90" />
        </div>

        {/* Interactive Filter Controls & Search Bar */}
        <div className="mb-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.04em] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#67242B] text-[#F2F2F2]'
                  : 'bg-[#F2F2F2] text-[#67242B] hover:bg-[#67242B]/10'
              }`}
            >
              All Items
            </button>
            {MENU_CATEGORIES.map((cat) => {
              const shortLabels: Record<MenuCategoryId, string> = {
                sandwiches: 'Sandwiches',
                'warm-bites': 'Warm Bites',
                'cupcakes-pastries': 'Cupcakes & Pastries',
                'quiches-salads': 'Quiches & Salads',
                drinks: 'Drinks',
              };
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.04em] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#67242B] text-[#F2F2F2]'
                      : 'bg-[#F2F2F2] text-[#67242B] hover:bg-[#67242B]/10'
                  }`}
                >
                  {shortLabels[cat.id]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <label className="relative flex items-center flex-1 sm:flex-initial">
              <span className="sr-only">Search menu items</span>
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#67242B]/50" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search quiche, cupcake..."
                className="w-full sm:w-52 rounded-full border border-[#67242B]/20 bg-[#F2F2F2]/60 pl-9 pr-4 py-2 text-xs font-medium text-[#67242B] placeholder:text-[#67242B]/45 focus:border-[#FC3845] focus:bg-white focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.04em] rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                vegOnly
                  ? 'border-[#2D6A4F] bg-[#2D6A4F] text-white'
                  : 'border-[#67242B]/25 text-[#67242B] hover:border-[#67242B]'
              }`}
            >
              Veg Only
            </button>
          </div>
        </div>

        {/* 2-Column Editorial Menu Sheet (clean rumbekeplatse.be format without add-item controls) */}
        {!hasVisibleItems ? (
          <div className="py-16 text-center">
            <p className="font-serif text-3xl text-[#67242B]">No dishes matched that filter</p>
            <p className="mt-2 text-sm text-[#67242B]/70">
              Try clearing your search or switching back to all counter categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setVegOnly(false);
                setSearchQuery('');
              }}
              className="mt-6 rounded-full bg-[#FC3845] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#67242B] transition-colors cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* LEFT COLUMN: Salmon-Pink Monthly Special Box + Left Menu Categories */}
            <div>
              {selectedCategory === 'all' && !searchQuery.trim() && (
                <div className="mb-12 rounded-[24px] bg-[#FF717B] p-7 sm:p-9 text-[#FFFFFF]">
                  <h3 className="font-serif font-normal text-[40px] sm:text-[46px] leading-[0.95] tracking-[-0.02em]">
                    {MONTHLY_SPECIAL.eyebrow}
                  </h3>
                  <p className="mt-4 text-[14px] sm:text-[15px] font-bold uppercase tracking-[0.02em]">
                    {MONTHLY_SPECIAL.title}
                  </p>
                  <p className="mt-2 text-[13px] sm:text-[14px] leading-[1.45] text-white/95">
                    <em className="font-semibold italic">{MONTHLY_SPECIAL.lead}</em>{' '}
                    {MONTHLY_SPECIAL.body}
                  </p>
                  <div className="mt-5">
                    <span className="inline-flex items-center justify-center rounded-full border border-white/85 px-4 py-1 text-xs font-semibold uppercase tracking-[0.04em] tabular-nums">
                      {MONTHLY_SPECIAL.priceLabel}
                    </span>
                  </div>
                </div>
              )}

              {leftCategories.map(renderCategoryBlock)}
            </div>

            {/* RIGHT COLUMN: Right Menu Categories + Bottom "Already Getting Hungry?" Callout */}
            <div className="flex flex-col justify-between h-full">
              <div>{rightCategories.map(renderCategoryBlock)}</div>

              <div className="mt-14 pt-8 border-t border-[#67242B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="max-w-[260px]">
                  <p className="text-[13px] font-bold uppercase tracking-[0.02em] text-[#67242B]">
                    ALREADY GETTING HUNGRY?
                  </p>
                  <p className="mt-1 text-[13px] uppercase leading-[1.35] text-[#67242B]/85">
                    DROP BY BANDRA RECLAMATION NEAR LILAVATI HOSPITAL AND PICK YOUR FAVOURITES FRESH
                    FROM THE GLASS COUNTER.
                  </p>
                </div>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[220px] items-center justify-center rounded-[50%] border border-[#FC3845] px-8 py-6 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#FC3845] transition-all duration-200 hover:bg-[#FC3845] hover:text-white hover:scale-[1.03] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67242B]"
                >
                  GET DIRECTIONS
                </a>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
