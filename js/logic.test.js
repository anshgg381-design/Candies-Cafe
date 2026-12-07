import test from 'node:test';
import assert from 'node:assert/strict';
import { MASONRY_GALLERY_ITEMS, MENU_ITEMS } from './data.js';
import {
  filterGalleryItems,
  filterMenuItems,
  getMumbaiOpenStatus,
  getNextBouncingFoodIndex,
  interpolateKeyframes,
  resolveCursorVariant,
  validateGiftBoxOrder,
} from './logic.js';

test('getMumbaiOpenStatus returns open during Bandra afternoon hours', () => {
  const wedAfternoonUtc = new Date(Date.UTC(2026, 11, 9, 8, 30, 0));
  const status = getMumbaiOpenStatus(wedAfternoonUtc);
  assert.equal(status.state, 'open');
  assert.equal(status.badgeLabel, 'OPEN NOW');
  assert.equal(status.todayHours, '8:30 AM – 10:00 PM');
  assert.equal(status.istTimeFormatted, '2:00 PM IST');
  assert.match(status.tickerText, /OPEN NOW UNTIL 10:00 PM/);
});

test('getMumbaiOpenStatus returns closing-soon within final hour on Friday', () => {
  const friLateUtc = new Date(Date.UTC(2026, 11, 11, 16, 30, 0));
  const status = getMumbaiOpenStatus(friLateUtc);
  assert.equal(status.state, 'closing-soon');
  assert.equal(status.badgeLabel, 'CLOSING SOON');
  assert.equal(status.todayHours, '8:30 AM – 10:30 PM');
  assert.equal(status.istTimeFormatted, '10:00 PM IST');
  assert.match(status.tickerText, /10:30 PM/);
});

test('getMumbaiOpenStatus marks Mondays closed', () => {
  const monNoonUtc = new Date(Date.UTC(2026, 11, 7, 6, 30, 0));
  const status = getMumbaiOpenStatus(monNoonUtc);
  assert.equal(status.state, 'closed');
  assert.equal(status.badgeLabel, 'CLOSED');
  assert.equal(status.todayHours, 'Closed Mondays');
  assert.match(status.tickerText, /CLOSED MONDAYS/);
});

test('filterMenuItems filters by category, veg flag, and search text', () => {
  const quicheVeg = filterMenuItems(MENU_ITEMS, {
    category: 'quiches-salads',
    vegOnly: true,
    query: 'quiche',
  });
  assert.equal(quicheVeg.length, 1);
  assert.equal(quicheVeg[0].name, 'SPINACH & MUSHROOM QUICHE (LARGE)');
});

test('filterGalleryItems returns all items or filters cleanly by interior, terrace, or food', () => {
  assert.equal(filterGalleryItems(MASONRY_GALLERY_ITEMS, 'all').length, MASONRY_GALLERY_ITEMS.length);
  const terraces = filterGalleryItems(MASONRY_GALLERY_ITEMS, 'terrace');
  assert.ok(terraces.length >= 2);
  assert.ok(terraces.every((item) => item.category === 'terrace'));
  const foods = filterGalleryItems(MASONRY_GALLERY_ITEMS, 'food');
  assert.ok(foods.length >= 4);
  assert.ok(foods.every((item) => item.category === 'food'));
});

test('getNextBouncingFoodIndex cycles through food badges and wraps cleanly', () => {
  assert.equal(getNextBouncingFoodIndex(0, 5), 1);
  assert.equal(getNextBouncingFoodIndex(4, 5), 0);
  assert.equal(getNextBouncingFoodIndex(0, 0), 0);
});

test('resolveCursorVariant prioritizes text, then media view, then interactive pointer', () => {
  assert.equal(resolveCursorVariant({ isTextInput: true, isMediaCard: true, isInteractive: true }), 'text');
  assert.equal(resolveCursorVariant({ isTextInput: false, isMediaCard: true, isInteractive: true }), 'view');
  assert.equal(resolveCursorVariant({ isTextInput: false, isMediaCard: false, isInteractive: true }), 'pointer');
  assert.equal(resolveCursorVariant({ isTextInput: false, isMediaCard: false, isInteractive: false }), 'default');
});

test('interpolateKeyframes clamps and interpolates multi-stop scroll motion cleanly', () => {
  assert.equal(interpolateKeyframes(0, [0.1, 0.5, 0.9], [46, -24, -64]), 46);
  assert.equal(interpolateKeyframes(0.5, [0.1, 0.5, 0.9], [46, -24, -64]), -24);
  assert.equal(interpolateKeyframes(1, [0.1, 0.5, 0.9], [46, -24, -64]), -64);
});

test('validateGiftBoxOrder rejects empty inputs and accepts valid details', () => {
  const bad = validateGiftBoxOrder({
    senderName: '',
    recipientName: 'A',
    phone: '123',
    boxTier: 'cupcake-6',
    note: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.senderName);
  assert.ok(bad.errors.recipientName);
  assert.ok(bad.errors.phone);

  const good = validateGiftBoxOrder({
    senderName: 'Aarav',
    recipientName: 'Sana',
    phone: '+91 98204 26296',
    boxTier: 'bakery-classic',
    note: 'Happy Birthday!',
  });
  assert.equal(good.valid, true);
  assert.equal(good.referenceCode, 'CND-AAR6296');
});
