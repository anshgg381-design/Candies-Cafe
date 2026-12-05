'use client';

import React, { useEffect } from 'react';
import { ArrowUpRight, CalendarCheck, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FIND_US_PLATFORMS } from '@/lib/cafe-data';
import { CandiesEmblem } from './CafeIllustrations';

interface FindUsOnModalProps {
  open: boolean;
  onClose: () => void;
}

export default function FindUsOnModal({ open, onClose }: FindUsOnModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="find-us-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0B0F]/80 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-[28px] bg-[#F2F2F2] text-[#67242B] shadow-2xl border border-[#67242B]/15"
          >
            {/* Burgundy Editorial Header */}
            <div className="bg-[#67242B] text-[#F2F2F2] px-6 sm:px-8 pt-6 pb-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#E8D538] mb-2">
                    ORDER OR RESERVE A TABLE
                  </p>
                  <h2
                    id="find-us-modal-title"
                    className="font-serif font-normal text-4xl sm:text-5xl leading-[0.95] text-[#F2F2F2]"
                  >
                    Find us <em className="font-serif italic text-[#FC3845]">on</em>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Find us on options"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F2F2F2] hover:bg-[#FC3845] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D538]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-xs sm:text-[13px] uppercase tracking-[0.03em] text-[#F2F2F2]/80">
                Candies at Bandra Reclamation · Near Lilavati Hospital
              </p>
            </div>

            {/* Two Clear Platform Cards: Zomato (Order) & Swiggy (Reservation) */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FIND_US_PLATFORMS.map((platform) => {
                const isZomato = platform.id === 'zomato';
                return (
                  <a
                    key={platform.id}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-[22px] bg-[#FFFFFF] p-5 sm:p-6 border border-[#67242B]/12 shadow-[0_6px_24px_rgba(103,36,43,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FC3845] hover:shadow-[0_12px_30px_rgba(103,36,43,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FC3845]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span
                          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#FFFFFF] shadow-sm"
                          style={{ backgroundColor: platform.accentColor }}
                          aria-hidden="true"
                        >
                          {isZomato ? (
                            <ShoppingBag className="h-5 w-5" />
                          ) : (
                            <CalendarCheck className="h-5 w-5" />
                          )}
                        </span>

                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F2F2] text-[#67242B] transition-colors duration-200 group-hover:bg-[#67242B] group-hover:text-[#FFFFFF]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p
                        className="text-[11px] font-bold uppercase tracking-[0.08em] mb-1"
                        style={{ color: platform.accentColor }}
                      >
                        {platform.purpose}
                      </p>
                      <h3 className="font-serif text-3xl leading-none text-[#67242B]">
                        {platform.name}
                      </h3>
                      <p className="mt-3 text-[13px] leading-[1.5] text-[#67242B]/80">
                        {platform.description}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#67242B] group-hover:text-[#FC3845] transition-colors">
                      <span>{platform.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Quiet Footer Note */}
            <div className="px-6 sm:px-8 pb-6 flex items-center justify-between gap-4 text-[11px] font-bold uppercase tracking-[0.05em] text-[#67242B]/65">
              <span>TUE – SUN · FROM 8:30 AM</span>
              <CandiesEmblem variant="dark" className="h-8 w-auto opacity-80" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
