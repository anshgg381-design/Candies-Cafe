import {
  ABOUT_PHOTOS,
  BUSINESS_INFO,
  FIND_US_PLATFORMS,
  GALLERY_PHOTOS,
  GIFT_BOX_OPTIONS,
  GUEST_REVIEWS,
  INSTAGRAM_POSTS,
  LOADER_FOOD_IMAGES,
  MASONRY_GALLERY_ITEMS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MONTHLY_SPECIAL,
} from './data.js';
import {
  filterGalleryItems,
  filterMenuItems,
  getMumbaiOpenStatus,
  getNextBouncingFoodIndex,
  interpolateKeyframes,
  lerp,
  resolveCursorVariant,
  validateGiftBoxOrder,
} from './logic.js';
import { renderCandiesEmblem, renderCategoryDoodle, UI_ICONS } from './icons.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   1. Shared Emblem Hydration & Footer Metadata
   ========================================================================== */
function hydrateBrandEmblems() {
  document.querySelectorAll('[data-emblem]').forEach((slot) => {
    const variant = slot.getAttribute('data-emblem') || 'light';
    const cls = slot.getAttribute('data-emblem-class') || '';
    slot.innerHTML = renderCandiesEmblem(variant, cls);
  });

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const hoursContainer = document.getElementById('footer-hours-list');
  if (hoursContainer) {
    hoursContainer.innerHTML = BUSINESS_INFO.hoursSchedule
      .map(
        (row) => `
        <div class="hours-row">
          <span class="hours-row__days">${escapeHtml(row.days)}</span>
          <span class="hours-row__leader" aria-hidden="true"></span>
          <span class="hours-row__time tabular-nums ${row.closed ? 'hours-row__time--closed' : ''}">
            ${escapeHtml(row.hours)}
          </span>
        </div>`
      )
      .join('');
  }
}

/* ==========================================================================
   2. Live Mumbai IST Open/Closed Status Bar + Top Marquee Sync
   ========================================================================== */
function renderMarquee(tickerText) {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const groupHtml = Array.from({ length: 10 })
    .map(
      () => `
      <span class="marquee-item">
        <span class="marquee-item__text">${escapeHtml(tickerText)}</span>
        <span class="marquee-item__sep" aria-hidden="true">-</span>
      </span>`
    )
    .join('');

  track.innerHTML = `
    <div class="marquee-group">${groupHtml}</div>
    <div class="marquee-group" aria-hidden="true">${groupHtml}</div>
  `;
}

function initLiveMumbaiStatus() {
  const bar = document.getElementById('hero-status-bar');
  const badgeEl = document.getElementById('status-badge-label');
  const detailEl = document.getElementById('status-detail-label');
  const todayEl = document.getElementById('status-today-hours');
  const timeEl = document.getElementById('status-ist-time');
  const drawerMeta = document.getElementById('mobile-drawer-meta');

  const sync = () => {
    const status = getMumbaiOpenStatus(new Date());
    renderMarquee(status.tickerText);

    if (bar) bar.setAttribute('data-status', status.state);
    if (badgeEl) badgeEl.textContent = status.badgeLabel;
    if (detailEl) detailEl.textContent = status.detailLabel;
    if (todayEl) todayEl.textContent = status.todayHours;
    if (timeEl) timeEl.textContent = status.istTimeFormatted;
    if (drawerMeta) {
      drawerMeta.textContent = `${BUSINESS_INFO.addressLine1} · ${status.shortLabel}`;
    }
  };

  sync();
  window.setInterval(sync, 30_000);
}

/* ==========================================================================
   3. Bouncing Food Preloader
   ========================================================================== */
