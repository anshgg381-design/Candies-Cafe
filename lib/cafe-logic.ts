import { MasonryCategory, MasonryGalleryItem, MenuCategoryId, MenuItem } from './cafe-data';

export interface OpenStatus {
  state: 'open' | 'closing-soon' | 'closed';
  tickerText: string;
  shortLabel: string;
}

/**
 * Computes Candies at Bandra Reclamation's live status in Mumbai IST (UTC+5:30).
 * Hours: Closed Mondays; Tue-Thu & Sun 08:30-22:00; Fri-Sat 08:30-22:30.
 */
export function getMumbaiOpenStatus(now: Date = new Date()): OpenStatus {
  const istMs = now.getTime() + 330 * 60 * 1000;
  const istDate = new Date(istMs);
  const day = istDate.getUTCDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const minutesOfDay = istDate.getUTCHours() * 60 + istDate.getUTCMinutes();

  if (day === 1) {
    return {
      state: 'closed',
      tickerText: 'CLOSED MONDAYS · OPENS TUESDAY AT 8:30 AM · BANDRA RECLAMATION',
      shortLabel: 'Closed today · Opens Tue 8:30 AM',
    };
  }

  const openMinutes = 8 * 60 + 30;
  const isWeekendNight = day === 5 || day === 6;
  const closeMinutes = isWeekendNight ? 22 * 60 + 30 : 22 * 60;
  const closeLabel = isWeekendNight ? '10:30 PM' : '10:00 PM';

  if (minutesOfDay < openMinutes) {
    return {
      state: 'closed',
      tickerText: `OPENS TODAY AT 8:30 AM · FRESH BAKES & SANDWICHES · BANDRA RECLAMATION`,
      shortLabel: 'Opens today at 8:30 AM',
    };
  }

  if (minutesOfDay >= closeMinutes) {
    const nextDayNote = day === 0 ? 'OPENS TUESDAY AT 8:30 AM' : 'OPENS TOMORROW AT 8:30 AM';
    return {
      state: 'closed',
      tickerText: `CURRENTLY CLOSED · ${nextDayNote} · ONGC COMPLEX, BANDRA WEST`,
      shortLabel: nextDayNote,
    };
  }

  if (closeMinutes - minutesOfDay <= 60) {
    return {
      state: 'closing-soon',
      tickerText: `WE ARE CLOSING SOON (${closeLabel}) · GRAB YOUR LAST COUNTER BITES`,
      shortLabel: `Closing soon · ${closeLabel}`,
    };
  }

  return {
    state: 'open',
    tickerText: `OPEN NOW UNTIL ${closeLabel} · FRESH CUPCAKES, QUICHES & TERRACE SEATING`,
    shortLabel: `Open until ${closeLabel}`,
  };
}

export function filterMenuItems(
  items: MenuItem[],
  options: {
    category: MenuCategoryId | 'all';
    vegOnly: boolean;
    query: string;
  }
): MenuItem[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  return items.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }
    if (options.vegOnly && !item.veg) {
      return false;
    }
    if (normalizedQuery && !item.name.toLowerCase().includes(normalizedQuery)) {
      return false;
    }
    return true;
  });
}

export function filterGalleryItems(
  items: MasonryGalleryItem[],
  category: MasonryCategory
): MasonryGalleryItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

/**
 * Computes the next food badge index on each bounce impact for the loading animation.
 */
export function getNextBouncingFoodIndex(currentIndex: number, totalCount: number): number {
  if (totalCount <= 0) return 0;
  return (currentIndex + 1) % totalCount;
}

export interface GiftBoxOrderInput {
  senderName: string;
  recipientName: string;
  phone: string;
  boxTier: 'cupcake-6' | 'bakery-classic' | 'voucher-1000';
  note: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof GiftBoxOrderInput, string>>;
  referenceCode?: string;
}

export function validateGiftBoxOrder(input: GiftBoxOrderInput): ValidationResult {
  const errors: Partial<Record<keyof GiftBoxOrderInput, string>> = {};

  if (input.senderName.trim().length < 2) {
    errors.senderName = 'Please enter your name (at least 2 characters).';
  }
  if (input.recipientName.trim().length < 2) {
    errors.recipientName = 'Please enter the recipient’s name.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const hashBase = `${input.senderName.trim().toUpperCase().slice(0, 3)}${digits.slice(-4)}`;
  return {
    valid: true,
    errors: {},
    referenceCode: `CND-${hashBase}`,
  };
}
