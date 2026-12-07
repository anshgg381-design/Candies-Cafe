/**
 * Preserves the exact original Candies hand-drawn SVG illustrations
 * and crisp Lucide icon paths in pure vanilla JS (zero React dependencies).
 */

export function renderCandiesEmblem(variant = 'light', className = 'emblem') {
  const strokeColor =
    variant === 'light' ? '#F2F2F2' : variant === 'red' ? '#FC3845' : '#67242B';
  const fillAccent = '#FC3845';
  const textColor =
    variant === 'light' ? '#F2F2F2' : variant === 'red' ? '#FC3845' : '#67242B';

  return `
    <span class="candies-emblem ${className}">
      <svg viewBox="0 0 118 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M16 18 L24 7 H94 L102 18" stroke="${strokeColor}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M16 18 C16 23 26 23 26 18 C26 23 37 23 37 18 C37 23 48 23 48 18 C48 23 59 23 59 18 C59 23 70 23 70 18 C70 23 81 23 81 18 C81 23 92 23 92 18 C92 23 102 23 102 18" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round" />
        <path d="M22 48 C15 44 13 37 17 33 C22 36 24 41 22 48 Z" stroke="${fillAccent}" stroke-width="1.4" />
        <path d="M96 48 C103 44 105 37 101 33 C96 36 94 41 96 48 Z" stroke="${fillAccent}" stroke-width="1.4" />
        <text x="59" y="47" text-anchor="middle" fill="${textColor}" class="candies-emblem__text">Candies</text>
        <path d="M36 56 Q59 62 82 54" stroke="${fillAccent}" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </span>
  `;
}

export function renderCategoryDoodle(type) {
  const color = '#FC3845';
  switch (type) {
    case 'sandwich':
      return `<svg viewBox="0 0 104 88" fill="none" class="menu-doodle menu-doodle--sandwich" aria-hidden="true">
        <path d="M52 10 V28" stroke="${color}" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="52" cy="13" r="4.5" stroke="${color}" stroke-width="2.5" />
        <path d="M18 38 L52 24 L86 38 L52 50 Z" stroke="${color}" stroke-width="2.8" stroke-linejoin="round" />
        <path d="M18 46 C26 52 34 44 42 50 C50 56 58 48 66 53 C74 58 80 48 86 46" stroke="${color}" stroke-width="2.5" stroke-linecap="round" />
        <path d="M18 55 L52 66 L86 55" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M18 65 L52 77 L86 65" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`;
    case 'quiche':
      return `<svg viewBox="0 0 112 72" fill="none" class="menu-doodle menu-doodle--quiche" aria-hidden="true">
        <path d="M14 40 L84 14 C94 22 98 32 96 42 L14 40 Z" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M14 40 L16 54 L94 56 L96 42" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M84 14 C90 12 99 20 100 32 C101 41 99 52 94 56" stroke="${color}" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="48" cy="34" r="3" stroke="${color}" stroke-width="2.2" />
        <circle cx="67" cy="29" r="3.5" stroke="${color}" stroke-width="2.2" />
        <path d="M34 47 H78" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6" />
      </svg>`;
    case 'cupcake':
      return `<svg viewBox="0 0 96 96" fill="none" class="menu-doodle menu-doodle--cupcake" aria-hidden="true">
        <circle cx="49" cy="17" r="6" stroke="${color}" stroke-width="2.8" />
        <path d="M51 11 C53 6 58 5 61 7" stroke="${color}" stroke-width="2.4" stroke-linecap="round" />
        <path d="M24 52 C20 42 30 34 38 35 C34 26 48 21 57 26 C66 25 75 34 71 44 C78 46 77 54 68 55 H28 C21 55 20 53 24 52 Z" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M34 45 C42 42 54 42 63 46" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
        <path d="M27 55 L34 83 C35 85 38 86 48 86 C58 86 61 85 62 83 L69 55" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M39 56 L42 84 M57 56 L54 84 M48 56 V85" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
      </svg>`;
    case 'plate':
      return `<svg viewBox="0 0 80 60" fill="none" class="menu-doodle menu-doodle--plate" aria-hidden="true">
        <path d="M28 10 C26 16 32 18 30 24" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
        <path d="M40 8 C38 14 44 16 42 22" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
        <path d="M52 10 C50 16 56 18 54 24" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
        <path d="M14 38 C18 26 62 26 66 38" stroke="${color}" stroke-width="2.4" stroke-linecap="round" />
        <path d="M8 42 H72 C68 50 12 50 8 42 Z" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" />
      </svg>`;
    case 'drink':
      return `<svg viewBox="0 0 76 96" fill="none" class="menu-doodle menu-doodle--drink" aria-hidden="true">
        <path d="M44 30 L50 10 L62 8" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M18 36 C20 20 56 20 58 36" stroke="${color}" stroke-width="2.6" stroke-linecap="round" />
        <path d="M14 36 H62" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M18 36 L25 84 H51 L58 36" stroke="${color}" stroke-width="2.8" stroke-linejoin="round" />
        <rect x="29" y="48" width="10" height="10" rx="2" transform="rotate(-10 29 48)" stroke="${color}" stroke-width="2.2" />
        <rect x="40" y="59" width="9" height="9" rx="2" transform="rotate(12 40 59)" stroke="${color}" stroke-width="2.2" />
      </svg>`;
    default:
      return '';
  }
}

export const UI_ICONS = {
  starFilled:
    '<svg viewBox="0 0 24 24" class="icon icon--star icon--star-filled" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starEmpty:
    '<svg viewBox="0 0 24 24" class="icon icon--star icon--star-empty" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  maximize:
    '<svg viewBox="0 0 24 24" class="icon icon--sm" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  heart:
    '<svg viewBox="0 0 24 24" class="icon icon--xs" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  heartFilled:
    '<svg viewBox="0 0 24 24" class="icon icon--sm" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  comment:
    '<svg viewBox="0 0 24 24" class="icon icon--xs" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  commentFilled:
    '<svg viewBox="0 0 24 24" class="icon icon--sm" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  gift:
    '<svg viewBox="0 0 24 24" class="icon icon--lg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
  shoppingBag:
    '<svg viewBox="0 0 24 24" class="icon icon--md" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  calendarCheck:
    '<svg viewBox="0 0 24 24" class="icon icon--md" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>',
  arrowUpRight:
    '<svg viewBox="0 0 24 24" class="icon icon--sm" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
};