function initFoodLoader() {
  const loader = document.getElementById('food-loader');
  const disc = document.getElementById('loader-disc');
  const imagesWrap = document.getElementById('loader-images');
  const labelEl = document.getElementById('loader-food-label');
  const dotsWrap = document.getElementById('loader-dots');
  const skipBtn = document.getElementById('loader-skip-btn');

  if (!loader || !disc || !imagesWrap || !labelEl || !dotsWrap) return;

  const params = new URLSearchParams(window.location.search);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (params.get('autostart') === '1' || reducedMotion) {
    loader.hidden = true;
    return;
  }

  let activeIndex = 0;
  let dismissed = false;

  imagesWrap.innerHTML = LOADER_FOOD_IMAGES.map(
    (food, idx) => `
      <img
        src="${escapeHtml(food.src)}"
        alt="${escapeHtml(food.label)}"
        class="food-loader__img ${idx === 0 ? 'is-active' : ''}"
        referrerpolicy="no-referrer"
      />`
  ).join('');

  dotsWrap.innerHTML = LOADER_FOOD_IMAGES.map(
    (_, idx) => `<span class="food-loader__dot ${idx === 0 ? 'is-active' : ''}"></span>`
  ).join('');

  const imgNodes = Array.from(imagesWrap.querySelectorAll('.food-loader__img'));
  const dotNodes = Array.from(dotsWrap.querySelectorAll('.food-loader__dot'));

  const applyFoodIndex = (index) => {
    const current = LOADER_FOOD_IMAGES[index] || LOADER_FOOD_IMAGES[0];
    disc.style.backgroundColor = current.ringColor;
    labelEl.textContent = current.label;
    imgNodes.forEach((img, idx) => img.classList.toggle('is-active', idx === index));
    dotNodes.forEach((dot, idx) => dot.classList.toggle('is-active', idx === index));
  };

  applyFoodIndex(0);

  disc.addEventListener('animationiteration', () => {
    if (dismissed) return;
    activeIndex = getNextBouncingFoodIndex(activeIndex, LOADER_FOOD_IMAGES.length);
    applyFoodIndex(activeIndex);
  });

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    loader.classList.add('is-dismissing');
    window.setTimeout(() => {
      loader.hidden = true;
    }, 450);
  };

  const timerId = window.setTimeout(dismiss, 2650);

  skipBtn?.addEventListener('click', () => {
    window.clearTimeout(timerId);
    dismiss();
  });
}

/* ==========================================================================
   4. Mobile Navigation Drawer
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const iconMenu = document.getElementById('mobile-icon-menu');
  const iconClose = document.getElementById('mobile-icon-close');

  if (!toggleBtn || !drawer) return;

  let isOpen = false;
  const setOpen = (next) => {
    isOpen = next;
    drawer.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    if (iconMenu) iconMenu.hidden = isOpen;
    if (iconClose) iconClose.hidden = !isOpen;
  };

  toggleBtn.addEventListener('click', () => setOpen(!isOpen));
  drawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      setOpen(false);
    }
  });
}

/* ==========================================================================
   5. Shared Lightbox Modal (Used by About Photos & Masonry Gallery)
   ========================================================================== */
