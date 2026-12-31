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
    'brand.aria': 'Design Studio · AI design workbench',
    'nav.aria': 'Main',
    'nav.gallery': 'Gallery',
    'nav.workflow': 'Workflow',
    'nav.features': 'Features',
    'nav.install': 'Install',
    'nav.changelog': 'Changelog',
    'nav.faq': 'FAQ',
    'lang.label': '中',
    'lang.aria': '切换到中文',
    'theme.aria': 'Toggle light / dark theme',
    'gh.aria': 'GitHub stars',

    'hero.eyebrow': 'v3.2.0 · Native Side Panel · MIT',
    'hero.title': 'Say it once.<br>Get three directions,<br>side by side.',
    'hero.lead': 'Open-source AI design workbench. The canvas opens in the side panel of Codex, Antigravity and Grok Build desktop (formerly Cursor), with no address bar, and your notes go back to the same chat. Claude Code, OpenCode, VS Code, Windsurf and DSH work too.',
    'hero.ctaInstall': 'Install now',
    'pill.aria': 'Quick install command',
    'pill.modeAria': 'Switch install mode',
    'pill.modeStandalone': 'Native Plugin 3.2',
    'pill.modeDsh': 'DSH Plugin',
    'pill.labelStandalone': 'Replace codex with your agent name',
    'pill.labelDsh': 'Type this in DSH › Add plugin',
    'copy.label': 'Copy',
    'copy.done': 'Copied',
    'copy.toast': 'Copied {text}',
    'copy.fail': 'Copy failed — select the text manually',
    'hero.viewAria': 'Switch preview',
    'hero.viewShot': 'Canvas',
    'hero.viewDemo': 'Full demo GIF',
    'hero.loading': 'Loading demo (2.6 MB)…',
    'hero.altShot': 'Design Studio canvas: one gym-app brief rendered as three directions A/B/C, with Layout, Color and Copy cursors drawing the third screen',
    'hero.altDemo': 'Full demo: one sentence, three directions, pick one, click to edit',
    'zoom.aria': 'Zoom image',
    'zoom.hint': 'Click to zoom',

    'stats.aria': 'Numbers',
    'stats.templates': 'templates',
    'stats.styles': 'style cards',
    'stats.components': 'interactive components',
    'stats.museum': 'CC0 museum artworks',

    'gallery.eyebrow': 'Gallery',
    'gallery.title': 'The library and real output, in pictures',
    'gallery.lead': 'All real screenshots from the workbench. Click to zoom, use ← → to browse.',
    'gallery.tabsAria': 'Gallery categories',
    'tab.templates': 'Templates',
    'tab.kinds': 'Formats',
    'tab.styles': 'Style wall',
    'tab.components': 'Components',
    'tab.tryon': 'Try-on',
    'tab.showcase': 'Showcase',

    'p1.title': '130 templates — copy one and keep going',
    'p1.body': 'Covers all 14 core design formats plus custom frames, including script-free flagship apps like MochiLang, Cardfolio, Miwen Vinyl and PaceSlip — with 12 recently remade templates bundled offline.',
    'p1.li1': 'Opens in sandboxed trial mode first; click Keep only when you like it',
    'p1.li2': 'Each card shows format, screen count and license, with live hover preview',
    'p1.li3': 'Add your pick to the chat, add one line, send',
    'p1.alt': 'Template library: 130 templates filtered by App, mini program, web, poster, slides, embedded HMI, Home Assistant and more',

    'p2.title': '14 formats: dashboards, resumes, forms & embedded',
    'p2.body': 'Dashboards render at 1920×1080, resumes lay out on A4, and quotes, certificates, roadmaps and embedded screens each preserve their own viewport on mixed-size canvases.',
    'p2.li1': 'Export to PNG / PDF / PPT / offline HTML demo in one click',
    'p2.li2': 'Click-to-edit, automated checks and code handoff work for every format',
    'p2.alt': 'Formats showcase: logistics dashboard, two-column resumes, quote, order confirmation and certificate',

    'p3.title': '54 style cards — every single one bundled offline',
    'p3.body': 'Minimal, Tactile, Trendy, Business and Eastern moods plus 5 LVGL-safe embedded HMI styles — every sample reshot, pinning down palette, type and radii.',
    'p3.li1': 'Click “Add to chat” and the design follows that style',
    'p3.li2': 'All 54 cards work completely offline with zero network fetch',
    'p3.li3': 'Sticky frosted header and a back-to-top button for long lists',
    'p3.alt': 'Style wall: 54 style cards covering Glass, Dark premium, Chinese elegance, Playful, Pro tech and more',

    'p4.title': '168 offline interactive components ready to inspect or reuse',
    'p4.body': 'Jelly like button, magnifying dock, clicky knob, liquid tab bar, embedded HMI gauges and thermostats… all shipped offline; AI fetches clean source via <code>find_components</code>.',
    'p4.li1': 'Interactive right inside the card — not a static picture',
    'p4.li2': 'Add your pick to the chat, or let the model search and adapt it directly',
    'p4.alt': 'Component library: 168 live interactive components including jelly like, dock, knob, FAB and embedded HMI widgets',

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
    'ft.title': 'Everything a design needs, right on the canvas',
    'ft.hosts.native': 'Native plugin',
    'ft.hosts.narrow': 'No localhost bar',
    'ft.hosts.title': 'Native panel in Codex, Antigravity and Grok Build (3.2)',
    'ft.hosts.body': 'Installs as a native plugin and opens the canvas in the agent’s own panel, with no localhost address bar. What you select or write goes back to the current chat. Command-line agents such as Claude Code get a separate window without an address bar.',
    'ft.restyle.before': 'Before',
    'ft.restyle.after': 'After',
    'ft.restyle.login': 'Sign in once',
    'ft.restyle.safe': 'Write requests blocked',
    'ft.restyle.title': 'Restyle your existing project (v2.12)',
    'ft.restyle.body': 'Recognizes front-end, server-rendered (Laravel / Django / Rails / Spring / Flask) and monorepo apps; reuse one sidebar login for checks, drag a Before/After divider, and inspect dialogs without triggering data writes.',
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
    'ft.ds.title': '199 museum artworks · 14 design guidelines',
    'ft.ds.body': 'Public-domain CC0 works from the Cleveland Museum of Art (cut-out objects, textiles, paintings — ready to ship), plus 14 zero-token visual guidelines and 64 AI placeholders.',
    'ft.lib.title': 'Library, 1,506 icons & ZH / EN / RU UI',
    'ft.lib.body': 'Templates, all 54 offline style cards and 168 offline components live in the Library; paired with 1,506 monochrome icons (110 built in) and full Chinese, English and Russian interfaces.',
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
    'in.title': 'One command for your agent, or stay in DSH',
    'in.modeAria': 'Install mode',
    'in.modeStandalone': 'Native Plugin 3.2',
    'in.modeDsh': 'DSH Plugin',
    'in.st1': 'Pick your agent and run the one-line command. Codex, Antigravity and Grok Build get a native plugin, and older entries are cleaned up. Add <code>--dry-run</code> to preview',
    'in.st2': 'Ask your agent to open the canvas. Codex, Antigravity and Grok Build desktop open it in their own panel; command-line agents open a separate window with <code>design-studio ui</code>',
    'in.st3': 'Pick elements, draw markup or leave fix notes on the canvas — feedback sends straight into the chat or via the durable queue; run <code>uninstall</code> anytime to clean up',
    'in.stNote': 'Works on macOS, Windows and Linux (x64 / ARM64) with Node.js 20+. Data stays isolated in <code>~/.design-studio/</code>. Design check and live dev-server mirroring need Chrome, Chromium or Edge.',
    'in.s1': 'In DSH, open <b>Plugins</b> on the left → <b>Add plugin</b>',
    'in.s2': 'Enter <code>dsh-design-studio</code> and install (falls back to a China mirror if npm is unreachable)',
    'in.s3': 'Click <b>Enable now</b>, then start a new session in <b>Design mode</b>',
    'in.note': 'Works on macOS and Windows with DSH 0.1 / 0.2 / 0.3.x / 0.4.x desktop and web apps. No restart needed. Design check needs Chrome or Edge.',
    'in.cardAria': 'Install details',
    'in.pickHost': 'PICK YOUR AGENT (v3.2.0 · ONE-CLICK)',
    'in.hostListAria': 'Choose an agent host',
    'in.hostGeneric': 'Generic MCP',
    'in.pkg': 'DSH PACKAGE (@LATEST)',
    'in.release': 'Release 3.2',
    'in.legacy': 'Legacy 2.x archive',
    'in.guide': 'Standalone host guide',
    'in.market': 'DSH Plugin Market',
    'in.source': 'Source',

    'cl.eyebrow': 'Changelog',
    'cl.title': 'What changed in every release',
    'cl.lead': 'Synced from GitHub Releases. Click any version to read the full notes.',
    'cl.filterAria': 'Filter by release series',
    'cl.searchLabel': 'Search the changelog',
    'cl.searchPh': 'Search: Codex, museum, Flutter',
    'cl.all': 'All',
    'cl.latest': 'Latest',
    'cl.beta': 'Beta',
    'cl.meta': 'Showing {shown} of {count} releases · updated {date}',
    'cl.metaMatch': '{count} matching releases · showing {shown}',
    'cl.more': 'Show all {n} releases',
    'cl.less': 'Show fewer',
    'cl.empty': 'No release matches “{q}”.',
    'cl.emptySeries': 'No release in this series yet.',
    'cl.clear': 'Clear search',
    'cl.view': 'View {tag} on GitHub',
    'cl.image': 'Image',
    'cl.loading': 'Loading release history…',
    'cl.error': 'Couldn’t load the release history here. Read it on GitHub instead.',
    'cl.fullLog': 'Full CHANGELOG.md',
    'cl.ghReleases': 'GitHub Releases',

    'faq.eyebrow': 'FAQ',
    'faq.title': 'Questions',
    'faq.q1': 'What is Design Studio?',
    'faq.a1': 'Design Studio (package <code>dsh-design-studio</code>) is an MIT-licensed AI design workbench. In 3.2 the canvas opens in the side panel of Codex, Antigravity and Grok Build desktop (formerly Cursor), with no <code>localhost</code> address bar. It also connects to Claude Code, OpenCode, VS Code, Windsurf or any MCP agent, and still works as a DeepSeek Harness (DSH 0.1–0.4) plugin.',
    'faq.q8': 'Which agents does 3.2 support? Can I still get legacy 2.x?',
    'faq.a8': 'Codex, Antigravity and Grok Build (desktop and TUI) install as native plugins. Claude Code, OpenCode, VS Code, Windsurf and generic MCP connect in one command. The canvas opens in a side panel in Codex, Antigravity and Grok Build desktop, inside the chat in VS Code, and in a separate window elsewhere. In Grok Build desktop use the Agents Window; the editor window is not supported. Data stays in <code>~/.design-studio/</code>. If you need legacy 2.x, install <code>dsh-design-studio@2.12.3</code> or download <code>v2.12.3</code> from GitHub Releases anytime.',
    'faq.q2': 'Is it free?',
    'faq.a2': 'The workbench itself is MIT open source and free to use; the source is on GitHub. Designs are generated with the model configured in your agent or DSH.',
    'faq.q3': 'Which platforms are supported?',
    'faq.a3': 'Design Studio 3.2 supports macOS, Windows and Linux (x64 / ARM64) with Node.js 20+. The DSH plugin supports DSH 0.1–0.4 desktop and web apps on macOS and Windows with no restart. Design check and live dev-server mirroring need Chrome, Chromium or Edge.',
    'faq.q4': 'What can I design?',
    'faq.a4': '14 formats: web, app, mini program, desktop app, tablet, poster, slides, email, resume, forms & certificates, dashboard, roadmaps & mind maps, plus DSH plugin UI and embedded screens — and you can open existing front-end or server-rendered projects to restyle them.',
    'faq.q5': 'What code can it produce?',
    'faq.a5': 'React, Vue, Next.js, Flutter and plain HTML; mini programs to uni-app or native WeChat mini program; embedded screens to LVGL (C) or Qt Quick / QML. Every screen is then pixel-diffed against the design.',
    'faq.q6': 'npm is unreachable during install — now what?',
    'faq.a6': 'DSH switches to a China mirror automatically. For Standalone 3.2, point npm to a mirror registry before running npx, or download <code>dsh-design-studio.tgz</code> from the GitHub Release.',
    'faq.q7': 'How do I update?',
    'faq.a7': 'For Standalone 3.2, re-run <code>npx -y dsh-design-studio install &lt;host&gt;</code> to refresh the plugin/config and upgrade the daemon smoothly. From DSH 0.2.2 on, click “Update to …” on the Plugins page.',

    'footer.tag': 'Open-source AI design workbench for DSH and MCP agents.',
    'footer.notice': 'Sample designs shown are AI-generated',
    'footer.project': 'Project',
    'footer.more': 'More DSH plugins',
    'footer.changelog': 'Changelog',
    'footer.by': 'Made by',
    'footer.license': 'MIT License',

    'lb.aria': 'Image preview',
    'lb.close': 'Close',
    'lb.prev': 'Previous',
    'lb.next': 'Next'
  };

  var ZH_DYNAMIC = {
    'pill.labelStandalone': '替换 codex 为你的 Agent 名',
    'pill.labelDsh': '在 DSH「添加插件」中输入',
    'copy.done': '已复制',
    'copy.toast': '已复制 {text}',
    'copy.fail': '复制失败，请手动选中复制',
    'cl.all': '全部',
    'cl.latest': '最新',
    'cl.beta': 'Beta',
    'cl.meta': '显示 {shown} / {count} 个版本 · 最近更新 {date}',
    'cl.metaMatch': '匹配 {count} 个版本 · 显示 {shown} 个',
    'cl.more': '展开全部 {n} 个版本',
    'cl.less': '收起',
    'cl.empty': '没有找到与「{q}」相关的版本。',
    'cl.emptySeries': '这个系列暂时没有版本。',
    'cl.clear': '清除搜索',
    'cl.view': '在 GitHub 查看 {tag}',
    'cl.image': '图片',
    'cl.loading': '正在载入版本记录…',
    'cl.error': '这里暂时无法载入版本记录，可以直接去 GitHub 查看。'
  };

  var HOSTS = {
    codex: {
      cmd: 'npx -y dsh-design-studio install codex',
      zh: '装成 Codex 原生插件，画布开在右侧面板，没有地址栏。旧条目自动清理，可加 --dry-run 预览。',
      en: 'Installs the native Codex plugin with the canvas in the side panel. Cleans up older entries; add --dry-run to preview.'
    },
    claude: {
      cmd: 'npx -y dsh-design-studio install claude',
      zh: '接入 MCP 和 ui-design 技能，画布开在没有地址栏的独立窗口。支持 --scope project 与 --dry-run。',
      en: 'Adds the MCP server and ui-design skill; the canvas opens in a separate window. Supports --scope project and --dry-run.'
    },
    grok: {
      cmd: 'npx -y dsh-design-studio install grok',
      zh: '桌面版（原 Cursor）和终端版都装成原生插件。桌面版的画布开在 Agent 窗口自己的面板里，终端版用独立窗口。',
      en: 'Native plugin for the desktop app (formerly Cursor) and the TUI. Desktop opens the canvas in the Agents Window panel; the TUI uses a separate window.'
    },
    opencode: {
      cmd: 'npx -y dsh-design-studio install opencode',
      zh: '写入 OpenCode v2 的 opencode.json 本地 MCP 项；支持用户级与 --scope project。',
      en: 'Writes a local server entry into OpenCode v2 opencode.json at user or --scope project level.'
    },
    vscode: {
      cmd: 'npx -y dsh-design-studio install vscode',
      zh: '支持 macOS / Windows / Linux 用户级与工作区 .vscode/mcp.json（--scope project）。',
      en: 'Supports user mcp.json across macOS / Windows / Linux and workspace .vscode/mcp.json (--scope project).'
    },
    windsurf: {
      cmd: 'npx -y dsh-design-studio install windsurf',
      zh: '用户级安装，写入 ~/.codeium/windsurf/mcp_config.json 并部署 ui-design 技能。',
      en: 'User-scope install writing ~/.codeium/windsurf/mcp_config.json and the bundled ui-design skill.'
    },
    antigravity: {
      cmd: 'npx -y dsh-design-studio install antigravity',
      zh: '装成 Antigravity 原生插件，画布开在侧边面板，再次打开会回到同一个标签页。命令行版用独立窗口。',
      en: 'Installs the native Antigravity plugin with the canvas in the side panel; opening it again returns to the same tab. The CLI uses a separate window.'
    },
    generic: {
      cmd: 'npx -y dsh-design-studio install generic',
      zh: '打印标准 MCP stdio JSON 片段，可直接贴进任意支持 MCP 的客户端配置。',
      en: 'Prints a standard MCP stdio JSON snippet you can paste into any MCP-compatible host.'
    }
  };

  var TITLES = {
    zh: document.title,
    en: 'Design Studio — open-source AI design workbench for DSH, Codex, Claude Code & MCP agents'
  };

  var zhCache = new Map();      // element -> original innerHTML
  var zhAttrCache = new Map();  // element -> {attr: value}
  var lang = 'zh';

  function t(key) {
    if (lang === 'en' && EN[key] != null) return EN[key];
    return ZH_DYNAMIC[key] != null ? ZH_DYNAMIC[key] : (EN[key] || key);
  }
  function fmt(key, vars) {
    return t(key).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? String(vars[k]) : m; });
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
    if (typeof syncHeroInstall === 'function') syncHeroInstall();
    if (typeof syncHost === 'function') syncHost();
    if (lb.isOpen) lb.render();
    if (cl) cl.render();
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
      var payload = btn.getAttribute('data-copy') || '';
      copyText(payload).then(function (ok) {
        if (!ok) { toast(t('copy.fail')); return; }
        var label = btn.querySelector('[data-i18n="copy.label"]');
        btn.classList.add('is-copied');
        if (label) label.textContent = t('copy.done');
        toast(fmt('copy.toast', { text: payload }));
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.innerHTML = lang === 'en' ? EN['copy.label'] : (zhCache.get(label) || '复制');
        }, 1600);
      });
    });
  });

  /* ---------- hero quick-install switcher ---------- */
  var heroInstallMode = 'standalone';
  var heroInstallBtns = Array.prototype.slice.call(document.querySelectorAll('[data-hero-install]'));
  var heroInstallCode = document.querySelector('[data-hero-install-code]');
  var heroInstallCopy = document.querySelector('[data-hero-install-copy]');
  var heroInstallLabel = document.querySelector('[data-hero-install-label]');
  function syncHeroInstall() {
    var isStandalone = heroInstallMode === 'standalone';
    var cmd = isStandalone ? HOSTS[activeHost].cmd : 'dsh-design-studio';
    heroInstallBtns.forEach(function (b) {
      var on = b.getAttribute('data-hero-install') === heroInstallMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (heroInstallCode) heroInstallCode.textContent = cmd;
    if (heroInstallCopy) heroInstallCopy.setAttribute('data-copy', cmd);
    if (heroInstallLabel) heroInstallLabel.textContent = t(isStandalone ? 'pill.labelStandalone' : 'pill.labelDsh');
  }
  heroInstallBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      heroInstallMode = btn.getAttribute('data-hero-install') === 'dsh' ? 'dsh' : 'standalone';
      syncHeroInstall();
    });
  });

  /* ---------- install mode & host tabs ---------- */
  var installMode = 'standalone';
  var activeHost = 'codex';
  var installModeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-install-mode]'));
  var hostTabs = Array.prototype.slice.call(document.querySelectorAll('[data-host]'));
  var hostCmdEl = document.querySelector('[data-host-cmd]');
  var hostCopyEl = document.querySelector('[data-host-copy]');
  var hostHintEl = document.querySelector('[data-host-hint]');

  function syncInstallMode() {
    installModeBtns.forEach(function (b) {
      var on = b.getAttribute('data-install-mode') === installMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-install-pane]').forEach(function (el) {
      el.hidden = el.getAttribute('data-install-pane') !== installMode;
    });
    document.querySelectorAll('[data-card-pane]').forEach(function (el) {
      el.hidden = el.getAttribute('data-card-pane') !== installMode;
    });
  }
  installModeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      installMode = btn.getAttribute('data-install-mode') === 'dsh' ? 'dsh' : 'standalone';
      syncInstallMode();
    });
  });

  function syncHost(focus) {
    var info = HOSTS[activeHost] || HOSTS.codex;
    hostTabs.forEach(function (tab) {
      var on = tab.getAttribute('data-host') === activeHost;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    if (hostCmdEl) hostCmdEl.textContent = info.cmd;
    if (hostCopyEl) hostCopyEl.setAttribute('data-copy', info.cmd);
    if (hostHintEl) hostHintEl.textContent = lang === 'en' ? info.en : info.zh;
    if (heroInstallMode === 'standalone') syncHeroInstall();
  }
  hostTabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      activeHost = tab.getAttribute('data-host');
      syncHost(false);
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = hostTabs[(i + 1) % hostTabs.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = hostTabs[(i - 1 + hostTabs.length) % hostTabs.length];
      else if (e.key === 'Home') next = hostTabs[0];
      else if (e.key === 'End') next = hostTabs[hostTabs.length - 1];
      if (next) {
        e.preventDefault();
        activeHost = next.getAttribute('data-host');
        syncHost(true);
      }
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

  /* ---------- changelog ---------- */
  var cl = (function () {
    var api = { render: function () {}, load: function () {} };
    var box = document.querySelector('[data-cl]');
    if (!box) return api;
    function pick(sel) { return box.querySelector(sel); }
    var els = {
      toolbar: pick('[data-cl-toolbar]'),
      filters: pick('[data-cl-filters]'),
      search: pick('[data-cl-search]'),
      meta: pick('[data-cl-meta]'),
      list: pick('[data-cl-list]'),
      state: pick('[data-cl-state]'),
      stateText: pick('[data-cl-state-text]'),
      stateActions: pick('[data-cl-state-actions]'),
      foot: pick('[data-cl-foot]'),
      more: pick('[data-cl-more]')
    };
    var LIMIT = 5;
    var status = 'loading';
    var data = null;
    var series = [];
    var filter = 'all';
    var query = '';
    var showAll = false;
    var open = new Set();
    var filterBtns = [];

    /* --- tiny safe DOM helpers --- */
    function h(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function svg(path, size) {
      var ns = 'http://www.w3.org/2000/svg';
      var s = document.createElementNS(ns, 'svg');
      s.setAttribute('viewBox', '0 0 16 16');
      s.setAttribute('width', size || 14);
      s.setAttribute('height', size || 14);
      s.setAttribute('aria-hidden', 'true');
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('d', path);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'currentColor');
      p.setAttribute('stroke-width', '1.6');
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
      s.appendChild(p);
      return s;
    }
    function safeUrl(href) {
      try {
        var u = new URL(href);
        return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null;
      } catch (e) { return null; }
    }

    /* text with search-hit highlighting */
    function addText(parent, s) {
      if (!s) return;
      if (!query) { parent.appendChild(document.createTextNode(s)); return; }
      var lower = s.toLowerCase();
      var i = 0;
      var j;
      while ((j = lower.indexOf(query, i)) !== -1) {
        if (j > i) parent.appendChild(document.createTextNode(s.slice(i, j)));
        parent.appendChild(h('mark', 'cl-hit', s.slice(j, j + query.length)));
        i = j + query.length;
      }
      if (i < s.length) parent.appendChild(document.createTextNode(s.slice(i)));
    }
    function makeLink(url, cls) {
      var a = h('a', cls || 'cl-a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return a;
    }
    /* plain text + bare http(s) URLs */
    var BARE = /https?:\/\/[^\s<>()（）「」，。]+/g;
    function plain(parent, s) {
      var last = 0;
      var m;
      BARE.lastIndex = 0;
      while ((m = BARE.exec(s))) {
        var raw = m[0].replace(/[.,;:!?'"]+$/, '');
        var url = safeUrl(raw);
        if (!url) continue;
        addText(parent, s.slice(last, m.index));
        var a = makeLink(url);
        addText(a, raw);
        parent.appendChild(a);
        last = m.index + raw.length;
        BARE.lastIndex = last;
      }
      addText(parent, s.slice(last));
    }
    var RE_IMG = /^!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)/;
    var RE_LINK = /^\[((?:[^\][]|\[[^\]]*\])*)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)/;
    var RE_EM = /^\*(?![\s*])([^*]+?)\*(?!\*)/;
    function inline(parent, s) {
      var i = 0;
      var buf = '';
      function flush() { if (buf) { plain(parent, buf); buf = ''; } }
      while (i < s.length) {
        var c = s.charAt(i);
        var rest;
        var m;
        if (c === '\\' && /[\\`*_[\]()#!>-]/.test(s.charAt(i + 1))) { buf += s.charAt(i + 1); i += 2; continue; }
        if (c === '`') {
          var n = 1;
          while (s.charAt(i + n) === '`') n++;
          var ticks = s.substr(i, n);
          var end = s.indexOf(ticks, i + n);
          if (end !== -1) {
            flush();
            var code = h('code');
            addText(code, s.slice(i + n, end).replace(/^ ([\s\S]*) $/, '$1'));
            parent.appendChild(code);
            i = end + n;
            continue;
          }
        } else if (c === '*' && s.charAt(i + 1) === '*') {
          var close = s.indexOf('**', i + 2);
          if (close > i + 2) {
            flush();
            var strong = h('strong');
            inline(strong, s.slice(i + 2, close));
            parent.appendChild(strong);
            i = close + 2;
            continue;
          }
        } else if (c === '*') {
          rest = s.slice(i);
          m = RE_EM.exec(rest);
          if (m) { flush(); var em = h('em'); inline(em, m[1]); parent.appendChild(em); i += m[0].length; continue; }
        } else if (c === '!' && s.charAt(i + 1) === '[') {
          m = RE_IMG.exec(s.slice(i));
          if (m) {
            flush();
            var iu = safeUrl(m[2]);
            var label = m[1] || t('cl.image');
            if (iu) { var ia = makeLink(iu, 'cl-a cl-img'); addText(ia, label); parent.appendChild(ia); }
            else addText(parent, label);
            i += m[0].length;
            continue;
          }
        } else if (c === '[') {
          m = RE_LINK.exec(s.slice(i));
          if (m) {
            flush();
            var lu = safeUrl(m[2]);
            if (lu) { var la = makeLink(lu); inline(la, m[1]); parent.appendChild(la); }
            else inline(parent, m[1]);
            i += m[0].length;
            continue;
          }
        }
        buf += c;
        i++;
      }
      flush();
    }

    /* block-level markdown → DOM (no innerHTML anywhere) */
    var RE_FENCE = /^\s*(`{3,}|~{3,})/;
    var RE_HR = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;
    var RE_HEAD = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
    var RE_LI = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
    function renderMd(src, target) {
      var lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
      var para = [];
      var stack = [];
      var blank = false;
      function closePara() {
        if (!para.length) return;
        var p = h('p');
        inline(p, para.join(' '));
        target.appendChild(p);
        para = [];
      }
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var m = RE_FENCE.exec(line);
        if (m) {
          closePara(); stack = [];
          var mark = m[1];
          var body = [];
          i++;
          while (i < lines.length && lines[i].trim().indexOf(mark) !== 0) { body.push(lines[i]); i++; }
          var pre = h('pre', 'cl-pre');
          pre.appendChild(h('code', null, body.join('\n')));
          target.appendChild(pre);
          blank = false;
          continue;
        }
        if (!line.trim()) { closePara(); blank = true; continue; }
        if (RE_HR.test(line)) { closePara(); stack = []; target.appendChild(h('hr', 'cl-hr')); blank = false; continue; }
        m = RE_HEAD.exec(line);
        if (m) {
          closePara(); stack = [];
          var hd = h('h4', 'cl-h');
          inline(hd, m[2]);
          target.appendChild(hd);
          blank = false;
          continue;
        }
        m = RE_LI.exec(line);
        if (m) {
          closePara();
          var indent = m[1].replace(/\t/g, '    ').length;
          var ordered = /\d/.test(m[2]);
          while (stack.length && stack[stack.length - 1].indent > indent) stack.pop();
          var top = stack[stack.length - 1];
          if (!top || indent > top.indent) {
            var list = h(ordered ? 'ol' : 'ul', 'cl-ul');
            (top && top.li ? top.li : target).appendChild(list);
            top = { indent: indent, list: list, li: null };
            stack.push(top);
          }
          var li = h('li');
          inline(li, m[3]);
          top.list.appendChild(li);
          top.li = li;
          blank = false;
          continue;
        }
        // continuation of a list item
        if (stack.length && !blank && /^\s{2,}\S/.test(line)) {
          var cur = stack[stack.length - 1].li;
          cur.appendChild(document.createTextNode(' '));
          inline(cur, line.trim());
          continue;
        }
        stack = [];
        blank = false;
        para.push(line.trim().replace(/^>\s?/, ''));
      }
      closePara();
    }

    /* --- bilingual helpers: show the half that matches the UI language --- */
    function isZh(s) {
      var c = (s.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
      var l = (s.match(/[A-Za-z]/g) || []).length;
      return c > 0 && c >= l * 0.25;
    }
    function splitBody(body) {
      var lines = String(body || '').split('\n');
      var parts = [[]];
      var inFence = false;
      lines.forEach(function (ln) {
        if (RE_FENCE.test(ln)) inFence = !inFence;
        if (!inFence && /^\s*---\s*$/.test(ln)) parts.push([]);
        else parts[parts.length - 1].push(ln);
      });
      if (parts.length === 1) return splitList(lines);
      if (parts.length !== 2) return null;
      var a = parts[0].join('\n').trim();
      var b = parts[1].join('\n').trim();
      if (!a || !b || isZh(a) === isZh(b)) return null;
      return isZh(a) ? { zh: a, en: b } : { zh: b, en: a };
    }
    /* one top-level list with all zh items first, then all en items (no --- between) */
    function splitList(lines) {
      var blocks = [];
      lines.forEach(function (ln) {
        if (/^[-*+]\s/.test(ln) || !blocks.length) blocks.push([ln]);
        else blocks[blocks.length - 1].push(ln);
      });
      if (blocks.length < 2 || !/^[-*+]\s/.test(blocks[0][0])) return null;
      var flags = blocks.map(function (b) { return isZh(b.join('\n')); });
      var cut = flags.indexOf(!flags[0]);
      if (cut < 1 || flags.slice(cut).some(function (f) { return f === flags[0]; })) return null;
      var a = blocks.slice(0, cut).map(function (b) { return b.join('\n'); }).join('\n').trim();
      var b = blocks.slice(cut).map(function (x) { return x.join('\n'); }).join('\n').trim();
      return flags[0] ? { zh: a, en: b } : { zh: b, en: a };
    }
    function splitTitle(title) {
      var parts = String(title || '').split(' / ');
      for (var k = 1; k < parts.length; k++) {
        var a = parts.slice(0, k).join(' / ').trim();
        var b = parts.slice(k).join(' / ').trim();
        if (a && b && isZh(a) !== isZh(b)) return isZh(a) ? { zh: a, en: b } : { zh: b, en: a };
      }
      return null;
    }
    function stripMd(s) {
      return s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`#>]/g, '').replace(/^\s*[-+]\s+/, '').trim();
    }
    function view(rel) {
      var split = splitBody(rel.body);
      var body = split ? split[lang] : rel.body;
      if (split && query && body.toLowerCase().indexOf(query) === -1) body = rel.body;
      var ts = splitTitle(rel.title);
      var title = ts ? ts[lang] : rel.title;
      if (!title) {
        var paras = String(rel.body || '').split(/\n\s*\n/).map(stripMd).filter(Boolean);
        var want = lang === 'zh';
        title = paras.filter(function (p) { return isZh(p) === want; })[0] || paras[0] || rel.tag;
        title = title.split('\n')[0];
      }
      return { title: title, body: body };
    }

    /* --- state --- */
    function hay(rel) {
      if (!rel._hay) rel._hay = (rel.tag + '\n' + rel.title + '\n' + rel.body).toLowerCase();
      return rel._hay;
    }
    function matches() {
      return data.releases.filter(function (r) {
        return (filter === 'all' || r.series === filter) && (!query || hay(r).indexOf(query) !== -1);
      });
    }
    function resetOpen() {
      open = new Set();
      var first = matches()[0];
      if (first) open.add(first.tag);
    }

    function setOpen(li, rel, on) {
      var btn = li.querySelector('.cl-toggle');
      var panel = li.querySelector('.cl-body');
      li.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on && !panel.firstChild) {
        var md = h('div', 'cl-md');
        renderMd(view(rel).body, md);
        panel.appendChild(md);
      }
      panel.hidden = !on;
    }

    function itemEl(rel, idx) {
      var v = view(rel);
      var id = 'cl-' + rel.tag.replace(/[^\w-]/g, '-');
      var li = h('li', 'cl-item' + (rel.major ? ' is-major' : ''));
      var row = h('div', 'cl-row');
      var btn = h('button', 'cl-toggle');
      btn.type = 'button';
      btn.id = id + '-btn';
      btn.setAttribute('aria-controls', id + '-body');
      btn.appendChild(h('span', 'cl-dot')).setAttribute('aria-hidden', 'true');
      var tag = h('span', 'cl-tag');
      addText(tag, rel.tag);
      btn.appendChild(tag);
      var time = h('time', 'cl-date', rel.date || '');
      if (rel.date) time.setAttribute('datetime', rel.date);
      btn.appendChild(time);
      var title = h('span', 'cl-title');
      addText(title, v.title);
      btn.appendChild(title);
      if (rel.prerelease) btn.appendChild(h('span', 'cl-badge cl-badge-beta', t('cl.beta')));
      else if (rel === data.latestStable) btn.appendChild(h('span', 'cl-badge', t('cl.latest')));
      var chev = svg('m4.5 6.2 3.5 3.6 3.5-3.6');
      chev.setAttribute('class', 'cl-chev');
      btn.appendChild(chev);
      btn.addEventListener('click', function () {
        var on = !open.has(rel.tag);
        if (on) open.add(rel.tag); else open.delete(rel.tag);
        setOpen(li, rel, on);
      });
      row.appendChild(btn);
      var url = safeUrl(rel.url);
      if (url) {
        var ext = makeLink(url, 'cl-ext');
        var label = fmt('cl.view', { tag: rel.tag });
        ext.setAttribute('aria-label', label);
        ext.title = label;
        ext.appendChild(svg('M6 3.5h6.5V10M12.2 3.8 4 12'));
        row.appendChild(ext);
      }
      li.appendChild(row);
      var panel = h('div', 'cl-body');
      panel.id = id + '-body';
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', btn.id);
      li.appendChild(panel);
      li.style.setProperty('--i', String(idx));
      setOpen(li, rel, open.has(rel.tag));
      return li;
    }

    function render() {
      if (status !== 'ready') {
        els.state.hidden = false;
        els.state.classList.toggle('is-error', status === 'error');
        els.stateText.textContent = t(status === 'error' ? 'cl.error' : 'cl.loading');
        els.stateActions.hidden = status !== 'error';
        return;
      }
      els.state.hidden = true;
      els.toolbar.hidden = false;
      els.meta.hidden = false;
      els.list.hidden = false;
      els.foot.hidden = false;

      filterBtns.forEach(function (b) {
        var key = b.getAttribute('data-series');
        var on = key === filter;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.firstChild.textContent = key === 'all' ? t('cl.all') : key + '.x';
      });

      var list = matches();
      var shown = showAll ? list : list.slice(0, LIMIT);
      var frag = document.createDocumentFragment();
      shown.forEach(function (rel, i) { frag.appendChild(itemEl(rel, i)); });
      if (!list.length) {
        var empty = h('li', 'cl-empty');
        empty.appendChild(h('p', null, query ? fmt('cl.empty', { q: els.search.value.trim() }) : t('cl.emptySeries')));
        if (query) {
          var clear = h('button', 'cl-link cl-clear', t('cl.clear'));
          clear.type = 'button';
          clear.addEventListener('click', function () {
            els.search.value = '';
            query = '';
            resetOpen();
            render();
            els.search.focus();
          });
          empty.appendChild(clear);
        }
        frag.appendChild(empty);
      }
      els.list.textContent = '';
      els.list.appendChild(frag);

      els.meta.textContent = query
        ? fmt('cl.metaMatch', { count: list.length, shown: shown.length })
        : fmt('cl.meta', { count: list.length, shown: shown.length, date: data.updatedAt || (data.releases[0] && data.releases[0].date) || '' });

      var hasMore = list.length > LIMIT;
      els.more.hidden = !hasMore;
      els.more.textContent = showAll ? t('cl.less') : fmt('cl.more', { n: list.length });
      els.more.setAttribute('aria-expanded', showAll ? 'true' : 'false');
    }
    api.render = render;

    function buildFilters() {
      els.filters.textContent = '';
      filterBtns = ['all'].concat(series).map(function (key) {
        var n = key === 'all' ? data.releases.length : data.releases.filter(function (r) { return r.series === key; }).length;
        var b = h('button', 'seg-btn cl-filter');
        b.type = 'button';
        b.setAttribute('data-series', key);
        b.appendChild(h('span', null, ''));
        b.appendChild(h('span', 'cl-count', String(n)));
        b.addEventListener('click', function () {
          if (filter === key) return;
          filter = key;
          showAll = false;
          resetOpen();
          render();
        });
        els.filters.appendChild(b);
        return b;
      });
    }

    function ready(json) {
      var rels = json && Array.isArray(json.releases) ? json.releases.filter(function (r) {
        return r && typeof r.tag === 'string';
      }).map(function (r) {
        return {
          tag: r.tag,
          date: typeof r.date === 'string' ? r.date : '',
          title: typeof r.title === 'string' ? r.title : '',
          series: typeof r.series === 'string' ? r.series : (r.tag.match(/^v\d+/) || [''])[0],
          major: !!r.major,
          prerelease: !!r.prerelease,
          url: typeof r.url === 'string' ? r.url : '',
          body: typeof r.body === 'string' ? r.body : ''
        };
      }) : [];
      if (!rels.length) { status = 'error'; render(); return; }
      var latestStable = rels.find(function (r) { return !r.prerelease; }) || rels[0];
      data = { releases: rels, latestStable: latestStable, updatedAt: typeof json.updatedAt === 'string' ? json.updatedAt : '' };
      rels.forEach(function (r) { if (r.series && series.indexOf(r.series) === -1) series.push(r.series); });
      buildFilters();
      resetOpen();
      status = 'ready';
      render();
    }

    els.search.addEventListener('input', function () {
      var q = els.search.value.trim().toLowerCase();
      if (q === query) return;
      query = q;
      resetOpen();
      render();
    });
    els.search.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.search.value) {
        e.preventDefault();
        els.search.value = '';
        query = '';
        resetOpen();
        render();
      }
    });
    els.more.addEventListener('click', function () {
      showAll = !showAll;
      render();
      if (!showAll) {
        var top = els.list.getBoundingClientRect().top;
        if (top < 0) box.scrollIntoView({ block: 'start' });
      }
    });

    api.load = function () {
      render();
      if (location.protocol === 'file:' || !window.fetch) { status = 'error'; render(); return; }
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
      fetch('changelog.json', { cache: 'no-cache', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) { ready(json); })
        .catch(function () { status = 'error'; render(); })
        .then(function () { if (timer) clearTimeout(timer); });
    };
    return api;
  })();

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
  syncInstallMode();
  syncHost(false);
  syncHeroInstall();
  loadStars();
  cl.load();
})();
