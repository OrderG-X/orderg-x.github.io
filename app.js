/* 设计工作台 · Design Studio — site script (zero dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- safe storage ---------- */
  function store(kind) {
    return {
      get: function (k) { try { return window[kind].getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window[kind].setItem(k, v); } catch (e) {} }
    };
  }
  var local = store('localStorage');
  var session = store('sessionStorage');

  /* ---------- i18n ---------- */
  var EN = {
    'a11y.skip': 'Skip to content',
    'brand.name': 'Design Studio',
    'brand.aria': 'Design Studio · DSH plugin',
    'nav.aria': 'Main',
    'nav.gallery': 'Gallery',
    'nav.workflow': 'Workflow',
    'nav.features': 'Features',
    'nav.install': 'Install',
    'nav.faq': 'FAQ',
    'lang.label': '中',
    'lang.aria': '切换到中文',
    'theme.aria': 'Toggle light / dark theme',
    'gh.aria': 'GitHub stars',

    'hero.eyebrow': 'DSH plugin · v2.5.0 · MIT open source',
    'hero.title': 'Say it once.<br>Get three directions,<br>side by side.',
    'hero.lead': 'Design Studio is an open-source design plugin for DeepSeek Harness (DSH). Web pages, apps, mini programs, posters and slides grow screen by screen on a live canvas — click to edit, export in one go, turn it into code.',
    'hero.ctaInstall': 'Install plugin',
    'pill.aria': 'Package name',
    'pill.label': 'Type this in DSH › Add plugin',
    'copy.label': 'Copy',
    'copy.done': 'Copied',
    'copy.toast': 'Copied dsh-design-studio',
    'copy.fail': 'Copy failed — select the text manually',
    'hero.viewAria': 'Switch preview',
    'hero.viewShot': 'Canvas',
    'hero.viewDemo': 'Full demo GIF',
    'hero.loading': 'Loading demo (5.3 MB)…',
    'hero.altShot': 'Design Studio canvas: one gym-app brief rendered as three directions A/B/C, with Layout, Color and Copy cursors drawing the third screen',
    'hero.altDemo': 'Full demo: one sentence, three directions, pick one, click to edit',
    'zoom.aria': 'Zoom image',
    'zoom.hint': 'Click to zoom',

    'stats.aria': 'Numbers',
    'stats.templates': 'templates',
    'stats.styles': 'styles',
    'stats.components': 'interactive components',
    'stats.kinds': 'design formats',

    'gallery.eyebrow': 'Gallery',
    'gallery.title': 'The library and real output, in pictures',
    'gallery.lead': 'All real screenshots from the plugin. Click to zoom, use ← → to browse.',
    'gallery.tabsAria': 'Gallery categories',
    'tab.templates': 'Templates',
    'tab.kinds': 'New kinds',
    'tab.styles': 'Style wall',
    'tab.components': 'Components',
    'tab.tryon': 'Try-on',
    'tab.showcase': 'Showcase',

    'p1.title': '112 templates — copy one and keep going',
    'p1.body': 'Filter the library by kind: App 15, Mini program 14, Web 13, Tablet 11, Slides 10, Poster 9, Desktop 9, Email 9, Embedded HMI 7, Resume 5, Forms & certificates 5, Dashboard 5 (incl. 6 Home Assistant panels).',
    'p1.li1': 'Hit “Copy template” to fork it into your own designs',
    'p1.li2': 'Each card shows the kind, screen count and commercial-use status',
    'p1.li3': 'Add your pick to the chat, add one line, send',
    'p1.alt': 'Template library: 112 templates filtered by App, mini program, web, poster, slides, embedded HMI, Home Assistant and more',

    'p2.title': 'New in v2.2: dashboards, resumes, forms & certificates',
    'p2.body': 'Dashboards render at 1920×1080, resumes lay out on A4, and quotes, order confirmations and certificates are all one prompt away.',
    'p2.li1': 'Export to PNG / PDF / PPT in one click',
    'p2.li2': 'Click-to-edit and code handoff work just like every other kind',
    'p2.alt': 'v2.2 new kinds: logistics dashboard, two-column resumes, quote, order confirmation and certificate',

    'p3.title': '50 style cards in 5 moods',
    'p3.body': 'Glass, Dark premium, Chinese elegance, Playful, Pro tech, plus industrial, smart-home, medical and OLED embedded HMI cards — each pins down palette, type and corner radius.',
    'p3.li1': 'Click “Add to chat” and the design follows that style',
    'p3.li2': 'No style given? The model picks a card for the subject first',
    'p3.li3': 'Sticky frosted header and a back-to-top button for long lists',
    'p3.alt': 'Style wall: Glass, Dark premium, Chinese elegance, Playful, Sporty energy, Pro tech style cards',

    'p4.title': '132 real components you can play with',
    'p4.body': 'Jelly like button, magnifying dock, clicky knob, streaming reply, floating action button, embedded HMI arc gauges & thermostats… across 14 groups, from app screens, mini programs and e-commerce to charts, AI interactions, gestures and embedded HMI.',
    'p4.li1': 'Interactive right inside the card — not a static picture',
    'p4.li2': 'Add your pick to the chat and drop it into the design',
    'p4.alt': 'Component library: jelly like, magnifying dock, clicky knob, streaming reply, FAB, embedded HMI controls and more',

    'p5.title': 'Try a style on in one click, save when it fits',
    'p5.body': 'Pick a style in the Theme panel and all 6 screens switch at once; not right? Cancel or Restore. Flow lines on the canvas show how screens link to each other.',
    'p5.li1': 'Recommended, All and My styles, kept apart',
    'p5.li2': 'Give a reference image and save it as your own style',
    'p5.alt': 'Theme panel: a 6-screen gym membership app trying on the Dark premium style, with flow lines between screens',

    'p6.title': 'Export a showcase, send it to the client',
    'p6.body': 'A 6-screen gym membership app laid out as one presentation image, with device frames, screen names and the date.',
    'p6.li1': 'Also exports PDF, PPT, or an offline HTML demo that opens with a double-click',
    'p6.li2': 'Scan a QR code to preview at real device size on your phone',
    'p6.alt': 'Exported showcase: six screens of a gym membership app in device frames, labelled',

    'wf.eyebrow': 'Workflow',
    'wf.title': 'From one sentence to shippable code',
    'wf.s1.title': 'Pick a start, or just say it',
    'wf.s1.body': 'Choose a template or style, or simply describe what you need. Three directions appear side by side; pick one to build the full set while the Layout, Color and Copy cursors draw it live.',
    'wf.s2.title': 'Click it, change it',
    'wf.s2.body': 'Select an element or circle it with the pen, then say what to change. Text, style and page settings all undo and redo; switch page states and drive them with mock.json data.',
    'wf.s3.title': 'Auto-check, then export',
    'wf.s3.body': 'Checks text overflow, contrast and the Dynamic Island / mini-program capsule safe areas. Export PNG / PDF / PPT / offline HTML demo, or scan to preview on a real phone.',
    'wf.s4.title': 'Hand off as code, screen-diffed',
    'wf.s4.body': 'Convert to React / Vue / Next.js / Flutter / HTML / uni-app / native mini program, or LVGL and QML for embedded screens — compared against the design pixel by pixel, screen by screen.',
    'cur.layout': 'Layout',
    'cur.color': 'Color',
    'cur.copy': 'Copy',

    'ft.eyebrow': 'Features',
    'ft.title': 'Everything a design needs, in one sidebar',
    'ft.cursors.title': 'Three directions, live multi-cursor',
    'ft.cursors.body': 'One brief, versions A / B / C side by side. Layout drags out selection boxes, Color floods in the palette, Copy types the words — you see every new block arrive.',
    'ft.code.mp': 'Native mini program',
    'ft.code.diff': 'Pixel diff per screen',
    'ft.code.title': 'Code handoff, pixel-diffed',
    'ft.code.body': 'Each screen is screenshotted and diffed after it is written; the next one starts only once the difference is below 3%. Mini programs and embedded screens too.',
    'ft.check.i1': 'Text overflow & clipping',
    'ft.check.i2': 'Low contrast (WCAG)',
    'ft.check.i3': 'Dynamic Island / capsule safe area',
    'ft.check.i4': 'Tap targets & text too small',
    'ft.check.title': 'Design check',
    'ft.check.body': 'Issues are pinned right on the page; click one to jump there. The model also checks its own work before handing it over.',
    'ft.export.title': 'Export & share',
    'ft.export.body': 'Export hundreds of screens at once, with screen-to-screen links still clickable in the PPT. Offline HTML demos keep the device frames; scan to view at real size.',
    'ft.edit.title': 'Select, pen, undo & redo',
    'ft.edit.body': 'Click an element or circle it with the pen and say what to change; also open existing projects directly to edit UI (with React 18/19 source location), with full undo & redo.',
    'ft.mock.title': 'States & mock data',
    'ft.mock.body': 'Say “make clicks really change things” and the model writes a mock.json data source: changes stick across pages and reloads.',
    'ft.fonts.title': '18 free-for-commercial-use fonts',
    'ft.fonts.body': 'Source Han Sans / Serif, Smiley Sans, the ZCOOL family, brush kaishu and xingshu, plus Inter and other Latin faces — bundled with your exports.',
    'ft.ds.title': '5 design guidelines · 64 placeholders',
    'ft.ds.body': 'Create or visually edit colors, fonts, radii and notes at zero token cost, or extract from any website; plus 64 AI placeholder illustrations.',
    'ft.lib.title': 'Library & 1,506 icons, ready to use',
    'ft.lib.body': 'Templates, styles, components and design guidelines live in the Library — pick one, hit “Add to chat” and go. Plus 1,506 monochrome vector icons (110 built-in offline) picked automatically by AI.',
    'ft.kinds.title': '14 design formats',
    'ft.kinds.body': 'Phones, browsers and app windows, each in its own device frame.',
    'kind.web': 'Web',
    'kind.mp': 'Mini program',
    'kind.desktop': 'Desktop app',
    'kind.tablet': 'Tablet',
    'kind.poster': 'Poster',
    'kind.slides': 'Slides',
    'kind.email': 'Email',
    'kind.resume': 'Resume',
    'kind.docs': 'Forms & certificates',
    'kind.dashboard': 'Dashboard',
    'kind.roadmap': 'Roadmaps & mind maps',
    'kind.dsh': 'DSH plugin UI',
    'kind.embedded': 'Embedded screen',

    'in.eyebrow': 'Install',
    'in.title': 'Three steps. No restart.',
    'in.s1': 'In DSH, open <b>Plugins</b> on the left → <b>Add plugin</b>',
    'in.s2': 'Enter <code>dsh-design-studio</code> and install (falls back to a China mirror if npm is unreachable)',
    'in.s3': 'Click <b>Enable now</b>, then start a new session in <b>Design mode</b>',
    'in.note': 'Works in the DSH desktop app and web app on Mac and Windows. Design check needs Chrome or Edge installed.',
    'in.cardAria': 'Install details',
    'in.pkg': 'PACKAGE',
    'in.release': 'Latest release',
    'in.market': 'DSH Plugin Market',
    'in.source': 'Source',

    'faq.eyebrow': 'FAQ',
    'faq.title': 'Questions',
    'faq.q1': 'What is Design Studio?',
    'faq.a1': 'Design Studio (package <code>dsh-design-studio</code>) is an MIT-licensed design plugin for DeepSeek Harness (DSH). In Design mode, describe what you want and web pages, apps, mini programs, posters, slides and more are generated live on the canvas on the right — click to edit, export images and documents, or turn them into front-end code.',
    'faq.q2': 'Is it free?',
    'faq.a2': 'The plugin itself is MIT open source and free to use; the source is on GitHub. Designs are generated with the model you configured in DSH.',
    'faq.q3': 'Which platforms are supported?',
    'faq.a3': 'The DSH desktop app and web app on Mac and Windows. No DSH restart needed after install. Design check needs Chrome or Edge on your computer.',
    'faq.q4': 'What can I design?',
    'faq.a4': '14 formats: web, app, mini program, desktop app, tablet, poster, slides, email, resume, forms & certificates, dashboard, roadmaps & mind maps, plus DSH plugin UI and embedded screens.',
    'faq.q5': 'What code can it produce?',
    'faq.a5': 'React, Vue, Next.js, Flutter and plain HTML; mini programs to uni-app or native WeChat mini program; embedded screens to LVGL (C) or Qt Quick / QML. Every screen is then pixel-diffed against the design.',
    'faq.q6': 'npm is unreachable during install — now what?',
    'faq.a6': 'DSH switches to a China mirror automatically. Just enter <code>dsh-design-studio</code> as usual.',
    'faq.q7': 'How do I update?',
    'faq.a7': 'From DSH 0.2.2 on, open Design Studio on the Plugins page and click “Update to …”.',

    'footer.tag': 'An open-source design plugin for DeepSeek Harness.',
    'footer.notice': 'Sample designs shown are AI-generated',
    'footer.project': 'Project',
    'footer.more': 'More DSH plugins',
    'footer.by': 'Made by',
    'footer.license': 'MIT License',

    'lb.aria': 'Image preview',
    'lb.close': 'Close',
    'lb.prev': 'Previous',
    'lb.next': 'Next'
  };

  var ZH_DYNAMIC = {
    'copy.done': '已复制',
    'copy.toast': '已复制 dsh-design-studio',
    'copy.fail': '复制失败，请手动选中复制'
  };

  var TITLES = {
    zh: document.title,
    en: 'Design Studio — open-source design plugin for DeepSeek Harness (DSH)'
  };

  var zhCache = new Map();      // element -> original innerHTML
  var zhAttrCache = new Map();  // element -> {attr: value}
  var lang = 'zh';

  function t(key) {
    if (lang === 'en' && EN[key] != null) return EN[key];
    return ZH_DYNAMIC[key] != null ? ZH_DYNAMIC[key] : (EN[key] || key);
  }

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'zh';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!zhCache.has(el)) zhCache.set(el, el.innerHTML);
      var key = el.getAttribute('data-i18n');
      el.innerHTML = lang === 'en' && EN[key] != null ? EN[key] : zhCache.get(el);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var cache = zhAttrCache.get(el);
      if (!cache) { cache = {}; zhAttrCache.set(el, cache); }
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var i = pair.indexOf(':');
        if (i < 0) return;
        var attr = pair.slice(0, i).trim();
        var key = pair.slice(i + 1).trim();
        if (!(attr in cache)) cache[attr] = el.getAttribute(attr) || '';
        el.setAttribute(attr, lang === 'en' && EN[key] != null ? EN[key] : cache[attr]);
      });
    });
    root.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    document.title = TITLES[lang];
    root.classList.remove('i18n-pending');
    if (lb.isOpen) lb.render();
  }

  function initialLang() {
    var m = /[?&]lang=(en|zh)\b/.exec(location.search);
    if (m) return m[1];
    return local.get('dsh-site-lang') === 'en' ? 'en' : 'zh';
  }

  /* ---------- theme ---------- */
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#f6f7f9' : '#0a0b0f');
  }

  /* ---------- toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 1800);
  }

  /* ---------- copy ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var timer;
    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy')).then(function (ok) {
        if (!ok) { toast(t('copy.fail')); return; }
        var label = btn.querySelector('[data-i18n="copy.label"]');
        btn.classList.add('is-copied');
        if (label) label.textContent = t('copy.done');
        toast(t('copy.toast'));
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.innerHTML = lang === 'en' ? EN['copy.label'] : (zhCache.get(label) || '复制');
        }, 1600);
      });
    });
  });

  /* ---------- header shadow on scroll ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- hero: screenshot / GIF ---------- */
  var frame = document.querySelector('.media-frame');
  var demoWrap = document.querySelector('.media-demo');
  var demoImg = demoWrap ? demoWrap.querySelector('img') : null;
  document.querySelectorAll('[data-hero-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var view = btn.getAttribute('data-hero-view');
      document.querySelectorAll('[data-hero-view]').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (frame) frame.setAttribute('data-view', view);
      if (view === 'demo' && demoImg && !demoImg.getAttribute('src')) {
        demoWrap.classList.add('is-loading');
        var done = function () { demoWrap.classList.remove('is-loading'); };
        demoImg.addEventListener('load', done, { once: true });
        demoImg.addEventListener('error', done, { once: true });
        demoImg.setAttribute('src', demoImg.getAttribute('data-src'));
      }
    });
  });

  /* ---------- gallery tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t2) {
      var on = t2 === tab;
      t2.classList.toggle('is-active', on);
      t2.setAttribute('aria-selected', on ? 'true' : 'false');
      t2.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t2.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  /* ---------- lightbox ---------- */
  var dialog = document.getElementById('lightbox');
  var lb = {
    isOpen: false,
    items: [],
    index: 0,
    trigger: null,
    render: function () {}
  };

  if (dialog && typeof dialog.showModal === 'function') {
    var lbImg = dialog.querySelector('.lb-img');
    var lbCap = dialog.querySelector('.lb-caption');
    var lbCount = dialog.querySelector('.lb-count');

    lb.render = function () {
      var el = lb.items[lb.index];
      if (!el) return;
      var img = el.querySelector('img');
      lbImg.src = el.getAttribute('data-zoom-src');
      lbImg.alt = img ? img.getAttribute('alt') || '' : '';
      lbCap.textContent = lbImg.alt;
      lbCount.textContent = lb.items.length > 1 ? (lb.index + 1) + ' / ' + lb.items.length : '';
      dialog.classList.toggle('is-single', lb.items.length < 2);
    };

    var open = function (trigger) {
      var group = trigger.getAttribute('data-zoom-group');
      lb.items = Array.prototype.slice.call(document.querySelectorAll('[data-zoom][data-zoom-group="' + group + '"]'));
      lb.index = Math.max(0, lb.items.indexOf(trigger));
      lb.trigger = trigger;
      lb.render();
      dialog.showModal();
      lb.isOpen = true;
      root.classList.add('is-locked');
    };
    var step = function (d) {
      if (lb.items.length < 2) return;
      lb.index = (lb.index + d + lb.items.length) % lb.items.length;
      lb.render();
    };

    document.querySelectorAll('[data-zoom]').forEach(function (el) {
      el.addEventListener('click', function () { open(el); });
    });

    dialog.querySelector('.lb-close').addEventListener('click', function () { dialog.close(); });
    dialog.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
    dialog.querySelector('.lb-next').addEventListener('click', function () { step(1); });

    // backdrop / empty-area click closes
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.classList.contains('lb-figure') || e.target.classList.contains('lb-top')) dialog.close();
    });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });

    dialog.addEventListener('close', function () {
      lb.isOpen = false;
      root.classList.remove('is-locked');
      var trig = lb.trigger;
      // keep the gallery in sync with where the viewer ended up
      var last = lb.items[lb.index];
      if (last && last !== trig && last.closest('.panel')) {
        var panel = last.closest('.panel');
        var tab = document.getElementById(panel.getAttribute('aria-labelledby'));
        if (tab) selectTab(tab, false);
        trig = last;
      }
      if (trig && typeof trig.focus === 'function') trig.focus({ preventScroll: true });
    });
  }

  /* ---------- GitHub stars ---------- */
  var STAR_KEY = 'dsh-site-stars';
  var STAR_TTL = 60 * 60 * 1000;
  function fmtStars(n) {
    if (typeof n !== 'number' || !isFinite(n) || n <= 0) return null;
    return n >= 1000 ? (Math.round(n / 100) / 10).toString().replace(/\.0$/, '') + 'k' : String(n);
  }
  function paintStars(text) {
    if (!text) return;
    document.querySelectorAll('[data-stars]').forEach(function (el) { el.textContent = text; });
  }
  function loadStars() {
    try {
      var cached = JSON.parse(session.get(STAR_KEY) || 'null');
      if (cached && typeof cached.n === 'number' && Date.now() - cached.t < STAR_TTL) {
        paintStars(fmtStars(cached.n));
        return;
      }
    } catch (e) {}
    if (!window.fetch) return;
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
    fetch('https://api.github.com/repos/OrderG-X/dsh-design-studio', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var n = data && data.stargazers_count;
        var text = fmtStars(n);
        if (text) {
          paintStars(text);
          session.set(STAR_KEY, JSON.stringify({ n: n, t: Date.now() }));
        }
      })
      .catch(function () { /* keep fallback */ })
      .then(function () { if (timer) clearTimeout(timer); });
  }

  /* ---------- toggles ---------- */
  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = lang === 'en' ? 'zh' : 'en';
      applyLang(next);
      local.set('dsh-site-lang', next);
    });
  }
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(next);
      local.set('dsh-site-theme', next);
    });
  }

  /* ---------- boot ---------- */
  setTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  // snapshot the Chinese source text before anything mutates it
  document.querySelectorAll('[data-i18n]').forEach(function (el) { zhCache.set(el, el.innerHTML); });
  var startLang = initialLang();
  if (startLang === 'en') applyLang('en');
  else root.classList.remove('i18n-pending');
  loadStars();
})();