function createLightboxController() {
  const backdrop = document.getElementById('lightbox-modal');
  const titleEl = document.getElementById('lightbox-title');
  const subtitleEl = document.getElementById('lightbox-subtitle');
  const counterEl = document.getElementById('lightbox-counter');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');

  let items = [];
  let activeIndex = 0;
  let isOpen = false;

  const renderActive = () => {
    const item = items[activeIndex];
    if (!item) return;
    if (titleEl) titleEl.textContent = item.title;
    if (subtitleEl) subtitleEl.textContent = item.subtitle;
    if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${items.length}`;
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
    }
    if (captionEl) captionEl.textContent = item.description || item.alt;

    const showNav = items.length > 1;
    if (prevBtn) prevBtn.hidden = !showNav;
    if (nextBtn) nextBtn.hidden = !showNav;
  };

  const open = (photoList, startIndex = 0) => {
    if (!backdrop || !photoList.length) return;
    items = photoList;
    activeIndex = Math.max(0, Math.min(startIndex, photoList.length - 1));
    isOpen = true;
    renderActive();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
  };

  const close = () => {
    if (!backdrop || !isOpen) return;
    isOpen = false;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  const navigate = (dir) => {
    if (!isOpen || items.length <= 1) return;
    activeIndex = (activeIndex + dir + items.length) % items.length;
    renderActive();
  };

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => navigate(-1));
  nextBtn?.addEventListener('click', () => navigate(1));
  backdrop?.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });

  window.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowRight') navigate(1);
    else if (event.key === 'ArrowLeft') navigate(-1);
  });

  return { open, close };
}

/* ==========================================================================
   6. About Section: Photo Click Viewer + Scroll-Splitting Animation
   ========================================================================== */
function initAboutPhotos(lightbox) {
  document.querySelectorAll('[data-about-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-about-photo')) || 0;
      lightbox.open(ABOUT_PHOTOS, idx);
    });
  });
}

/* ==========================================================================
   7. Showcase Strip (Tilted Coral Gift Card + 6 Tilted Cafe Photos)
   ========================================================================== */
function initShowcaseStrip(openGiftModal) {
  const track = document.getElementById('showcase-track');
  if (!track) return;

  const renderGroup = (isDuplicate) => {
    const giftCard = `
      <button
        type="button"
        class="showcase-card showcase-card--gift"
        data-open-gift
        ${isDuplicate ? 'tabindex="-1"' : ''}
      >
        <div class="showcase-card__gift-top">
          <span class="showcase-card__gift-icon">${UI_ICONS.gift}</span>
          <span class="showcase-card__gift-eyebrow">BAKERY BOXES</span>
        </div>
        <div>
          <h3 class="showcase-card__gift-title">Gift a Candies treat</h3>
          <p class="showcase-card__gift-desc">
            NOT SURE WHAT TO BRING TO A BANDRA HANGOUT? RESERVE A BOX OF DECORATED CUPCAKES
            OR A COUNTER VOUCHER.
          </p>
          <span class="showcase-card__gift-cta">Reserve a gift box →</span>
        </div>
      </button>
    `;

    const photoCards = GALLERY_PHOTOS.map(
      (photo) => `
      <figure
        class="showcase-card showcase-card--photo"
        style="--card-tilt: ${photo.tilt}deg"
      >
        <img
          src="${escapeHtml(photo.src)}"
          alt="${escapeHtml(photo.alt)}"
          class="showcase-card__img"
          referrerpolicy="no-referrer"
        />
        <div class="showcase-card__caption-wrap">
          <figcaption class="showcase-card__caption">${escapeHtml(photo.caption)}</figcaption>
        </div>
      </figure>`
    ).join('');

    return `<div class="showcase-strip__group" ${isDuplicate ? 'aria-hidden="true"' : ''}>${giftCard}${photoCards}</div>`;
  };

  track.innerHTML = renderGroup(false) + renderGroup(true);
  track.querySelectorAll('[data-open-gift]').forEach((btn) => {
    btn.addEventListener('click', openGiftModal);
  });
}

/* ==========================================================================
   8. Masonry Gallery Section (Before Menu)
   ========================================================================== */
function initMasonryGallery(lightbox) {
  const grid = document.getElementById('masonry-grid');
  const filterTabs = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  if (!grid) return;

  let activeCategory = 'all';

  const render = () => {
    const visibleItems = filterGalleryItems(MASONRY_GALLERY_ITEMS, activeCategory);
    grid.innerHTML = visibleItems
      .map(
        (item, idx) => `
        <figure class="masonry-item">
          <button
            type="button"
            class="masonry-card-btn"
            data-cursor="view"
            data-gallery-index="${idx}"
            aria-label="View ${escapeHtml(item.title)} in full size"
          >
            <div class="masonry-card__media ${escapeHtml(item.aspectClass)}">
              <img
                src="${escapeHtml(item.src)}"
                alt="${escapeHtml(item.alt)}"
                class="masonry-card__img"
                referrerpolicy="no-referrer"
              />
              <div class="masonry-card__scrim" aria-hidden="true"></div>
              <span class="masonry-card__zoom" aria-hidden="true">${UI_ICONS.maximize}</span>
              <figcaption class="masonry-card__caption">
                <p class="masonry-card__sub">${escapeHtml(item.subtitle)}</p>
                <p class="masonry-card__title">${escapeHtml(item.title)}</p>
              </figcaption>
            </div>
          </button>
        </figure>`
      )
      .join('');

    grid.querySelectorAll('[data-gallery-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-gallery-index')) || 0;
        lightbox.open(visibleItems, idx);
      });
    });
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.getAttribute('data-gallery-filter') || 'all';
      filterTabs.forEach((btn) => {
        const isSelected = btn === tab;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });
      render();
    });
  });

  render();
}

/* ==========================================================================
   9. Counter Menu Section (Clean 2-Column Sheet — Zero Add-to-Tray Controls)
   ========================================================================== */
function initCounterMenu() {
  const tabsWrap = document.getElementById('menu-tabs');
  const searchInput = document.getElementById('menu-search-input');
  const vegBtn = document.getElementById('menu-veg-btn');
  const contentWrap = document.getElementById('menu-content');

  if (!tabsWrap || !contentWrap) return;

  let selectedCategory = 'all';
  let vegOnly = false;
  let searchQuery = '';

  const tabsData = [
    { id: 'all', label: 'All Items' },
    ...MENU_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.shortLabel })),
  ];

  tabsWrap.innerHTML = tabsData
    .map(
      (tab) => `
      <button
        type="button"
        role="tab"
        aria-selected="${tab.id === 'all' ? 'true' : 'false'}"
        data-menu-category="${escapeHtml(tab.id)}"
        class="menu-tab ${tab.id === 'all' ? 'is-active' : ''}"
      >
        ${escapeHtml(tab.label)}
      </button>`
    )
    .join('');

  const leftCategories = MENU_CATEGORIES.filter((c) => c.column === 'left');
  const rightCategories = MENU_CATEGORIES.filter((c) => c.column === 'right');

  const renderCategoryBlock = (cat, items) => {
    const catItems = items.filter((item) => item.category === cat.id);
    if (!catItems.length) return '';

    return `
      <div class="menu-category">
        <div class="menu-category__head">
          ${renderCategoryDoodle(cat.iconType)}
          <h3 class="menu-category__title">${escapeHtml(cat.title)}</h3>
        </div>
        <ul class="menu-list">
          ${catItems
            .map(
              (item) => `
              <li class="menu-row">
                <span class="menu-row__name">
                  ${escapeHtml(item.name)}
                  ${item.veg ? '<span class="menu-row__veg">Veg</span>' : ''}
                </span>
                <span class="menu-row__leader" aria-hidden="true"></span>
                <span class="menu-row__price tabular-nums">${escapeHtml(item.priceLabel)}</span>
              </li>`
            )
            .join('')}
        </ul>
      </div>`;
  };

  const updateControlsUi = () => {
    tabsWrap.querySelectorAll('[data-menu-category]').forEach((btn) => {
      const active = btn.getAttribute('data-menu-category') === selectedCategory;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (vegBtn) {
      vegBtn.classList.toggle('is-active', vegOnly);
      vegBtn.setAttribute('aria-pressed', String(vegOnly));
    }
    if (searchInput && searchInput.value !== searchQuery) {
      searchInput.value = searchQuery;
    }
  };

  const renderMenu = () => {
    const filtered = filterMenuItems(MENU_ITEMS, {
      category: selectedCategory,
      vegOnly,
      query: searchQuery,
    });

    if (filtered.length === 0) {
      contentWrap.innerHTML = `
        <div class="menu-empty">
          <p class="menu-empty__title">No dishes matched that filter</p>
          <p class="menu-empty__text">
            Try clearing your search or switching back to all counter categories.
          </p>
          <button type="button" id="menu-reset-btn" class="menu-empty__btn">
            Reset Menu Filters
          </button>
        </div>`;
      document.getElementById('menu-reset-btn')?.addEventListener('click', () => {
        selectedCategory = 'all';
        vegOnly = false;
        searchQuery = '';
        updateControlsUi();
        renderMenu();
      });
      return;
    }

    const showSpecial = selectedCategory === 'all' && !searchQuery.trim();
    const specialHtml = showSpecial
      ? `
        <div class="monthly-special">
          <h3 class="monthly-special__eyebrow">${escapeHtml(MONTHLY_SPECIAL.eyebrow)}</h3>
          <p class="monthly-special__title">${escapeHtml(MONTHLY_SPECIAL.title)}</p>
          <p class="monthly-special__body">
            <em class="monthly-special__lead">${escapeHtml(MONTHLY_SPECIAL.lead)}</em>
            ${escapeHtml(MONTHLY_SPECIAL.body)}
          </p>
          <div>
            <span class="monthly-special__price tabular-nums">${escapeHtml(MONTHLY_SPECIAL.priceLabel)}</span>
          </div>
        </div>`
      : '';

    const leftHtml = leftCategories.map((c) => renderCategoryBlock(c, filtered)).join('');
    const rightHtml = rightCategories.map((c) => renderCategoryBlock(c, filtered)).join('');

    contentWrap.innerHTML = `
      <div class="menu-grid">
        <div>
          ${specialHtml}
          ${leftHtml}
        </div>
        <div class="menu-right-col">
          <div>${rightHtml}</div>
          <div class="menu-callout">
            <div class="menu-callout__copy">
              <p class="menu-callout__lead">ALREADY GETTING HUNGRY?</p>
              <p class="menu-callout__text">
                DROP BY BANDRA RECLAMATION NEAR LILAVATI HOSPITAL AND PICK YOUR FAVOURITES FRESH
                FROM THE GLASS COUNTER.
              </p>
            </div>
            <a
              href="${escapeHtml(BUSINESS_INFO.mapsUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="oval-cta oval-cta--menu"
            >
              GET DIRECTIONS
            </a>
          </div>
        </div>
      </div>`;
  };

  tabsWrap.querySelectorAll('[data-menu-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.getAttribute('data-menu-category') || 'all';
      updateControlsUi();
      renderMenu();
    });
  });

  searchInput?.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    renderMenu();
  });

  vegBtn?.addEventListener('click', () => {
    vegOnly = !vegOnly;
    updateControlsUi();
    renderMenu();
  });

  renderMenu();
}

/* ==========================================================================
   10. Sticky Reviews Section
   ========================================================================== */
function initReviewsSection() {
  const stack = document.getElementById('reviews-stack');
  if (!stack) return;

  stack.innerHTML = GUEST_REVIEWS.map((review, index) => {
    const isOdd = index % 2 === 0;
    const starsHtml = Array.from({ length: 5 }, (_, starIdx) =>
      starIdx < review.rating ? UI_ICONS.starFilled : UI_ICONS.starEmpty
    ).join('');

    return `
      <article
        class="review-card ${isOdd ? 'review-card--odd' : 'review-card--even'}"
        data-review-side="${isOdd ? 'odd' : 'even'}"
      >
        <div class="review-card__stars" aria-label="Rated ${review.rating} out of 5 stars">
          ${starsHtml}
        </div>
        <p class="review-card__text">${escapeHtml(review.text)}</p>
        <div class="review-card__footer">
          <span>${escapeHtml(review.author)}</span>
          <span>${escapeHtml(review.context)}</span>
        </div>
      </article>`;
  }).join('');
}

/* ==========================================================================
   11. Instagram Feed Section & Post Detail Modal
   ========================================================================== */
function initInstagramSection() {
  const grid = document.getElementById('instagram-grid');
  const backdrop = document.getElementById('instagram-modal');
  const imgEl = document.getElementById('ig-modal-img');
  const captionEl = document.getElementById('ig-modal-caption');
  const likesEl = document.getElementById('ig-modal-likes');
  const timestampEl = document.getElementById('ig-modal-timestamp');
  const linkEl = document.getElementById('ig-modal-link');
  const closeBtn = document.getElementById('ig-modal-close-btn');

  if (!grid) return;

  let posts = INSTAGRAM_POSTS.slice(0, 6);
  let modalOpen = false;

  const openPost = (post) => {
    if (!backdrop || !post) return;
    if (imgEl) {
      imgEl.src = post.image;
      imgEl.alt = post.alt;
    }
    if (captionEl) captionEl.textContent = post.caption;
    if (likesEl) likesEl.textContent = post.likes;
    if (timestampEl) timestampEl.textContent = post.timestamp;
    if (linkEl) linkEl.href = post.permalink;
    modalOpen = true;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (!backdrop || !modalOpen) return;
    modalOpen = false;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  const renderGrid = () => {
    grid.innerHTML = posts
      .slice(0, 6)
      .map(
        (post, idx) => `
        <article class="ig-post">
          <button
            type="button"
            class="ig-post__media-btn"
            data-cursor="view"
            data-ig-index="${idx}"
            aria-label="Open Instagram post: ${escapeHtml(post.alt)}"
          >
            <img
              src="${escapeHtml(post.image)}"
              alt="${escapeHtml(post.alt)}"
              class="ig-post__img"
              referrerpolicy="no-referrer"
            />
            <div class="ig-post__hover-overlay" aria-hidden="true">
              <span class="ig-post__stat tabular-nums">${UI_ICONS.heartFilled}${escapeHtml(post.likes)}</span>
              <span class="ig-post__stat tabular-nums">${UI_ICONS.commentFilled}${escapeHtml(post.comments)}</span>
            </div>
          </button>
          <div class="ig-post__body">
            <p class="ig-post__caption">${escapeHtml(post.caption)}</p>
            <div class="ig-post__meta">
              <div class="ig-post__counts tabular-nums">
                <span class="ig-post__likes">${UI_ICONS.heart}${escapeHtml(post.likes)}</span>
                <span class="ig-post__comments">${UI_ICONS.comment}${escapeHtml(post.comments)}</span>
              </div>
              <a
                href="${escapeHtml(post.permalink)}"
                target="_blank"
                rel="noopener noreferrer"
                class="ig-post__date"
              >
                ${escapeHtml(post.timestamp)}
              </a>
            </div>
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('[data-ig-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-ig-index')) || 0;
        openPost(posts[idx]);
      });
    });
  };

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', (event) => {
    if (event.target === backdrop) closeModal();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalOpen) closeModal();
  });

  renderGrid();

  // Optional live feed refresh if server provides /api/instagram (fails silently on purely static hosting)
  fetch('/api/instagram')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.posts) && data.posts.length > 0) {
        posts = data.posts.slice(0, 6);
        renderGrid();
      }
    })
    .catch(() => {
      // Curated @candiescafe posts remain rendered seamlessly
    });
}

