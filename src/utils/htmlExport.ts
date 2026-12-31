import {
  BRAND_CONFIG,
  DELIVERY_AREAS,
  DELIVERY_TIME_SLOTS,
  MEDIA_ASSETS,
  SUBSCRIPTION_PLANS,
  WEEKLY_MENU_BY_DIET,
} from '../config/kitchen';

/**
 * Returns true when the URL query enables the hidden owner export tool.
 * Example: https://your-site.com/?download=1
 */
export function shouldShowOwnerExport(search: string): boolean {
  const params = new URLSearchParams(search);
  return (
    params.get('download') === '1' ||
    params.get('export') === '1' ||
    params.get('owner') === '1'
  );
}

/**
 * Generates a clean download filename from the brand name.
 */
export function buildStandaloneFilename(brandName: string = BRAND_CONFIG.name): string {
  const slug = brandName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug || 'website'}.html`;
}

/**
 * Formats byte counts cleanly for display inside the owner export bar.
 */
export function formatByteSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Safely serializes JSON for embedding inside a <script> block.
 */
export function safeJsonForScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Collects all same-origin compiled CSS rules (Tailwind v4 + custom theme).
 */
function collectInlineCss(): string {
  const chunks: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const rules = sheet.cssRules;
      if (!rules) continue;
      for (const rule of Array.from(rules)) {
        chunks.push(rule.cssText);
      }
    } catch {
      // Skip cross-origin sheets like Google Fonts (kept as <link> in head)
    }
  }
  return chunks.join('\n');
}

/**
 * Fetches an image URL and converts it into a base64 data URI.
 */
async function imageUrlToDataUri(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not load image: ${url}`);
  }
  const blob = await response.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error(`Failed to convert image: ${url}`));
      }
    };
    reader.onerror = () => reject(new Error(`Failed reading image blob: ${url}`));
    reader.readAsDataURL(blob);
  });
}

/**
 * Builds the zero-dependency interactive runtime embedded inside the downloaded HTML file
 * so tabs, dietary filters, poster zoom, pricing toggle, FAQ, mobile menu, and WhatsApp
 * booking drawer all work offline when opened directly from disk.
 */
