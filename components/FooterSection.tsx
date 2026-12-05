'use client';

import React from 'react';
import { BUSINESS_INFO } from '@/lib/cafe-data';

interface FooterSectionProps {
  onOpenGiftModal: () => void;
  onOpenFindUs: () => void;
}

export default function FooterSection({ onOpenGiftModal, onOpenFindUs }: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="bg-[#F2F2F2] text-[#67242B] pt-16 sm:pt-24 pb-8 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top 3-Zone Editorial Footer Grid matching rumbekeplatse.be */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Column 1: Navigation */}
          <div className="lg:col-span-3 grid grid-cols-[110px_1fr] gap-4 text-[13px]">
            <h3 className="font-medium uppercase tracking-[0.03em] text-[#FC3845]">NAVIGATION</h3>
            <ul className="space-y-2.5 font-bold uppercase tracking-[0.02em]">
              <li>
                <a href="#top" className="hover:text-[#FC3845] transition-colors">
                  HOME
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FC3845] transition-colors">
                  GALLERY
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FC3845] transition-colors">
                  MENU
                </a>
              </li>
              <li>
                <a href="#instagram" className="hover:text-[#FC3845] transition-colors">
                  INSTAGRAM FEED
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FC3845] transition-colors">
                  ABOUT US
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FC3845] transition-colors"
                >
                  DIRECTIONS
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFindUs}
                  className="hover:text-[#FC3845] transition-colors uppercase cursor-pointer text-left"
                >
                  FIND US ON
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGiftModal}
                  className="hover:text-[#FC3845] transition-colors uppercase cursor-pointer text-left"
                >
                  GIFT BOXES
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Socials, Contact, Address */}
          <div className="lg:col-span-4 space-y-8 text-[13px]">
            <div className="grid grid-cols-[110px_1fr] gap-4">
              <h3 className="font-medium uppercase tracking-[0.03em] text-[#FC3845]">SOCIALS</h3>
              <ul className="space-y-2 font-bold uppercase tracking-[0.02em]">
                <li>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FC3845] transition-colors"
                  >
                    INSTAGRAM
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.zomatoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FC3845] transition-colors"
                  >
                    ZOMATO (ORDER)
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.swiggyDineoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FC3845] transition-colors"
                  >
                    SWIGGY (RESERVE)
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FC3845] transition-colors"
                  >
                    GOOGLE MAPS
                  </a>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-[110px_1fr] gap-4">
              <h3 className="font-medium uppercase tracking-[0.03em] text-[#FC3845]">CONTACT</h3>
              <ul className="space-y-2 font-bold uppercase tracking-[0.02em]">
                <li>
                  <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#FC3845] transition-colors tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#FC3845] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-[110px_1fr] gap-4">
              <h3 className="font-medium uppercase tracking-[0.03em] text-[#FC3845]">ADDRESS</h3>
              <p className="font-bold uppercase leading-[1.45] tracking-[0.02em]">
                NEAR LILAVATI HOSPITAL,
                <br />
                ONGC COMPLEX, BANDRA RECLAMATION,
                <br />
                BANDRA WEST, MUMBAI
              </p>
            </div>
          </div>

          {/* Column 3: Crisp White Rounded Opening Hours Card with Dotted Red Leaders */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#FFFFFF] p-7 sm:p-9 shadow-[0_6px_30px_rgba(103,36,43,0.04)]">
            <h3 className="text-[13px] font-medium uppercase tracking-[0.04em] text-[#FC3845] mb-6">
              OPENING HOURS
            </h3>

            <div className="space-y-4 text-[12px] sm:text-[13px] uppercase">
              {BUSINESS_INFO.hoursSchedule.map((row) => (
                <div key={row.days} className="flex items-center gap-3">
                  <span className="font-medium text-[#67242B] whitespace-nowrap">{row.days}</span>
                  <span
                    aria-hidden="true"
                    className="flex-1 border-b border-dashed border-[#FC3845]/55 min-w-[20px]"
                  />
                  <span
                    className={`font-bold tabular-nums whitespace-nowrap ${
                      row.closed ? 'text-[#FC3845]' : 'text-[#67242B]'
                    }`}
                  >
                    {row.hours}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 pt-4 border-t border-[#67242B]/10 text-[12px] uppercase tracking-[0.02em] text-[#67242B]/70">
              TIP: VISIT BEFORE 8:30 PM FOR THE FULL CUPCAKE &amp; QUICHE COUNTER SPREAD.
            </p>
          </div>
        </div>

        {/* Monumental Full-Width Edge-to-Edge Wordmark (mirroring "KOM TER PLATSE") */}
        <div className="mt-16 sm:mt-24 pt-4 text-center select-none">
          <p className="font-serif font-normal uppercase text-[#FC3845] tracking-[-0.03em] leading-[0.82] text-[clamp(3.3rem,12.2vw,11.75rem)] whitespace-nowrap">
            SEE <em className="font-serif italic">YOU</em> AT CANDIES
          </p>
        </div>

        {/* Quiet Bottom Legal & Location Bar */}
        <div className="mt-6 pt-4 border-t border-[#67242B]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] font-medium uppercase tracking-[0.03em] text-[#67242B]/80">
          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} CANDIES AT BANDRA RECLAMATION</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>₹200–800 PER PERSON</span>
          </div>
          <span>BANDRA WEST, MUMBAI</span>
        </div>
      </div>
    </footer>
  );
}