/* ==========================================================================
   12. Find Us On Modal (Zomato for Order & Swiggy for Reservation)
   ========================================================================== */
function initFindUsModal() {
  const backdrop = document.getElementById('find-us-modal');
  const grid = document.getElementById('find-us-platforms');
  const closeBtn = document.getElementById('find-us-close-btn');

  if (!backdrop || !grid) return;

  grid.innerHTML = FIND_US_PLATFORMS.map((platform) => {
    const isZomato = platform.id === 'zomato';
    return `
      <a
        href="${escapeHtml(platform.href)}"
        target="_blank"
        rel="noopener noreferrer"
        class="platform-card"
      >
        <div>
          <div class="platform-card__top">
            <span
              class="platform-card__badge"
              style="background-color: ${escapeHtml(platform.accentColor)}"
              aria-hidden="true"
            >
              ${isZomato ? UI_ICONS.shoppingBag : UI_ICONS.calendarCheck}
            </span>
            <span class="platform-card__arrow" aria-hidden="true">${UI_ICONS.arrowUpRight}</span>
          </div>
          <p class="platform-card__purpose" style="color: ${escapeHtml(platform.accentColor)}">
            ${escapeHtml(platform.purpose)}
          </p>
          <h3 class="platform-card__name">${escapeHtml(platform.name)}</h3>
          <p class="platform-card__desc">${escapeHtml(platform.description)}</p>
        </div>
        <span class="platform-card__cta">
          <span>${escapeHtml(platform.ctaLabel)}</span>
          ${UI_ICONS.arrowUpRight}
        </span>
      </a>`;
  }).join('');

  let isOpen = false;
  const open = () => {
    isOpen = true;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
  };
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-open-find-us]').forEach((btn) => {
    btn.addEventListener('click', open);
  });

  closeBtn?.addEventListener('click', close);
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) close();
  });
}