function buildStandaloneRuntimeScript(): string {
  const payload = {
    brand: BRAND_CONFIG,
    areas: DELIVERY_AREAS,
    timeSlots: DELIVERY_TIME_SLOTS,
    plans: SUBSCRIPTION_PLANS,
    weeklyMenu: WEEKLY_MENU_BY_DIET,
    posterTiffinKey: 'posterTiffinService',
    posterCafeKey: 'posterCafeMenu',
  };

  return `
(function () {
  var DATA = ${safeJsonForScript(payload)};
  var state = {
    day: 'Mon',
    diet: 'classic',
    mealSlot: 'lunch',
    planId: 'trial',
    qty: 1,
    drawerOpen: false
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatInr(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function calcSavingsPct(price, regular) {
    if (!regular || regular <= price) return 0;
    return Math.round(((regular - price) / regular) * 100);
  }

  // Ensure reveal sections are visible when opened standalone
  document.querySelectorAll('.reveal').forEach(function (el) {
    el.classList.add('is-visible');
  });

  // Update live Bhopal kitchen status copy
  (function updateStatus() {
    var hour = new Date().getHours();
    var targetText = hour < DATA.brand.lunchCutoffHour
      ? "Kitchen Open in Bhopal • Accepting Today's Lunch Orders (Cutoff: " + DATA.brand.lunchCutoffLabel + ")"
      : "Kitchen Open in Bhopal • Accepting Tomorrow's Lunch Orders (Cutoff: " + DATA.brand.lunchCutoffLabel + ")";
    document.querySelectorAll('#top span').forEach(function (sp) {
      if (sp.textContent && sp.textContent.indexOf('Kitchen Open in Bhopal') === 0) {
        sp.textContent = targetText;
      }
    });
  })();

  // Mobile Menu Toggle
  var menuBtn = document.querySelector('header button[aria-label*="navigation menu"]');
  if (menuBtn) {
    var mobileNav = null;
    menuBtn.addEventListener('click', function () {
      if (mobileNav) {
        mobileNav.remove();
        mobileNav = null;
        menuBtn.setAttribute('aria-expanded', 'false');
        return;
      }
      var header = document.querySelector('header');
      mobileNav = document.createElement('div');
      mobileNav.className = 'lg:hidden bg-white border-t border-[#EAE4DC] px-4 pt-3 pb-5 shadow-warm-md';
      var links = Array.from(document.querySelectorAll('header nav a')).map(function (a) {
        return '<a href="' + esc(a.getAttribute('href') || '#') + '" class="block px-3 py-3 rounded-xl text-[15px] font-medium text-[#262936] hover:bg-[#FAF8F5]">' + esc(a.textContent || '') + '</a>';
      }).join('');
      mobileNav.innerHTML = '<nav class="flex flex-col space-y-1">' + links + '</nav>' +
        '<button type="button" data-open-drawer="trial" class="mt-3 w-full inline-flex items-center justify-center py-3 px-5 rounded-full bg-[#D96B52] text-white text-[14px] font-semibold cursor-pointer">Book Trial Meal</button>';
      header.appendChild(mobileNav);
      menuBtn.setAttribute('aria-expanded', 'true');
      mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          if (mobileNav) { mobileNav.remove(); mobileNav = null; }
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
      var mCta = mobileNav.querySelector('[data-open-drawer]');
      if (mCta) {
        mCta.addEventListener('click', function () {
          if (mobileNav) { mobileNav.remove(); mobileNav = null; }
          menuBtn.setAttribute('aria-expanded', 'false');
          openBookingDrawer('trial');
        });
      }
    });
  }

  // Smooth anchor scrolling for Hero buttons
  document.querySelectorAll('button').forEach(function (btn) {
    var txt = (btn.textContent || '').trim();
    if (txt === 'Explore Plans') {
      btn.addEventListener('click', function () {
        var el = document.getElementById('plans');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else if (txt === 'See Weekly Menu') {
      btn.addEventListener('click', function () {
        var el = document.getElementById('weekly-menu');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });

  // Weekly Menu renderer
  var tabPanel = document.querySelector('#weekly-menu [role="tabpanel"]');
  function renderWeeklyMenu() {
    var dayData = DATA.weeklyMenu[state.diet][state.day];
    if (!dayData || !tabPanel) return;

    // Update dietary buttons
    document.querySelectorAll('#weekly-menu [aria-label="Dietary preference filter"] button').forEach(function (b) {
      var label = (b.textContent || '').trim();
      var id = label.indexOf('Jain') >= 0 ? 'jain' : label.indexOf('Light') >= 0 ? 'light' : 'classic';
      var active = id === state.diet;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.className = 'px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ' +
        (active ? 'bg-[#4F776B] text-white shadow-sm' : 'text-[#5B6170] hover:text-[#262936] hover:bg-[#FAF8F5]');
    });

    // Update day tabs
    document.querySelectorAll('#weekly-menu [role="tab"]').forEach(function (t) {
      var day = (t.textContent || '').replace('★', '').trim();
      var active = day === state.day;
      var isSun = day === 'Sun';
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.className = 'relative px-5 py-3 rounded-2xl text-[14px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 border cursor-pointer ' +
        (active
          ? 'bg-[#D96B52] border-[#D96B52] text-white shadow-warm-md -translate-y-0.5'
          : isSun
            ? 'bg-[#F4E4C1]/45 border-[#E8D5A8] text-[#262936] hover:bg-[#F4E4C1]/75'
            : 'bg-white border-[#EAE4DC] text-[#5B6170] hover:text-[#262936]');
      t.innerHTML = esc(day) + (isSun && !active ? ' <span class="ml-1 text-[11px] font-semibold text-[#8C6A22]">★</span>' : '');
    });

    var heading = tabPanel.querySelector('h3');
    if (heading) heading.textContent = dayData.fullDay;
    var themeSpan = heading && heading.parentElement ? heading.parentElement.querySelector('span:last-child') : null;
    if (themeSpan) themeSpan.textContent = dayData.theme;
    var bookBtn = tabPanel.querySelector('button');
    if (bookBtn && (bookBtn.textContent || '').indexOf('Book ') === 0) {
      bookBtn.textContent = "Book " + dayData.fullDay + "'s Tiffin →";
    }

    var cards = tabPanel.querySelectorAll('article');
    var meals = [dayData.breakfast, dayData.lunch, dayData.dinner];
    meals.forEach(function (meal, idx) {
      var card = cards[idx];
      if (!card || !meal) return;
      card.className = 'rounded-[22px] p-6 sm:p-7 flex flex-col transition-all duration-300 border ' +
        (meal.isSundaySpecial ? 'bg-[#FFFDF8] border-[#E8D09B] shadow-warm-md' : 'bg-white border-[#EAE4DC] shadow-warm-sm');
      var h4 = card.querySelector('h4');
      if (h4) h4.textContent = meal.title;
      var slotSpan = card.querySelector('div > span:first-child');
      if (slotSpan) {
        slotSpan.textContent = meal.slotLabel;
        slotSpan.className = 'font-semibold inline-flex items-center gap-1.5 ' + (meal.isSundaySpecial ? 'text-[#8C6A22]' : 'text-[#4F776B]');
      }
      var timeSpan = card.querySelector('div > span:last-child');
      if (timeSpan) timeSpan.textContent = meal.timeWindow;
      var ul = card.querySelector('ul');
      if (ul) {
        ul.innerHTML = meal.items.map(function (it) {
          return '<li class="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#5B6170]"><span aria-hidden="true" class="mt-2 w-1.5 h-1.5 rounded-full bg-[#D96B52]/75 shrink-0"></span><span>' + esc(it) + '</span></li>';
        }).join('');
      }
      var footer = card.lastElementChild;
      if (footer) {
        var cal = footer.lastElementChild;
        if (cal) cal.textContent = meal.calories;
        var spiceDots = meal.spice === 'Mild' ? 1 : 2;
        var dots = '<span class="inline-flex items-center gap-0.5 ml-1" aria-hidden="true">' +
          [1, 2, 3].map(function (d) {
            return '<span class="w-1.5 h-1.5 rounded-full ' + (d <= spiceDots ? 'bg-[#D96B52]' : 'bg-[#EAE4DC]') + '"></span>';
          }).join('') + '</span>';
        var spiceEl = footer.firstElementChild;
        if (spiceEl) spiceEl.innerHTML = esc(meal.spice) + dots;
      }
    });
  }

  document.querySelectorAll('#weekly-menu [aria-label="Dietary preference filter"] button').forEach(function (b) {
    b.addEventListener('click', function () {
      var label = (b.textContent || '').trim();
      state.diet = label.indexOf('Jain') >= 0 ? 'jain' : label.indexOf('Light') >= 0 ? 'light' : 'classic';
      renderWeeklyMenu();
    });
  });

  document.querySelectorAll('#weekly-menu [role="tab"]').forEach(function (t) {
    t.addEventListener('click', function () {
      state.day = (t.textContent || '').replace('★', '').trim();
      renderWeeklyMenu();
    });
  });

  // Sunday feature card click switches tab to Sun
  document.querySelectorAll('#weekly-menu [role="button"]').forEach(function (el) {
    el.addEventListener('click', function () {
      state.day = 'Sun';
      renderWeeklyMenu();
    });
  });

  // Pricing Slot Toggle
  function updatePricing() {
    document.querySelectorAll('#plans [aria-label="Select meal slot"] button').forEach(function (b) {
      var txt = (b.textContent || '').trim();
      var slot = txt.indexOf('Dinner Only') >= 0 ? 'dinner' : txt.indexOf('Both') >= 0 ? 'both' : 'lunch';
      var active = slot === state.mealSlot;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.className = 'px-4 sm:px-5 py-2.5 rounded-full text-[13.5px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ' +
        (active ? 'bg-[#262936] text-white shadow-sm' : 'text-[#5B6170] hover:text-[#262936]');
    });

    var articles = document.querySelectorAll('#plans article');
    DATA.plans.forEach(function (plan, idx) {
      var card = articles[idx];
      if (!card) return;
      var price = plan.prices[state.mealSlot];
      var regular = plan.regularPrices ? plan.regularPrices[state.mealSlot] : null;
      var pct = calcSavingsPct(price, regular);
      var approxMeals = state.mealSlot === 'both'
        ? (plan.id === 'trial' ? 6 : plan.id === 'weekly' ? 14 : 60)
        : (plan.id === 'trial' ? 3 : plan.id === 'weekly' ? 7 : 30);
      var perMeal = Math.round(price / approxMeals);

      var priceContainer = card.querySelector('.border-b.border-\\[\\#EAE4DC\\]');
      if (priceContainer) {
        priceContainer.innerHTML =
          '<div class="flex items-baseline gap-2.5 flex-wrap">' +
          '<span class="font-serif text-[40px] font-semibold text-[#262936] leading-none tabular-nums">' + formatInr(price) + '</span>' +
          (regular && regular > price ? '<span class="text-[16px] text-[#8E93A1] line-through tabular-nums">' + formatInr(regular) + '</span>' : '') +
          (pct > 0 ? '<span class="text-[12.5px] font-semibold text-[#4F776B]">Save ' + pct + '%</span>' : '') +
          '</div>' +
          '<p class="mt-2 text-[13px] font-medium text-[#5B6170] tabular-nums">' + esc(plan.mealsCount[state.mealSlot]) + ' · approx. ' + formatInr(perMeal) + ' per meal</p>';
      }
    });
  }

  document.querySelectorAll('#plans [aria-label="Select meal slot"] button').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = (b.textContent || '').trim();
      state.mealSlot = txt.indexOf('Dinner Only') >= 0 ? 'dinner' : txt.indexOf('Both') >= 0 ? 'both' : 'lunch';
      updatePricing();
    });
  });

  // Official Poster Lightbox
  document.querySelectorAll('button[aria-label^="Zoom "]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      if (!img) return;
      var title = (btn.getAttribute('aria-label') || 'Menu Card').replace(/^Zoom /, '');
      var modal = document.createElement('div');
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6';
      modal.innerHTML =
        '<div class="absolute inset-0 bg-[#262936]/75 backdrop-blur-sm" data-close-lightbox></div>' +
        '<div class="relative z-10 w-full max-w-3xl max-h-[90vh] bg-white rounded-[24px] overflow-hidden shadow-warm-lg flex flex-col">' +
        '<div class="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#EAE4DC]">' +
        '<h3 class="font-serif text-[20px] font-semibold text-[#262936]">' + esc(title) + '</h3>' +
        '<button type="button" data-close-lightbox aria-label="Close preview" class="w-10 h-10 rounded-full border border-[#EAE4DC] text-[#262936] hover:bg-[#FAF8F5] flex items-center justify-center cursor-pointer">✕</button>' +
        '</div>' +
        '<div class="p-3 sm:p-5 overflow-auto bg-[#FAF8F5] flex items-center justify-center">' +
        '<img src="' + img.src + '" alt="' + esc(title) + '" class="max-h-[72vh] w-auto rounded-xl object-contain" />' +
        '</div></div>';
      document.body.appendChild(modal);
      function close() { modal.remove(); document.removeEventListener('keydown', onEsc); }
      function onEsc(e) { if (e.key === 'Escape') close(); }
      document.addEventListener('keydown', onEsc);
      modal.querySelectorAll('[data-close-lightbox]').forEach(function (c) { c.addEventListener('click', close); });
    });
  });

  // FAQ Accordion (supports grid-row animated accordion-panel)
  document.querySelectorAll('#faq button[aria-expanded]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var panelId = btn.getAttribute('aria-controls');
      var body = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
      var icon = btn.querySelector('svg');
      if (expanded) {
        btn.setAttribute('aria-expanded', 'false');
        if (body) body.setAttribute('data-open', 'false');
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        btn.setAttribute('aria-expanded', 'true');
        if (body) body.setAttribute('data-open', 'true');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });

  // Standalone Booking Drawer
  function tomorrowIso() {
    var d = new Date();
    d.setDate(d.getDate() + 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function openBookingDrawer(planId, defaultArea) {
    state.planId = planId || 'trial';
    state.qty = 1;
    var existing = document.getElementById('standalone-booking-drawer');
    if (existing) existing.remove();

    var overlay = document.createElement('div');
    overlay.id = 'standalone-booking-drawer';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.className = 'fixed inset-0 z-50 flex justify-end';

    var planOptions = DATA.plans.map(function (p) {
      return '<option value="' + esc(p.id) + '">' + esc(p.name) + ' (' + esc(p.durationLabel) + ') — ' + formatInr(p.prices[state.mealSlot]) + '</option>';
    }).join('');
    var areaOptions = DATA.areas.map(function (a) {
      return '<option value="' + esc(a) + '"' + (a === (defaultArea || 'MP Nagar') ? ' selected' : '') + '>' + esc(a) + '</option>';
    }).join('');

    overlay.innerHTML =
      '<div class="absolute inset-0 bg-[#262936]/55 backdrop-blur-[2px]" data-close-drawer></div>' +
      '<div class="relative z-10 w-full max-w-[480px] h-full bg-[#FAF8F5] shadow-warm-lg flex flex-col">' +
      '<div class="px-6 py-5 bg-white border-b border-[#EAE4DC] flex items-start justify-between gap-4">' +
      '<div><p class="text-[12px] font-semibold text-[#4F776B]">' + esc(DATA.brand.name) + ' · Bhopal</p>' +
      '<h2 class="font-serif text-[24px] font-semibold text-[#262936] leading-tight mt-0.5">Book Your Tiffin Plan</h2></div>' +
      '<button type="button" data-close-drawer aria-label="Close booking drawer" class="w-10 h-10 rounded-full border border-[#EAE4DC] bg-[#FAF8F5] text-[#262936] flex items-center justify-center cursor-pointer">✕</button>' +
      '</div>' +
      '<form id="sd-form" class="flex-1 overflow-y-auto px-6 py-4 space-y-4">' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Selected Plan</label>' +
      '<select id="sd-plan" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[14px]">' + planOptions + '</select></div>' +
      '<div><span class="block text-[13px] font-semibold text-[#262936] mb-1">Meal Slot</span>' +
      '<div class="grid grid-cols-3 gap-1.5 bg-white border border-[#EAE4DC] p-1 rounded-xl" id="sd-slots">' +
      '<button type="button" data-slot="lunch" class="py-2 rounded-lg text-[12.5px] font-semibold cursor-pointer">Lunch</button>' +
      '<button type="button" data-slot="dinner" class="py-2 rounded-lg text-[12.5px] font-semibold cursor-pointer">Dinner</button>' +
      '<button type="button" data-slot="both" class="py-2 rounded-lg text-[12.5px] font-semibold cursor-pointer">Both</button>' +
      '</div></div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Full Name *</label>' +
      '<input id="sd-name" type="text" placeholder="e.g. Rohan Sharma" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[14px]" />' +
      '<p id="sd-name-err" class="text-[11.5px] text-[#C94B38] mt-1 hidden">Please enter your full name.</p></div>' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Phone (optional)</label>' +
      '<input id="sd-phone" type="tel" placeholder="10-digit mobile" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[14px]" /></div></div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Bhopal Area *</label>' +
      '<select id="sd-area" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[14px]">' + areaOptions + '</select></div>' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Start Date *</label>' +
      '<input id="sd-date" type="date" value="' + tomorrowIso() + '" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[14px]" /></div></div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Time Slot</label>' +
      '<select id="sd-time" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[13.5px]"></select></div>' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Dietary Preference</label>' +
      '<select id="sd-diet" class="w-full h-10 px-3 rounded-xl border border-[#EAE4DC] bg-white text-[13.5px]">' +
      '<option>Regular Veg</option><option>Jain (No Onion-Garlic)</option><option>Less Spicy &amp; Low-Oil</option></select></div></div>' +
      '<div class="flex items-center justify-between bg-white border border-[#EAE4DC] rounded-xl px-4 py-2.5">' +
      '<div><span class="block text-[13.5px] font-semibold text-[#262936]">Quantity (Tiffins)</span></div>' +
      '<div class="flex items-center gap-3">' +
      '<button type="button" id="sd-dec" class="w-9 h-9 rounded-full border border-[#EAE4DC] cursor-pointer">−</button>' +
      '<span id="sd-qty" class="w-6 text-center font-bold tabular-nums">1</span>' +
      '<button type="button" id="sd-inc" class="w-9 h-9 rounded-full border border-[#EAE4DC] cursor-pointer">+</button>' +
      '</div></div>' +
      '<div><label class="block text-[13px] font-semibold text-[#262936] mb-1">Custom Note (optional)</label>' +
      '<textarea id="sd-notes" rows="2" placeholder="Landmark, extra roti, no rice..." class="w-full p-2.5 rounded-xl border border-[#EAE4DC] bg-white text-[13.5px]"></textarea></div>' +
      '<div id="sd-ready" class="hidden rounded-2xl bg-[#EDF3F1] border border-[#4F776B]/30 p-3.5 space-y-2"></div>' +
      '</form>' +
      '<div class="px-6 py-4 bg-white border-t border-[#EAE4DC] space-y-2.5">' +
      '<div class="flex items-center justify-between text-[13px] text-[#5B6170]"><span id="sd-meals"></span><span id="sd-unit" class="tabular-nums font-medium text-[#262936]"></span></div>' +
      '<div class="flex items-baseline justify-between pt-1.5 border-t border-dashed border-[#DFD7CA]">' +
      '<span class="font-serif text-[18px] font-semibold text-[#262936]">Estimated Total</span>' +
      '<span id="sd-total" class="font-serif text-[26px] font-semibold text-[#262936] tabular-nums"></span></div>' +
      '<button type="submit" form="sd-form" class="w-full py-3.5 px-6 rounded-full bg-[#D96B52] hover:bg-[#C25A42] text-white text-[15px] font-semibold cursor-pointer">Send Order on WhatsApp</button>' +
      '<p class="text-center text-[11px] text-[#5B6170]">Pay via UPI or Cash after confirmation · Zero upfront card required</p>' +
      '</div></div>';

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    var planSel = overlay.querySelector('#sd-plan');
    var timeSel = overlay.querySelector('#sd-time');
    planSel.value = state.planId;

    function syncDrawer() {
      var plan = DATA.plans.find(function (p) { return p.id === state.planId; }) || DATA.plans[0];
      overlay.querySelectorAll('#sd-slots button').forEach(function (b) {
        var active = b.getAttribute('data-slot') === state.mealSlot;
        b.className = 'py-2 rounded-lg text-[12.5px] font-semibold cursor-pointer ' + (active ? 'bg-[#D96B52] text-white' : 'text-[#5B6170]');
      });
      Array.from(planSel.options).forEach(function (opt) {
        var p = DATA.plans.find(function (x) { return x.id === opt.value; });
        if (p) opt.textContent = p.name + ' (' + p.durationLabel + ') — ' + formatInr(p.prices[state.mealSlot]);
      });
      var slots = DATA.timeSlots[state.mealSlot];
      timeSel.innerHTML = slots.map(function (s, i) { return '<option value="' + esc(s) + '"' + (i === 1 ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('');
      overlay.querySelector('#sd-qty').textContent = String(state.qty);
      overlay.querySelector('#sd-meals').textContent = plan.mealsCount[state.mealSlot] + ' × ' + state.qty;
      overlay.querySelector('#sd-unit').textContent = formatInr(plan.prices[state.mealSlot]) + ' each';
      overlay.querySelector('#sd-total').textContent = formatInr(plan.prices[state.mealSlot] * state.qty);
    }

    syncDrawer();

    planSel.addEventListener('change', function () { state.planId = planSel.value; syncDrawer(); });
    overlay.querySelectorAll('#sd-slots button').forEach(function (b) {
      b.addEventListener('click', function () { state.mealSlot = b.getAttribute('data-slot'); syncDrawer(); });
    });
    overlay.querySelector('#sd-dec').addEventListener('click', function () { state.qty = Math.max(1, state.qty - 1); syncDrawer(); });
    overlay.querySelector('#sd-inc').addEventListener('click', function () { state.qty = Math.min(20, state.qty + 1); syncDrawer(); });

    function closeDrawer() {
      overlay.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onEsc);
    }
    function onEsc(e) { if (e.key === 'Escape') closeDrawer(); }
    document.addEventListener('keydown', onEsc);
    overlay.querySelectorAll('[data-close-drawer]').forEach(function (c) { c.addEventListener('click', closeDrawer); });

    overlay.querySelector('#sd-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = overlay.querySelector('#sd-name').value.trim();
      var errEl = overlay.querySelector('#sd-name-err');
      if (name.length < 2) { errEl.classList.remove('hidden'); return; }
      errEl.classList.add('hidden');
      var plan = DATA.plans.find(function (p) { return p.id === state.planId; }) || DATA.plans[0];
      var total = plan.prices[state.mealSlot] * state.qty;
      var slotName = state.mealSlot === 'both' ? 'Both (Lunch + Dinner)' : (state.mealSlot === 'dinner' ? 'Dinner Only' : 'Lunch Only');
      var lines = [
        'Namaste ' + DATA.brand.name + '!',
        'I would like to book a homemade tiffin plan in Bhopal:',
        '',
        '• Name: ' + name,
        '• Plan: ' + plan.name + ' (' + plan.durationLabel + ')',
        '• Meal Slot: ' + slotName + ' — ' + plan.mealsCount[state.mealSlot],
        '• Bhopal Area: ' + overlay.querySelector('#sd-area').value,
        '• Start Date: ' + overlay.querySelector('#sd-date').value,
        '• Preferred Slot: ' + timeSel.value,
        '• Dietary Preference: ' + overlay.querySelector('#sd-diet').value,
        '• Quantity: ' + state.qty + ' tiffin' + (state.qty > 1 ? 's' : ''),
        '',
        'Estimated Total: ' + formatInr(total),
        'Please confirm availability and payment details. Thank you!'
      ];
      var note = overlay.querySelector('#sd-notes').value.trim();
      if (note) lines.splice(11, 0, '• Special Note: ' + note);
      var waUrl = 'https://wa.me/' + DATA.brand.whatsappNumber.replace(/\\D/g, '') + '?text=' + encodeURIComponent(lines.join('\\n'));
      var ready = overlay.querySelector('#sd-ready');
      ready.classList.remove('hidden');
      ready.innerHTML = '<p class="text-[13.5px] font-semibold text-[#262936]">Your order summary is ready for WhatsApp!</p>' +
        '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-full bg-[#25A25A] text-white text-[13.5px] font-semibold">Open Pre-filled WhatsApp Chat</a>';
    });
  }

  // Wire all booking trigger buttons
  document.querySelectorAll('button').forEach(function (btn) {
    var txt = (btn.textContent || '').trim();
    if (txt === 'Book Trial Meal' || txt === 'Book 3-Day Trial' || txt.indexOf('Book ') === 0) {
      btn.addEventListener('click', function () { openBookingDrawer('trial'); });
    } else if (txt === 'Select Weekly Plan') {
      btn.addEventListener('click', function () { openBookingDrawer('weekly'); });
    } else if (txt === 'Select Monthly Plan') {
      btn.addEventListener('click', function () { openBookingDrawer('monthly'); });
    }
  });

  // Delivery area pills pre-select that Bhopal neighborhood
  document.querySelectorAll('#delivery-areas button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openBookingDrawer('trial', (btn.textContent || '').trim());
    });
  });
})();
`.trim();
}

