/**
 * SAS PEST CONTROL — Interactive Application Logic
 * Easy-to-edit business configuration is right at the top.
 */
(function () {
  'use strict';

  /* ========================================================================
     1. BUSINESS CONFIGURATION (Edit URLs/details here anytime)
     ======================================================================== */
  const CONFIG = {
    // Replace with your live Google Business Profile / Google Maps review link:
    GOOGLE_REVIEW_URL: 'https://g.page/r/YOUR_GOOGLE_REVIEW_LINK/review',
    PHONE: '9384425954',
    WHATSAPP_COUNTRY_CODE: '91',
    EMAIL: 'sampathp100580@gmail.com',
    UPI_ID: 'Sampathkumarp626-3@okicici',
    UPI_PAYEE_NAME: 'SAS PEST CONTROL',
    UPI_AMOUNT: 50,
    EXTENDED_HOURS_FEE: 2000,
    // Exact UPI deep link required
    UPI_LINK: 'upi://pay?pa=Sampathkumarp626-3@okicici&pn=SAS%20PEST%20CONTROL&am=50&cu=INR',
    // Exact warm completion message required
    COMPLETION_MESSAGE: 'Your pest control service with SAS Pest Control is now complete! Thank you so much for trusting us to keep your space safe, clean, and protected. If you have any questions or need support later, please feel free to reach out anytime — we’re always happy to help. 😊✨',
    STORAGE_LANG_KEY: 'sas_lang_v1',
    STORAGE_BOOKINGS_KEY: 'sas_bookings_v1'
  };

  /* ========================================================================
     2. SERVICES METADATA & BESPOKE SVG ICONS
     ======================================================================== */
  const SERVICE_ORDER = [
    'termites',
    'rodents',
    'lizards',
    'roaches',
    'flies',
    'mosquitoes',
    'ants',
    'crawling',
    'disinfectant'
  ];

  const SERVICE_ICONS = {
    termites: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M9 5l1.5 2"/><path d="M15 5l-1.5 2"/><ellipse cx="12" cy="9" rx="3" ry="2.5"/><ellipse cx="12" cy="15.5" rx="4" ry="5.5"/><path d="M8.5 11.5L5 10"/><path d="M15.5 11.5L19 10"/><path d="M8 15l-4 1"/><path d="M16 15l4 1"/><path d="M9 18.5L5.5 21"/><path d="M15 18.5l3.5 2.5"/></svg>',
    rodents: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14a5 5 0 0 0-5-5H8a4 4 0 0 0-4 4v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3"/><circle cx="14.5" cy="11.5" r=".7" fill="currentColor"/><path d="M9 9a2 2 0 1 1 4 0"/><path d="M4 15c-1.5 0-2.5 1-2 2.5S4 20 7 20h1"/><path d="M19 13l2.5-.5"/><path d="M19 15l2.5.8"/></svg>',
    lizards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 0 3 2 2.5 4.5-.5 2.5-1.5 4.5-.5 7.5 1 3 4 4 6 5"/><path d="M12 3c-2 0-3 2-2.5 4.5"/><path d="M9.5 8L6 6.5"/><path d="M14.5 8L18 6.5"/><path d="M10 13l-4 1.5"/><path d="M14 13l4 1.5"/><circle cx="11" cy="5.5" r=".6" fill="currentColor"/><circle cx="13" cy="5.5" r=".6" fill="currentColor"/></svg>',
    roaches: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="13" rx="4.5" ry="6.5"/><path d="M10 7.5Q7 3 4 3"/><path d="M14 7.5Q17 3 20 3"/><path d="M12 6.5V19.5"/><path d="M7.5 10.5L4 9"/><path d="M16.5 10.5L20 9"/><path d="M7.5 14L3.5 15"/><path d="M16.5 14l4 1"/><path d="M8.5 17.5L5 21"/><path d="M15.5 17.5L19 21"/></svg>',
    flies: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="14" rx="3" ry="5"/><circle cx="12" cy="7.5" r="2.2"/><ellipse cx="7" cy="11.5" rx="4.5" ry="2.2" transform="rotate(-20 7 11.5)"/><ellipse cx="17" cy="11.5" rx="4.5" ry="2.2" transform="rotate(20 17 11.5)"/><path d="M9.5 16.5L6.5 20"/><path d="M14.5 16.5l3 3.5"/></svg>',
    mosquitoes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v5"/><circle cx="12" cy="8.5" r="1.8"/><ellipse cx="12" cy="14.5" rx="2.2" ry="4.5"/><path d="M10.5 10.5L4 8"/><path d="M13.5 10.5L20 8"/><path d="M10 13.5L4 15.5"/><path d="M14 13.5l6 2"/><path d="M10.5 17L7 22"/><path d="M13.5 17L17 22"/><ellipse cx="7.5" cy="10.5" rx="4" ry="1.6" transform="rotate(-28 7.5 10.5)"/><ellipse cx="16.5" cy="10.5" rx="4" ry="1.6" transform="rotate(28 16.5 10.5)"/></svg>',
    ants: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="2.2"/><circle cx="12" cy="11" r="2"/><ellipse cx="12" cy="17.2" rx="3" ry="3.8"/><path d="M10.8 4.2L8.5 2"/><path d="M13.2 4.2L15.5 2"/><path d="M10 10L6 8.5"/><path d="M14 10l4-1.5"/><path d="M10 12L5.5 13"/><path d="M14 12l4.5 1"/><path d="M9.5 16.5L5.5 19.5"/><path d="M14.5 16.5l4 3"/></svg>',
    crawling: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="2.5"/><ellipse cx="12" cy="15.5" rx="3.2" ry="3.5"/><path d="M9.8 9L5 6.5 3 8.5"/><path d="M14.2 9L19 6.5 21 8.5"/><path d="M9.5 11L4.5 12 3 15"/><path d="M14.5 11l5 1 1.5 3"/><path d="M9 14.5L5 17 4 21"/><path d="M15 14.5l4 2.5 1 4"/></svg>',
    disinfectant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>'
  };

  /* ========================================================================
     3. STATE & DOM REFERENCES
     ======================================================================== */
  let currentLang = 'en';
  let selectedServices = new Set();
  let lastCreatedBooking = null;
  let uploadedScreenshotName = '';
  let qrRendered = false;

  const $ = (id) => document.getElementById(id);

  const el = {
    header: $('siteHeader'),
    mainNav: $('mainNav'),
    menuToggle: $('menuToggle'),
    langSwitcher: $('langSwitcher'),
    langSwitcherBtn: $('langSwitcherBtn'),
    currentLangLabel: $('currentLangLabel'),
    servicesGrid: $('servicesGrid'),
    serviceChips: $('serviceChips'),
    serviceDropdown: $('serviceDropdown'),
    bookingForm: $('bookingForm'),
    confirmationCard: $('confirmationCard'),
    confirmBookingIdVal: $('confirmBookingIdVal'),
    confirmSummaryBody: $('confirmSummaryBody'),
    confirmSendWaBtn: $('confirmSendWaBtn'),
    confirmMarkCompleteBtn: $('confirmMarkCompleteBtn'),
    confirmNewBtn: $('confirmNewBtn'),
    clientName: $('clientName'),
    clientPhone: $('clientPhone'),
    clientAddress: $('clientAddress'),
    serviceDate: $('serviceDate'),
    issueDuration: $('issueDuration'),
    preferredTime: $('preferredTime'),
    slotPills: $('slotPills'),
    extendedHours: $('extendedHours'),
    extendedHoursLabel: $('extendedHoursLabel'),
    urgentPriority: $('urgentPriority'),
    urgentBox: $('urgentBox'),
    upiPanel: $('upiPanel'),
    upiQrBox: $('upiQrBox'),
    copyUpiBtn: $('copyUpiBtn'),
    copyUpiLabel: $('copyUpiLabel'),
    upiDeepLinkBtn: $('upiDeepLinkBtn'),
    utrNumber: $('utrNumber'),
    paymentScreenshot: $('paymentScreenshot'),
    screenshotPreview: $('screenshotPreview'),
    uploadLabelText: $('uploadLabelText'),
    clearScreenshotBtn: $('clearScreenshotBtn'),
    formErrorMsg: $('formErrorMsg'),
    sumServicesVal: $('sumServicesVal'),
    sumDateVal: $('sumDateVal'),
    sumTimeVal: $('sumTimeVal'),
    sumExtVal: $('sumExtVal'),
    sumUrgentVal: $('sumUrgentVal'),
    sumTotalVal: $('sumTotalVal'),
    adminBox: $('adminBox'),
    adminToggleBtn: $('adminToggleBtn'),
    adminClientPhone: $('adminClientPhone'),
    adminNotifyBtn: $('adminNotifyBtn'),
    adminErrorMsg: $('adminErrorMsg'),
    adminBookingsList: $('adminBookingsList'),
    clearBookingsBtn: $('clearBookingsBtn'),
    completionMsgPreview: $('completionMsgPreview'),
    googleStars: $('googleStars'),
    ratingHint: $('ratingHint'),
    googleReviewBtn: $('googleReviewBtn'),
    customerCounter: $('customerCounter'),
    toast: $('toast')
  };

  /* ========================================================================
     4. UTILITIES
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
  }

  function sanitizeIndianMobile(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    return digits;
  }

  function isValidMobile(raw) {
    return /^[6-9]\d{9}$/.test(sanitizeIndianMobile(raw));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getT() {
    return window.SAS_TRANSLATIONS[currentLang] || window.SAS_TRANSLATIONS.en;
  }

  function getServiceDisplayName(key, includeBracket = true) {
    const svc = getT().services[key];
    if (!svc) return key;
    if (includeBracket && svc.bracket) return `${svc.name} (${svc.bracket})`;
    return svc.name;
  }

  function getBookings() {
    try {
      const data = JSON.parse(localStorage.getItem(CONFIG.STORAGE_BOOKINGS_KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(CONFIG.STORAGE_BOOKINGS_KEY, JSON.stringify(list.slice(0, 30)));
    } catch {
      // ignore storage quota errors gracefully
    }
  }

  function buildCompletionWhatsAppUrl(clientNumber) {
    const digits = sanitizeIndianMobile(clientNumber);
    const encoded = encodeURIComponent(CONFIG.COMPLETION_MESSAGE);
    return `https://wa.me/${CONFIG.WHATSAPP_COUNTRY_CODE}${digits}?text=${encoded}`;
  }

  /* ========================================================================
     5. MULTI-LANGUAGE ENGINE
     ======================================================================== */
  function applyLanguage(lang) {
    if (!window.SAS_TRANSLATIONS[lang]) lang = 'en';
    currentLang = lang;
    const t = getT();

    document.documentElement.lang = lang;
    try { localStorage.setItem(CONFIG.STORAGE_LANG_KEY, lang); } catch {}

    // Update current language button label
    el.currentLangLabel.textContent = t.langName;

    // Update active states in dropdown & mobile pills
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Update text nodes
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (typeof t[key] === 'string') {
        node.textContent = t[key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach((node) => {
      const key = node.dataset.i18nPh;
      if (typeof t[key] === 'string') {
        node.placeholder = t[key];
      }
    });

    // Dynamic sections
    renderServices();
    renderServiceSelectors();
    updateSummary();
    renderAdminBookings();
    el.completionMsgPreview.textContent = CONFIG.COMPLETION_MESSAGE;
  }

  /* ========================================================================
     6. RENDER SERVICES GRID & MULTI-SELECT CHIPS
     ======================================================================== */
  function renderServices() {
    const t = getT();
    el.servicesGrid.innerHTML = SERVICE_ORDER.map((key, idx) => {
      const svc = t.services[key];
      const isFeatured = key === 'disinfectant';
      const num = String(idx + 1).padStart(2, '0');
      const bracketHtml = svc.bracket
        ? ` <span class="service-card__tanglish">(${escapeHtml(svc.bracket)})</span>`
        : '';
      return `
        <article class="service-card ${isFeatured ? 'service-card--featured' : ''}">
          <div class="service-card__top">
            <div class="service-icon">${SERVICE_ICONS[key]}</div>
            <span class="service-num">${num}</span>
          </div>
          <h3 class="service-card__title">${escapeHtml(svc.name)}${bracketHtml}</h3>
          <p class="service-card__desc">${escapeHtml(svc.desc)}</p>
          <div class="service-card__footer">
            <button type="button" class="service-card__btn" data-book-service="${key}">
              <span>${escapeHtml(t.bookThisService)}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <span class="service-card__tag">${escapeHtml(isFeatured ? t.tagMedical : t.tagProtection)}</span>
          </div>
        </article>`;
    }).join('');
  }

  function renderServiceSelectors() {
    const t = getT();
    // Quick-add dropdown
    el.serviceDropdown.innerHTML = `<option value="">${escapeHtml(t.dropdownAddPlaceholder)}</option>` +
      SERVICE_ORDER.map((key) => {
        return `<option value="${key}">${escapeHtml(getServiceDisplayName(key))}</option>`;
      }).join('');

    // Multi-select chip toggles
    el.serviceChips.innerHTML = SERVICE_ORDER.map((key) => {
      const isSel = selectedServices.has(key);
      return `
        <label class="service-chip ${isSel ? 'selected' : ''}" data-chip-key="${key}">
          <input type="checkbox" value="${key}" ${isSel ? 'checked' : ''} />
          <span class="service-chip__dot">${isSel ? '✓' : ''}</span>
          <span>${escapeHtml(getServiceDisplayName(key))}</span>
        </label>`;
    }).join('');
  }

  /* ========================================================================
     7. LIVE BOOKING SUMMARY & UPI QR CODE
     ======================================================================== */
  function updateSummary() {
    const t = getT();
    if (selectedServices.size === 0) {
      el.sumServicesVal.textContent = t.sumNone;
    } else {
      el.sumServicesVal.textContent = Array.from(selectedServices)
        .map((k) => getServiceDisplayName(k, false))
        .join(', ');
    }

    el.sumDateVal.textContent = el.serviceDate.value || '—';
    el.sumTimeVal.textContent = el.preferredTime.value.trim() || '—';

    const extOn = el.extendedHours.checked;
    const urgOn = el.urgentPriority.checked;

    el.extendedHoursLabel.classList.toggle('active', extOn);
    el.urgentBox.classList.toggle('active', urgOn);
    el.upiPanel.classList.toggle('open', urgOn);

    el.sumExtVal.textContent = extOn ? `+₹${CONFIG.EXTENDED_HOURS_FEE.toLocaleString('en-IN')}` : t.sumNotAdded;
    el.sumUrgentVal.textContent = urgOn ? `+₹${CONFIG.UPI_AMOUNT}` : t.sumNotAdded;

    const totalAddon = (extOn ? CONFIG.EXTENDED_HOURS_FEE : 0) + (urgOn ? CONFIG.UPI_AMOUNT : 0);
    el.sumTotalVal.textContent = `₹${totalAddon.toLocaleString('en-IN')}`;

    if (urgOn && !qrRendered) {
      renderUpiQr();
    }
  }

  function renderUpiQr() {
    if (!window.SASQRCode) return;
    try {
      const svgMarkup = window.SASQRCode.renderSVG(CONFIG.UPI_LINK, {
        quietZone: 4,
        darkColor: '#0F172A',
        lightColor: '#FFFFFF'
      });
      el.upiQrBox.innerHTML = svgMarkup;
      qrRendered = true;
    } catch (err) {
      el.upiQrBox.innerHTML = '<div style="font-size:12px;color:#dc2626;padding:8px;">QR error. Please copy UPI ID below.</div>';
    }
  }

  /* ========================================================================
     8. ADMIN / STAFF BOOKINGS LIST & COMPLETION TRIGGER
     ======================================================================== */
  function renderAdminBookings() {
    const t = getT();
    const list = getBookings();
    if (list.length === 0) {
      el.adminBookingsList.innerHTML = `<p style="font-size:0.86rem;color:#64748b;padding:8px 0;">${escapeHtml(t.adminNoBookings)}</p>`;
      return;
    }

    el.adminBookingsList.innerHTML = list.map((b) => {
      const done = b.status === 'completed';
      return `
        <div class="admin-booking-item ${done ? 'completed' : ''}">
          <div class="admin-booking-meta">
            <strong>${escapeHtml(b.name)}</strong> · <a href="tel:${escapeHtml(b.phone)}" style="color:#15803d;font-weight:700;">${escapeHtml(b.phone)}</a>
            <span class="status-pill ${done ? 'status-pill--done' : 'status-pill--pending'}" style="margin-left:6px;">
              ${escapeHtml(done ? t.adminStatusDone : t.adminStatusPending)}
            </span>
            <div style="font-size:0.8rem;color:#475569;margin-top:3px;">
              ${escapeHtml(b.id)} · ${escapeHtml((b.services || []).join(', '))} · ${escapeHtml(b.date || '')}${b.urgent ? ' · ⚡ ₹50 Priority' : ''}${b.extended ? ' · 5–7 PM (+₹2,000)' : ''}
            </div>
          </div>
          <button type="button" class="btn btn-whatsapp btn-sm" data-complete-id="${escapeHtml(b.id)}" data-complete-phone="${escapeHtml(b.phone)}">
            ${escapeHtml(t.adminNotifyBtn)}
          </button>
        </div>`;
    }).join('');
  }

  function markBookingCompleteAndNotify(phone, bookingId) {
    const t = getT();
    if (!isValidMobile(phone)) {
      el.adminErrorMsg.textContent = t.adminErrPhone;
      el.adminErrorMsg.classList.add('show');
      return;
    }
    el.adminErrorMsg.classList.remove('show');

    if (bookingId) {
      const list = getBookings();
      const target = list.find((item) => item.id === bookingId);
      if (target) {
        target.status = 'completed';
        saveBookings(list);
        renderAdminBookings();
      }
    }

    const url = buildCompletionWhatsAppUrl(phone);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(t.toastWaOpened);
  }

  /* ========================================================================
     9. ANIMATED 10,000+ COUNTER
     ======================================================================== */
  function animateCounter() {
    const target = Number(el.customerCounter.dataset.target || 10000);
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.customerCounter.textContent = target.toLocaleString('en-IN');
      return;
    }
    const duration = 1600;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.customerCounter.textContent = value.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(tick);
      else el.customerCounter.textContent = target.toLocaleString('en-IN');
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     10. EVENT BINDINGS
     ======================================================================== */
  function bindEvents() {
    // Sticky header shadow
    window.addEventListener('scroll', () => {
      el.header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    // Mobile hamburger nav
    el.menuToggle.addEventListener('click', () => {
      const open = el.mainNav.classList.toggle('open');
      el.menuToggle.setAttribute('aria-expanded', String(open));
    });
    el.mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        el.mainNav.classList.remove('open');
        el.menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Language dropdown toggle
    el.langSwitcherBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = el.langSwitcher.classList.toggle('open');
      el.langSwitcherBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      el.langSwitcher.classList.remove('open');
      el.langSwitcherBtn.setAttribute('aria-expanded', 'false');
    });

    // Language selection (both dropdown and mobile pill bar)
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyLanguage(btn.dataset.lang);
        el.langSwitcher.classList.remove('open');
        el.langSwitcherBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Click "Book This Service" on any service card
    el.servicesGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-book-service]');
      if (!btn) return;
      const key = btn.dataset.bookService;
      selectedServices.add(key);
      renderServiceSelectors();
      updateSummary();
      el.confirmationCard.classList.remove('show');
      el.bookingForm.style.display = '';
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      showToast(`${getServiceDisplayName(key, false)} added`);
    });

    // Service dropdown quick-add
    el.serviceDropdown.addEventListener('change', () => {
      const key = el.serviceDropdown.value;
      if (key) {
        selectedServices.add(key);
        renderServiceSelectors();
        updateSummary();
      }
      el.serviceDropdown.value = '';
    });

    // Multi-select chip toggles
    el.serviceChips.addEventListener('change', (e) => {
      const cb = e.target;
      if (cb.type !== 'checkbox') return;
      if (cb.checked) selectedServices.add(cb.value);
      else selectedServices.delete(cb.value);
      const label = cb.closest('.service-chip');
      if (label) {
        label.classList.toggle('selected', cb.checked);
        label.querySelector('.service-chip__dot').textContent = cb.checked ? '✓' : '';
      }
      updateSummary();
    });

    // Preferred time slot quick pills
    el.slotPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.slot-pill');
      if (!pill) return;
      el.slotPills.querySelectorAll('.slot-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      el.preferredTime.value = pill.dataset.slot;
      if (pill.dataset.extended === 'true') {
        el.extendedHours.checked = true;
      }
      updateSummary();
    });

    // Live summary listeners
    el.serviceDate.addEventListener('input', updateSummary);
    el.preferredTime.addEventListener('input', updateSummary);
    el.extendedHours.addEventListener('change', updateSummary);
    el.urgentPriority.addEventListener('change', updateSummary);

    // Copy UPI ID button with fallback
    el.copyUpiBtn.addEventListener('click', async () => {
      const t = getT();
      try {
        await navigator.clipboard.writeText(CONFIG.UPI_ID);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = CONFIG.UPI_ID;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      el.copyUpiLabel.textContent = t.copiedUpi;
      showToast(t.toastCopied);
      setTimeout(() => {
        el.copyUpiLabel.textContent = getT().copyUpi;
      }, 2200);
    });

    // Optional screenshot upload preview
    el.paymentScreenshot.addEventListener('change', () => {
      const file = el.paymentScreenshot.files && el.paymentScreenshot.files[0];
      if (!file) return;
      uploadedScreenshotName = file.name;
      el.uploadLabelText.textContent = file.name;
      el.clearScreenshotBtn.classList.add('show');
      const reader = new FileReader();
      reader.onload = (ev) => {
        el.screenshotPreview.src = ev.target.result;
        el.screenshotPreview.classList.add('show');
      };
      reader.readAsDataURL(file);
    });

    el.clearScreenshotBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.paymentScreenshot.value = '';
      uploadedScreenshotName = '';
      el.screenshotPreview.src = '';
      el.screenshotPreview.classList.remove('show');
      el.uploadLabelText.textContent = getT().uploadPrompt;
      el.clearScreenshotBtn.classList.remove('show');
    });

    // Form submit
    el.bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = getT();
      const name = el.clientName.value.trim();
      const phone = sanitizeIndianMobile(el.clientPhone.value);
      const address = el.clientAddress.value.trim();
      const date = el.serviceDate.value;
      const duration = el.issueDuration.value;
      const preferredTime = el.preferredTime.value.trim();
      const extended = el.extendedHours.checked;
      const urgent = el.urgentPriority.checked;
      const utr = el.utrNumber.value.trim();

      if (!name || !isValidMobile(phone) || !address || !date || selectedServices.size === 0) {
        el.formErrorMsg.textContent = t.errRequired;
        el.formErrorMsg.classList.add('show');
        return;
      }

      if (urgent && utr.length < 6) {
        el.formErrorMsg.textContent = t.errUtr;
        el.formErrorMsg.classList.add('show');
        el.utrNumber.focus();
        return;
      }

      el.formErrorMsg.classList.remove('show');

      const serviceLabels = Array.from(selectedServices).map((k) => getServiceDisplayName(k, true));
      const bookingId = 'SAS-' + String(Date.now()).slice(-5);

      const booking = {
        id: bookingId,
        name,
        phone,
        address,
        date,
        duration: duration || 'Not specified',
        preferredTime: preferredTime || 'Regular hours (9 AM – 5 PM)',
        services: serviceLabels,
        extended,
        urgent,
        utr: urgent ? utr : '',
        screenshotAttached: urgent && !!uploadedScreenshotName,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const list = getBookings();
      list.unshift(booking);
      saveBookings(list);
      lastCreatedBooking = booking;
      renderAdminBookings();

      // Build WhatsApp booking summary message to SAS Pest Control
      const waLines = [
        `*New Booking Request — SAS PEST CONTROL*`,
        `Booking ID: ${booking.id}`,
        `Name: ${booking.name}`,
        `Phone: ${booking.phone}`,
        `Address: ${booking.address}`,
        `Services: ${booking.services.join(', ')}`,
        `Preferred Date: ${booking.date}`,
        `Suggested Time: ${booking.preferredTime}`,
        `Issue Duration: ${booking.duration}`,
        `Extended Hours (5–7 PM): ${booking.extended ? 'Yes (+₹2,000 extra)' : 'No'}`,
        `Urgent Priority Slot (₹50): ${booking.urgent ? `Yes — UTR: ${booking.utr}` : 'No'}`
      ];
      if (booking.screenshotAttached) {
        waLines.push(`Payment Screenshot: Attached on form (${uploadedScreenshotName})`);
      }
      waLines.push(`(Main service cost to be finalized offline after consultation.)`);

      el.confirmBookingIdVal.textContent = booking.id;
      el.confirmSummaryBody.innerHTML = `
        <div><strong>${escapeHtml(t.labelName)}:</strong> ${escapeHtml(booking.name)}</div>
        <div><strong>${escapeHtml(t.labelPhone)}:</strong> ${escapeHtml(booking.phone)}</div>
        <div><strong>${escapeHtml(t.sumServices)}:</strong> ${escapeHtml(booking.services.join(', '))}</div>
        <div><strong>${escapeHtml(t.sumDate)}:</strong> ${escapeHtml(booking.date)}</div>
        <div><strong>${escapeHtml(t.sumTime)}:</strong> ${escapeHtml(booking.preferredTime)}</div>
        <div><strong>${escapeHtml(t.sumExtended)}:</strong> ${booking.extended ? '+₹2,000' : escapeHtml(t.sumNotAdded)}</div>
        <div><strong>${escapeHtml(t.sumUrgent)}:</strong> ${booking.urgent ? `₹50 (UTR: ${escapeHtml(booking.utr)})` : escapeHtml(t.sumNotAdded)}</div>`;

      el.confirmSendWaBtn.href = `https://wa.me/${CONFIG.WHATSAPP_COUNTRY_CODE}${CONFIG.PHONE}?text=${encodeURIComponent(waLines.join('\n'))}`;

      el.bookingForm.style.display = 'none';
      el.confirmationCard.classList.add('show');
      el.confirmationCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Confirmation actions
    el.confirmMarkCompleteBtn.addEventListener('click', () => {
      if (lastCreatedBooking) {
        markBookingCompleteAndNotify(lastCreatedBooking.phone, lastCreatedBooking.id);
      }
    });

    el.confirmNewBtn.addEventListener('click', () => {
      el.bookingForm.reset();
      selectedServices.clear();
      uploadedScreenshotName = '';
      el.screenshotPreview.src = '';
      el.screenshotPreview.classList.remove('show');
      el.clearScreenshotBtn.classList.remove('show');
      el.uploadLabelText.textContent = getT().uploadPrompt;
      el.slotPills.querySelectorAll('.slot-pill').forEach((p) => p.classList.remove('active'));
      setDefaultDate();
      renderServiceSelectors();
      updateSummary();
      el.confirmationCard.classList.remove('show');
      el.bookingForm.style.display = '';
    });

    // Admin collapsible panel
    el.adminToggleBtn.addEventListener('click', () => {
      const open = el.adminBox.classList.toggle('open');
      el.adminToggleBtn.setAttribute('aria-expanded', String(open));
    });

    el.adminNotifyBtn.addEventListener('click', () => {
      markBookingCompleteAndNotify(el.adminClientPhone.value, null);
    });

    el.adminBookingsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-complete-phone]');
      if (!btn) return;
      markBookingCompleteAndNotify(btn.dataset.completePhone, btn.dataset.completeId);
    });

    el.clearBookingsBtn.addEventListener('click', () => {
      saveBookings([]);
      renderAdminBookings();
    });

    // Interactive 5-Star Google Review Redirect (No Fake Reviews)
    el.googleReviewBtn.href = CONFIG.GOOGLE_REVIEW_URL;
    const starBtns = Array.from(el.googleStars.querySelectorAll('.star-btn'));

    function highlightStars(count) {
      starBtns.forEach((b) => {
        b.classList.toggle('lit', Number(b.dataset.star) <= count);
      });
    }

    starBtns.forEach((btn) => {
      const rating = Number(btn.dataset.star);
      btn.addEventListener('mouseenter', () => {
        highlightStars(rating);
        el.ratingHint.textContent = getT().ratingHints[rating] || getT().ratingHintDefault;
      });
      btn.addEventListener('mouseleave', () => {
        highlightStars(0);
        el.ratingHint.textContent = getT().ratingHintDefault;
      });
      btn.addEventListener('click', () => {
        highlightStars(rating);
        el.ratingHint.textContent = getT().ratingHints[rating] || getT().ratingHintDefault;
        window.open(CONFIG.GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
      });
    });

    // Active navigation highlight on scroll
    const sectionIds = ['home', 'clients', 'services', 'booking', 'rate-us'];
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            el.mainNav.querySelectorAll('a').forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      }, { rootMargin: '-40% 0px -50% 0px' });
      sectionIds.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) observer.observe(sec);
      });
    }
  }

  function setDefaultDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const str = `${yyyy}-${mm}-${dd}`;
    el.serviceDate.min = str;
    el.serviceDate.value = str;
  }

  /* ========================================================================
     11. INITIALIZE
     ======================================================================== */
  function init() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    el.upiDeepLinkBtn.href = CONFIG.UPI_LINK;
    setDefaultDate();

    let savedLang = 'en';
    try {
      const stored = localStorage.getItem(CONFIG.STORAGE_LANG_KEY);
      if (stored && window.SAS_TRANSLATIONS[stored]) savedLang = stored;
    } catch {}

    bindEvents();
    applyLanguage(savedLang);
    animateCounter();
    // Pre-generate QR code immediately so toggle-ON feels instantaneous
    renderUpiQr();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