/* ==========================================================================
   13. Gift Box & Voucher Reservation Modal
   ========================================================================== */
function initGiftModal() {
  const backdrop = document.getElementById('gift-modal');
  const form = document.getElementById('gift-form');
  const tiersWrap = document.getElementById('gift-tiers');
  const confirmBox = document.getElementById('gift-confirmation');
  const confirmCode = document.getElementById('gift-confirm-code');
  const confirmRecipient = document.getElementById('gift-confirm-recipient');
  const closeBtn = document.getElementById('gift-close-btn');
  const cancelBtn = document.getElementById('gift-cancel-btn');
  const doneBtn = document.getElementById('gift-done-btn');

  const senderErr = document.getElementById('gift-error-sender');
  const recipientErr = document.getElementById('gift-error-recipient');
  const phoneErr = document.getElementById('gift-error-phone');

  if (!backdrop || !form || !tiersWrap) return { open: () => {} };

  let selectedTier = GIFT_BOX_OPTIONS[0].id;
  let isOpen = false;

  const renderTiers = () => {
    tiersWrap.innerHTML = GIFT_BOX_OPTIONS.map((option) => {
      const active = option.id === selectedTier;
      return `
        <label class="gift-tier ${active ? 'is-selected' : ''}">
          <div class="gift-tier__left">
            <input
              type="radio"
              name="boxTier"
              value="${escapeHtml(option.id)}"
              class="gift-tier__radio"
              ${active ? 'checked' : ''}
            />
            <div>
              <span class="gift-tier__label">${escapeHtml(option.label)}</span>
              <span class="gift-tier__desc">${escapeHtml(option.desc)}</span>
            </div>
          </div>
          <span class="gift-tier__price tabular-nums">${escapeHtml(option.price)}</span>
        </label>`;
    }).join('');

    tiersWrap.querySelectorAll('input[name="boxTier"]').forEach((radio) => {
      radio.addEventListener('change', (event) => {
        selectedTier = event.target.value;
        renderTiers();
      });
    });
  };

  const setFieldError = (el, message) => {
    if (!el) return;
    if (message) {
      el.textContent = message;
      el.hidden = false;
    } else {
      el.textContent = '';
      el.hidden = true;
    }
  };

  const resetModalState = () => {
    setFieldError(senderErr, '');
    setFieldError(recipientErr, '');
    setFieldError(phoneErr, '');
    form.hidden = false;
    if (confirmBox) confirmBox.hidden = true;
  };

  const open = () => {
    resetModalState();
    isOpen = true;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    resetModalState();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      senderName: String(formData.get('senderName') || ''),
      recipientName: String(formData.get('recipientName') || ''),
      phone: String(formData.get('phone') || ''),
      boxTier: selectedTier,
      note: String(formData.get('note') || ''),
    };

    const result = validateGiftBoxOrder(payload);
    if (!result.valid) {
      setFieldError(senderErr, result.errors.senderName || '');
      setFieldError(recipientErr, result.errors.recipientName || '');
      setFieldError(phoneErr, result.errors.phone || '');
      return;
    }

    setFieldError(senderErr, '');
    setFieldError(recipientErr, '');
    setFieldError(phoneErr, '');

    if (confirmCode) confirmCode.textContent = result.referenceCode || 'CND-2026';
    if (confirmRecipient) confirmRecipient.textContent = payload.recipientName.trim();
    form.hidden = true;
    if (confirmBox) confirmBox.hidden = false;
  });

  renderTiers();

  document.querySelectorAll('[data-open-gift]').forEach((btn) => {
    btn.addEventListener('click', open);
  });

  closeBtn?.addEventListener('click', close);
  cancelBtn?.addEventListener('click', close);
  doneBtn?.addEventListener('click', close);
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) close();
  });

  return { open };
}