/**
 * Generates and downloads a standalone single-file HTML copy of Three Hearts Kitchen
 * with every photo embedded as base64 data URIs and the owner export UI completely stripped.
 */
export async function exportStandaloneHtml(
  onProgress?: (status: string) => void
): Promise<{ filename: string; bytes: number; photoCount: number }> {
  onProgress?.('Preparing page styles & layout…');

  // Ensure every image asset has a base64 data URI mapped by its original src
  const assetUrls = Array.from(new Set(Object.values(MEDIA_ASSETS)));
  const dataUriMap = new Map<string, string>();

  let loadedCount = 0;
  for (const url of assetUrls) {
    onProgress?.(`Embedding photo ${loadedCount + 1} of ${assetUrls.length}…`);
    const dataUri = await imageUrlToDataUri(url);
    dataUriMap.set(url, dataUri);
    loadedCount += 1;
  }

  // Clone the rendered app root cleanly and remove owner-only UI
  const rootEl = document.getElementById('root');
  if (!rootEl) {
    throw new Error('Could not find application root to export.');
  }

  const rootClone = rootEl.cloneNode(true) as HTMLElement;

  // Strip owner export controls so they NEVER appear in the downloaded file
  rootClone.querySelectorAll('[data-owner-export-ui]').forEach((node) => node.remove());

  // Make sure no scroll-reveal block stays hidden at opacity: 0
  rootClone.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-visible'));

  // Close any open dialogs/modals before saving
  rootClone.querySelectorAll('[role="dialog"]').forEach((node) => node.remove());

  // Swap every <img> src to its embedded base64 data URI
  let replacedImages = 0;
  rootClone.querySelectorAll('img').forEach((img) => {
    const rawSrc = img.getAttribute('src') || '';
    const match =
      dataUriMap.get(rawSrc) ||
      Array.from(dataUriMap.entries()).find(([key]) => rawSrc.endsWith(key))?.[1];
    if (match) {
      img.setAttribute('src', match);
      img.removeAttribute('loading');
      replacedImages += 1;
    }
  });

  // Ensure any inline poster images also get embedded cleanly
  const inlineCss = collectInlineCss();
  const title = document.title || `${BRAND_CONFIG.name} — Homemade Tiffin Service in Bhopal`;
  const description =
    document.querySelector('meta[name="description"]')?.getAttribute('content') ||
    BRAND_CONFIG.tagline;

  onProgress?.('Packaging single HTML file…');

  const html = `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title.replace(/</g, '&lt;')}</title>
    <meta name="description" content="${description.replace(/"/g, '&quot;')}" />
    <meta property="og:title" content="${title.replace(/"/g, '&quot;')}" />
    <meta property="og:description" content="${description.replace(/"/g, '&quot;')}" />
    <meta property="og:type" content="website" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>${inlineCss}</style>
  </head>
  <body class="bg-[#FAF8F5] text-[#262936] antialiased selection:bg-[#D96B52]/20 selection:text-[#262936]">
    <div id="root">${rootClone.innerHTML}</div>
    <script>${buildStandaloneRuntimeScript()}</script>
  </body>
</html>
`;

  const filename = buildStandaloneFilename(BRAND_CONFIG.name);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Revoke after a short delay to guarantee download starts cleanly
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

  return {
    filename,
    bytes: blob.size,
    photoCount: replacedImages,
  };
}
