/* ============================================================
   Doodle World — Marketing site behaviour
   i18n engine, language toggle (EN/AR + RTL), mobile menu,
   FAQ accordion, scroll-reveal animations, contact rendering.
   No external requests. Defensive: elements may be missing.
   ============================================================ */
(function () {
  'use strict';

  var STRINGS = window.DW_STRINGS || {};
  var FALLBACK = window.DW_CONTACT_FALLBACK || {
    email: "doodleworld@vortigate.com",
    phone: "+962 7 81313782",
    whatsapp: "962781313782",
    address: { en: "Amman, Jordan", ar: "عمّان، الأردن" }
  };
  var STORAGE_KEY = 'dw-marketing-lang';
  var SUPPORTED = ['en', 'ar'];
  var state = { lang: 'en', contact: null };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- i18n ---------- */

  function lookup(dict, path) {
    if (!path) return undefined;
    return path.split('.').reduce(function (node, key) {
      return (node !== undefined && node !== null) ? node[key] : undefined;
    }, dict);
  }

  function t(path) {
    var value = lookup(currentDict(), path);
    if (typeof value !== 'string') value = lookup(STRINGS.en || {}, path);
    return typeof value === 'string' ? value : undefined;
  }

  function currentDict() { return STRINGS[state.lang] || STRINGS.en || {}; }

  function applyTexts() {
    $$('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') {
        el.textContent = value.replace(/\{year\}/g, String(new Date().getFullYear()));
      }
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      (el.getAttribute('data-i18n-attr') || '').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var attr = parts[0].trim();
        var value = t(parts[1].trim());
        if (attr && typeof value === 'string') el.setAttribute(attr, value);
      });
    });
  }

  function applyLang() {
    var lang = SUPPORTED.indexOf(state.lang) !== -1 ? state.lang : 'en';
    var root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    applyTexts();
    var title = t('meta.title');
    if (title) document.title = title;
    var metaDesc = $('meta[name="description"]');
    var desc = t('meta.description');
    if (metaDesc && desc) metaDesc.setAttribute('content', desc);
    renderLists();
    renderPricing();
    renderWorlds();
    renderContact();
  }

  /* ---------- lists from data.js arrays (bullets, plan features) ---------- */

  function renderLists() {
    $$('[data-list]').forEach(function (ul) {
      var items = lookup(currentDict(), ul.getAttribute('data-list')) || lookup(STRINGS.en || {}, ul.getAttribute('data-list')) || [];
      ul.textContent = '';
      items.forEach(function (text) {
        var li = document.createElement('li');
        li.innerHTML = '<svg class="icon icon-sm" aria-hidden="true" focusable="false"><use href="#i-check"/></svg>';
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        ul.appendChild(li);
      });
    });
  }

  /* ---------- pricing (amounts from window.DW_PRICING) ---------- */

  var PRICING = window.DW_PRICING || {};
  var billing = { ready: 'month', custom: 'month' };

  function money(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '—';
    var s = n % 1 === 0 ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var cur = PRICING.currency || '$';
    if (typeof cur === 'object') cur = cur[state.lang] || cur.en || '';
    return cur + s;
  }

  function renderPricing() {
    $$('.plan-card[data-plan]').forEach(function (card) {
      var plan = card.getAttribute('data-plan');
      var cfg = PRICING[plan] || {};
      var toggle = $('.plan-toggle', card);
      if (toggle) {
        var periods = (toggle.getAttribute('data-periods') || '').split(',');
        toggle.textContent = '';
        periods.forEach(function (p) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'plan-period' + (billing[plan] === p ? ' is-on' : '');
          b.setAttribute('aria-pressed', billing[plan] === p ? 'true' : 'false');
          b.textContent = t('pricing.periods.' + p) || p;
          b.addEventListener('click', function () { billing[plan] = p; renderPricing(); });
          toggle.appendChild(b);
        });
      }
      var period = plan === 'team' ? 'month' : billing[plan];
      var amount = plan === 'team' ? cfg.from : cfg[period];
      $$('[data-amount]', card).forEach(function (el) { el.textContent = money(amount); });
      $$('[data-per]', card).forEach(function (el) { el.textContent = ' ' + (t('pricing.per.' + period) || ''); });
      $$('[data-setup]', card).forEach(function (el) { el.textContent = money(cfg.setup); });
      var idx = plan === 'ready' ? 0 : plan === 'custom' ? 1 : 2;
      $$('[data-note]', card).forEach(function (el) { el.textContent = t('pricing.plans.' + idx + '.notes.' + period) || ''; });
      $$('[data-quota]', card).forEach(function (el) {
        el.textContent = (t('pricing.plans.2.quota') || '').replace('{worlds}', String(cfg.worlds)).replace('{stories}', String(cfg.stories));
      });
    });
    var note = $('[data-currency-note]');
    if (note) note.textContent = (PRICING.currencyNote && (PRICING.currencyNote[state.lang] || PRICING.currencyNote.en)) || '';
  }

  function getStoredLang() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(v) !== -1 ? v : 'en';
    } catch (e) { return 'en'; }
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    state.lang = lang;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
    applyLang();
  }

  function initLangToggle() {
    var btn = $('#lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      setLang(state.lang === 'en' ? 'ar' : 'en');
    });
  }

  /* ---------- header & mobile nav ---------- */

  function initHeader() {
    var header = $('#site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileNav() {
    var burger = $('#nav-burger');
    var nav = $('#site-nav');
    if (!burger || !nav) return;

    function setOpen(open) {
      document.body.classList.toggle('nav-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    burger.addEventListener('click', function () {
      setOpen(!document.body.classList.contains('nav-open'));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 940) setOpen(false);
    });
  }

  /* ---------- FAQ accordion (one open at a time) ---------- */

  function initFaq() {
    var items = $$('details.faq-item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  }

  /* ---------- scroll reveal ---------- */

  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var perParent = new Map();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function (el) {
      var parent = el.parentElement;
      var index = perParent.get(parent) || 0;
      perParent.set(parent, index + 1);
      el.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
      observer.observe(el);
    });
  }

  /* ---------- contact (config + fallback) ---------- */

  function sanitizeDigits(value) { return String(value || '').replace(/[^0-9]/g, ''); }

  function loadContact() {
    state.contact = FALLBACK;
    if (typeof window.fetch !== 'function') { renderContact(); return; }
    window.fetch('config/contact.config.json')
      .then(function (res) { return res && res.ok ? res.json() : null; })
      .then(function (data) {
        if (data && typeof data.email === 'string' && data.email) state.contact = data;
      })
      .catch(function () { state.contact = FALLBACK; })
      .then(function () { renderContact(); });
  }

  function buildCard(options) {
    var card = document.createElement('div');
    card.className = 'contact-card contact-card--' + options.cls;

    var chip = document.createElement('span');
    chip.className = 'cc-icon cc-icon--' + options.cls;
    chip.setAttribute('aria-hidden', 'true');
    var icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('class', 'icon');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-' + options.icon);
    icon.appendChild(use);
    chip.appendChild(icon);

    var box = document.createElement('span');
    box.className = 'cc-box';
    var label = document.createElement('span');
    label.className = 'cc-label';
    label.textContent = options.label;
    var value = document.createElement(options.href ? 'a' : 'span');
    value.className = 'cc-value';
    value.textContent = options.value;
    if (options.href) {
      value.setAttribute('href', options.href);
      if (options.external) {
        value.setAttribute('target', '_blank');
        value.setAttribute('rel', 'noopener noreferrer');
      }
    }
    if (options.ltr) value.setAttribute('dir', 'ltr');
    box.appendChild(label);
    box.appendChild(value);

    card.appendChild(chip);
    card.appendChild(box);
    return card;
  }

  function renderContact() {
    var grid = $('#contact-cards');
    var contact = state.contact;
    if (!grid || !contact) return;

    var address = (contact.address && (contact.address[state.lang] || contact.address.en)) || '';
    var whatsapp = sanitizeDigits(contact.whatsapp);

    var cards = [
      { cls: 'email', icon: 'mail', label: t('contact.emailLabel') || 'Email', value: contact.email, href: 'mailto:' + contact.email, ltr: true },
      { cls: 'whatsapp', icon: 'chat', label: t('contact.whatsappLabel') || 'WhatsApp', value: '+' + whatsapp, href: 'https://wa.me/' + whatsapp, external: true, ltr: true },
      { cls: 'phone', icon: 'phone', label: t('contact.phoneLabel') || 'Phone', value: contact.phone, ltr: true },
      { cls: 'website', icon: 'link', label: t('contact.websiteLabel') || 'Website', value: contact.website, href: contact.website, external: true, ltr: true },
      { cls: 'address', icon: 'pin', label: t('contact.addressLabel') || 'Location', value: address }
    ];

    grid.textContent = '';
    cards.forEach(function (c) {
      if (!c.value) return;
      grid.appendChild(buildCard(c));
    });

    var mailBtn = $('#contact-mail');
    if (mailBtn && contact.email) mailBtn.setAttribute('href', 'mailto:' + contact.email);
    var waBtn = $('#contact-whatsapp');
    if (waBtn && whatsapp) waBtn.setAttribute('href', 'https://wa.me/' + whatsapp);
  }

  /* ---------- worlds: categories + cards (js/worlds-data.js) ---------- */

  var worldFilter = { category: 'all', occasion: null };

  function bi(obj) { return obj ? (obj[state.lang] || obj.en || obj.ar || '') : ''; }
  function fill(str, params) {
    return String(str || '').replace(/\{(\w+)\}/g, function (m, k) { return params[k] !== undefined ? params[k] : m; });
  }
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function renderWorlds() {
    var bar = $('#worlds-filters');
    var grid = $('#worlds-grid');
    if (!bar || !grid) return;
    var cats = window.DW_CATEGORIES || [];
    var worlds = window.DW_WORLDS || [];
    var catById = {};
    cats.forEach(function (c) { catById[c.id] = c; });
    var count = function (id) { return worlds.filter(function (w) { return w.categories.indexOf(id) !== -1; }).length; };
    var countOcc = function (id) { return worlds.filter(function (w) { return (w.occasions || []).indexOf(id) !== -1; }).length; };

    function chip(label, n, active, onClick, color) {
      var b = make('button', 'cat-chip' + (active ? ' is-active' : '') + (n === 0 ? ' is-soon' : ''));
      b.type = 'button';
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (color) b.style.setProperty('--chip', color);
      b.appendChild(make('span', null, label));
      b.appendChild(make('span', 'cat-count', n === 0 ? (t('worlds.soon') || 'Soon') : String(n)));
      b.addEventListener('click', onClick);
      return b;
    }

    bar.textContent = '';
    var row = make('div', 'cat-row');
    row.appendChild(chip('🌍 ' + (t('worlds.all') || 'All'), worlds.length, worldFilter.category === 'all', function () { worldFilter.category = 'all'; worldFilter.occasion = null; renderWorlds(); }));
    cats.forEach(function (c) {
      row.appendChild(chip((c.icon || '') + ' ' + bi(c.name), count(c.id), worldFilter.category === c.id, function () { worldFilter.category = c.id; worldFilter.occasion = null; renderWorlds(); }, c.color));
    });
    bar.appendChild(row);
    var current = catById[worldFilter.category];
    if (current && current.occasions && current.occasions.length) {
      var sub = make('div', 'cat-row cat-row--sub');
      sub.appendChild(chip(t('worlds.allOccasions') || 'All', count(current.id), !worldFilter.occasion, function () { worldFilter.occasion = null; renderWorlds(); }));
      current.occasions.forEach(function (o) {
        sub.appendChild(chip((o.icon || '') + ' ' + bi(o.name), countOcc(o.id), worldFilter.occasion === o.id, function () { worldFilter.occasion = o.id; renderWorlds(); }));
      });
      bar.appendChild(sub);
    }

    var shown = worlds.filter(function (w) {
      if (worldFilter.category === 'all') return true;
      if (w.categories.indexOf(worldFilter.category) === -1) return false;
      return !worldFilter.occasion || (w.occasions || []).indexOf(worldFilter.occasion) !== -1;
    });

    grid.textContent = '';
    if (!shown.length) {
      var name = worldFilter.occasion && current ? bi((current.occasions.filter(function (o) { return o.id === worldFilter.occasion; })[0] || {}).name) : bi(current && current.name);
      var soon = make('div', 'world-soon');
      soon.appendChild(make('div', 'world-soon-icon', (current && current.icon) || '✨'));
      soon.appendChild(make('h3', null, fill(t('worlds.soonTitle'), { name: name })));
      soon.appendChild(make('p', null, (current ? bi(current.description) + ' ' : '') + (t('worlds.soonText') || '')));
      var cta = make('a', 'btn btn-primary', t('worlds.soonCta') || 'Contact us');
      cta.href = '#contact';
      soon.appendChild(cta);
      grid.appendChild(soon);
      return;
    }

    shown.forEach(function (w) {
      var card = make('article', 'world-card');
      var media = make('div', 'world-media');
      var img = document.createElement('img');
      img.src = w.image; img.alt = ''; img.loading = 'lazy';
      img.onerror = function () { this.remove(); };
      media.appendChild(img);
      var age = make('span', 'world-age', '👶 ' + fill(t('worlds.ages'), { min: w.ages.min, max: w.ages.max }));
      media.appendChild(age);
      card.appendChild(media);

      var body = make('div', 'world-body');
      body.appendChild(make('h3', null, bi(w.name)));
      var tags = make('div', 'world-tags');
      w.categories.forEach(function (id) {
        var c = catById[id]; if (!c) return;
        var tag = make('span', 'world-tag', (c.icon || '') + ' ' + bi(c.name));
        tag.style.setProperty('--tag', c.color || '#6C5CE7');
        tags.appendChild(tag);
      });
      body.appendChild(tags);
      body.appendChild(make('p', null, bi(w.text)));
      body.appendChild(make('p', 'world-story', '📖 ' + fill(t('worlds.story'), { story: bi(w.story) })));
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------- boot ---------- */

  function init() {
    document.documentElement.classList.add('js');
    state.lang = getStoredLang();
    applyLang();
    initLangToggle();
    initHeader();
    initMobileNav();
    initFaq();
    initReveal();
    loadContact();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