/* ==========================================================================
   14. Smooth Scroll-Driven Motion (About Photo Split + Reviews Card Scrub)
   ========================================================================== */
function initScrollMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aboutSection = document.getElementById('about');
  const aboutLeft = document.getElementById('about-photo-left');
  const aboutRight = document.getElementById('about-photo-right');

  const reviewsSection = document.getElementById('reviews');
  const reviewCards = Array.from(document.querySelectorAll('[data-review-side]'));

  const computeSectionProgress = (el) => {
    const rect = el.getBoundingClientRect();
    const total = window.innerHeight + rect.height;
    if (total <= 0) return 0;
    const raw = (window.innerHeight - rect.top) / total;
    return Math.max(0, Math.min(1, raw));
  };

  if (reducedMotion) {
    if (aboutLeft) aboutLeft.style.transform = 'translate3d(-24px, -16px, 0) rotate(-8.5deg)';
    if (aboutRight) aboutRight.style.transform = 'translate3d(24px, 18px, 0) rotate(8.5deg)';
    return;
  }

  let currentAboutProgress = aboutSection ? computeSectionProgress(aboutSection) : 0;
  let targetAboutProgress = currentAboutProgress;
  let currentReviewProgress = reviewsSection ? computeSectionProgress(reviewsSection) : 0;
  let targetReviewProgress = currentReviewProgress;
  let rafId = null;

  const applyTransforms = () => {
    if (aboutLeft && aboutRight) {
      const stops = [0.1, 0.52, 0.9];
      const lx = interpolateKeyframes(currentAboutProgress, stops, [46, -24, -64]);
      const ly = interpolateKeyframes(currentAboutProgress, stops, [10, -16, -34]);
      const lr = interpolateKeyframes(currentAboutProgress, stops, [-1.5, -8.5, -13]);

      const rx = interpolateKeyframes(currentAboutProgress, stops, [-46, 24, 64]);
      const ry = interpolateKeyframes(currentAboutProgress, stops, [-10, 18, 36]);
      const rr = interpolateKeyframes(currentAboutProgress, stops, [1.5, 8.5, 13]);

      aboutLeft.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0) rotate(${lr.toFixed(2)}deg)`;
      aboutRight.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) rotate(${rr.toFixed(2)}deg)`;
    }

    if (reviewCards.length > 0) {
      const oddRot = interpolateKeyframes(currentReviewProgress, [0.1, 0.9], [0, -5.5]);
      const evenRot = interpolateKeyframes(currentReviewProgress, [0.1, 0.9], [0, 5.5]);
      reviewCards.forEach((card) => {
        const rot = card.getAttribute('data-review-side') === 'odd' ? oddRot : evenRot;
        card.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      });
    }
  };

  const tick = () => {
    currentAboutProgress = lerp(currentAboutProgress, targetAboutProgress, 0.14);
    currentReviewProgress = lerp(currentReviewProgress, targetReviewProgress, 0.16);
    applyTransforms();

    const stillMoving =
      Math.abs(currentAboutProgress - targetAboutProgress) > 0.0005 ||
      Math.abs(currentReviewProgress - targetReviewProgress) > 0.0005;

    if (stillMoving) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      currentAboutProgress = targetAboutProgress;
      currentReviewProgress = targetReviewProgress;
      applyTransforms();
      rafId = null;
    }
  };

  const scheduleUpdate = () => {
    if (aboutSection) targetAboutProgress = computeSectionProgress(aboutSection);
    if (reviewsSection) targetReviewProgress = computeSectionProgress(reviewsSection);
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  applyTransforms();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
}

