'use client';

import React, { useState } from 'react';
import { CheckCircle2, Gift, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GiftBoxOrderInput, validateGiftBoxOrder } from '@/lib/cafe-logic';

interface GiftVoucherModalProps {
  open: boolean;
  onClose: () => void;
}

const BOX_OPTIONS: {
  id: GiftBoxOrderInput['boxTier'];
  label: string;
  price: string;
  desc: string;
}[] = [
  {
    id: 'cupcake-6',
    label: '6 Decorated Character Cupcakes',
    price: '₹ 450',
    desc: 'Assorted sharks, owls & chocolate fudge cupcakes boxed at Bandra Reclamation.',
  },
  {
    id: 'bakery-classic',
    label: 'Bandra Counter Gift Box',
    price: '₹ 750',
    desc: '2 Mushroom Quiches, 2 Chicken/Veg Puffs, 4 Petit Fours & 2 Sticky Brownies.',
  },
  {
    id: 'voucher-1000',
    label: 'Candies Terrace Treat Voucher',
    price: '₹ 1,000',
    desc: 'Redeemable at the Bandra Reclamation counter for coffee, sandwiches & desserts.',
  },
];

export default function GiftVoucherModal({ open, onClose }: GiftVoucherModalProps) {
  const [form, setForm] = useState<GiftBoxOrderInput>({
    senderName: '',
    recipientName: '',
    phone: '',
    boxTier: 'cupcake-6',
    note: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof GiftBoxOrderInput, string>>>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateGiftBoxOrder(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setConfirmedRef(result.referenceCode ?? 'CND-2026');
  };

  const handleResetAndClose = () => {
    setConfirmedRef(null);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#361116]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FFFFFF] p-7 sm:p-9 text-[#67242B] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FC3845]">
                  <Gift className="h-4 w-4" />
                  Bandra Reclamation Counter Pickup
                </span>
                <h2
                  id="gift-modal-title"
                  className="mt-1 font-serif text-[40px] leading-[0.95] tracking-[-0.02em] text-[#67242B]"
                >
                  Gift a Candies treat
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close gift reservation modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F2F2] text-[#67242B] hover:bg-[#67242B] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {confirmedRef ? (
              <div className="mt-7 rounded-[20px] bg-[#F2F2F2] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#2D6A4F]" />
                <h3 className="mt-3 font-serif text-3xl text-[#67242B]">
                  Reservation Saved
                </h3>
                <p className="mt-2 text-sm text-[#67242B]/85">
                  Show code <strong className="font-bold text-[#FC3845]">{confirmedRef}</strong> at
                  the Candies Bandra Reclamation bakery counter to pick up your gift for{' '}
                  <strong>{form.recipientName}</strong>.
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.04em] text-[#67242B]/65">
                  ONGC COMPLEX · OPEN FROM 8:30 AM (TUE–SUN)
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 rounded-full bg-[#67242B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#FC3845] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <fieldset>
                  <legend className="text-xs font-bold uppercase tracking-[0.05em] text-[#67242B]/75 mb-2.5">
                    Choose a Bakery Box or Voucher
                  </legend>
                  <div className="space-y-2.5">
                    {BOX_OPTIONS.map((option) => {
                      const active = form.boxTier === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-start justify-between gap-4 rounded-[18px] border p-4 cursor-pointer transition-colors ${
                            active
                              ? 'border-[#FC3845] bg-[#FC3845]/5'
                              : 'border-[#67242B]/15 hover:border-[#67242B]/40'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="boxTier"
                              value={option.id}
                              checked={active}
                              onChange={() => setForm((f) => ({ ...f, boxTier: option.id }))}
                              className="mt-1 accent-[#FC3845]"
                            />
                            <div>
                              <span className="block text-sm font-bold text-[#67242B]">
                                {option.label}
                              </span>
                              <span className="block text-xs text-[#67242B]/70 mt-0.5">
                                {option.desc}
                              </span>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full border border-[#FC3845] px-3 py-0.5 text-xs font-semibold text-[#FC3845] tabular-nums">
                            {option.price}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="gift-sender"
                      className="block text-xs font-bold uppercase tracking-[0.04em] text-[#67242B]/80 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="gift-sender"
                      type="text"
                      value={form.senderName}
                      onChange={(e) => setForm((f) => ({ ...f, senderName: e.target.value }))}
                      placeholder="e.g. Rohan"
                      className="w-full rounded-xl border border-[#67242B]/20 px-3.5 py-2.5 text-sm text-[#67242B] focus:border-[#FC3845] focus:outline-none"
                    />
                    {errors.senderName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#FC3845]">
                        {errors.senderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="gift-recipient"
                      className="block text-xs font-bold uppercase tracking-[0.04em] text-[#67242B]/80 mb-1.5"
                    >
                      Recipient Name
                    </label>
                    <input
                      id="gift-recipient"
                      type="text"
                      value={form.recipientName}
                      onChange={(e) => setForm((f) => ({ ...f, recipientName: e.target.value }))}
                      placeholder="e.g. Meera"
                      className="w-full rounded-xl border border-[#67242B]/20 px-3.5 py-2.5 text-sm text-[#67242B] focus:border-[#FC3845] focus:outline-none"
                    />
                    {errors.recipientName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#FC3845]">
                        {errors.recipientName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gift-phone"
                    className="block text-xs font-bold uppercase tracking-[0.04em] text-[#67242B]/80 mb-1.5"
                  >
                    Mobile Number (for counter pickup)
                  </label>
                  <input
                    id="gift-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+91 98204 26296"
                    className="w-full rounded-xl border border-[#67242B]/20 px-3.5 py-2.5 text-sm text-[#67242B] focus:border-[#FC3845] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#FC3845]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="gift-note"
                    className="block text-xs font-bold uppercase tracking-[0.04em] text-[#67242B]/80 mb-1.5"
                  >
                    Handwritten Card Note (Optional)
                  </label>
                  <input
                    id="gift-note"
                    type="text"
                    value={form.note}
                    onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                    placeholder="Happy birthday from Bandra!"
                    className="w-full rounded-xl border border-[#67242B]/20 px-3.5 py-2.5 text-sm text-[#67242B] focus:border-[#FC3845] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.04em] text-[#67242B]/75 hover:text-[#67242B] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#FC3845] px-7 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-white hover:bg-[#67242B] transition-colors cursor-pointer"
                  >
                    Reserve Counter Box
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