/* ==========================================================================
   15. Custom Desktop Cursor (Fine-Pointer Only)
   ========================================================================== */
function initCustomCursor() {
  const container = document.getElementById('custom-cursor');
  const ring = document.getElementById('cursor-ring');
  const dot = document.getElementById('cursor-dot');

  if (!container || !ring || !dot) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  container.hidden = false;
  document.documentElement.classList.add('has-custom-cursor');

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let pressed = false;
  let visible = false;

  const renderCursor = () => {
    ringX = lerp(ringX, targetX, 0.22);
    ringY = lerp(ringY, targetY, 0.22);

    const ringScale = pressed ? 0.84 : 1;
    const dotScale = pressed ? 0.72 : 1;

    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ringScale})`;
    dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${dotScale})`;

    window.requestAnimationFrame(renderCursor);
  };

  window.addEventListener(
    'mousemove',
    (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        container.classList.add('is-visible');
      }

      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const isTextInput = Boolean(
        target.closest('input, textarea, [contenteditable="true"], select')
      );
      const isMediaCard = Boolean(
        target.closest('#gallery figure button, #instagram article button, [data-cursor="view"]')
      );
      const isInteractive = Boolean(
        target.closest('a, button, [role="button"], [role="tab"], label')
      );

      const variant = resolveCursorVariant({ isTextInput, isMediaCard, isInteractive });
      container.setAttribute('data-variant', variant);
    },
    { passive: true }
  );

  window.addEventListener('mousedown', () => {
    pressed = true;
  });
  window.addEventListener('mouseup', () => {
    pressed = false;
  });
  document.addEventListener('mouseleave', () => {
    visible = false;
    container.classList.remove('is-visible');
  });
  document.addEventListener('mouseenter', () => {
    visible = true;
    container.classList.add('is-visible');
  });

  window.requestAnimationFrame(renderCursor);
}

/* ==========================================================================
   16. Scroll Reveal Observer
   ========================================================================== */
function initScrollReveals() {
  const nodes = Array.from(document.querySelectorAll('.reveal'));
  if (!nodes.length) return;

  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    nodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Boot Application
   ========================================================================== */
function boot() {
  hydrateBrandEmblems();
  initLiveMumbaiStatus();
  initFoodLoader();
  initMobileDrawer();

  const lightbox = createLightboxController();
  const giftModal = initGiftModal();

  initAboutPhotos(lightbox);
  initShowcaseStrip(giftModal.open);
  initMasonryGallery(lightbox);
  initCounterMenu();
  initReviewsSection();
  initInstagramSection();
  initFindUsModal();
  initScrollMotion();
  initCustomCursor();
  initScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
