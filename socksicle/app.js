(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* OS Detection -------------------------------------------- */
  const detectedOS = /Windows/i.test(navigator.userAgent)
    ? 'windows'
    : /Linux/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent)
      ? 'linux'
      : null;

  /* Default Release Constants & Fallbacks ------------------- */
  const FALLBACK_TAG = 'v0.1.3';
  const FALLBACK_VERSION = '0.1.3';

  /* Translations Dictionary --------------------------------- */
  const I18N = {
    en: {
      'proto.all': 'All',
      'site.title': 'Socksicle: proxy client for Windows and Linux',
      'site.desc': 'A desktop proxy client for Windows and Linux. Ten protocols, sing-box and Xray, TwinSock encrypted node exchange and a Material 3 interface.',

      'nav.skip': 'Skip to content',
      'nav.protocols': 'Protocols',
      'nav.install': 'Install',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',

      'hero.lede': 'An open source proxy client for Windows and Linux.',
      'hero.builds': 'All downloads',
      'screen.home': 'Servers',
      'screen.home_desc': 'Keep subscriptions and local servers together.',
      'screen.settings': 'Settings',
      'screen.settings_desc': 'Set routing rules and keyboard shortcuts.',
      'screen.about': 'Updates',
      'screen.about_desc': 'Choose a release channel and check for updates.',
      'hero.dl_windows': 'Download for Windows',
      'hero.dl_linux': 'Download for Linux',
      'hero.dl_default': 'Download',

      'proto.head': 'Protocols',
      'proto.subhead': 'Socksicle selects the engine automatically. VLESS XHTTP uses Xray.',
      'proto.th_protocol': 'Protocol',
      'proto.th_engine': 'Engine',
      'proto.th_notes': 'Notes',
      'proto.n_ss': 'SIP003 plugin support',
      'proto.n_vless': 'XHTTP transport requires Xray',
      'proto.n_vmess': 'TCP, WebSocket and gRPC',
      'proto.n_hy2': 'Obfs needs both the type and the password',
      'proto.n_trojan': 'Standard TLS transport',
      'proto.n_tuic': 'TUIC v5',
      'proto.accepted': 'Accepted links',


      'install.head': 'How to install',
      'install.subhead': 'Fast and simple setup across Linux and Windows.',
      'install.tab_linux': 'Linux (Recommended)',
      'install.tab_source': 'From Source',
      'install.linux_curl_title': 'One-line automated installer',
      'install.linux_curl_desc': 'Run the installer to choose between the AppImage and a build from source.',
      'install.linux_source_title': 'Install from source',
      'install.linux_source_desc': 'Skip the menu and install the latest stable release from source. Requires Git and Python 3.10+ with venv.',
      'install.copy': 'Copy',
      'install.copied': 'Copied!',
      'install.alt_or': 'or download standalone AppImage:',
      'install.download_appimage': 'Download AppImage',
      'install.windows_title': 'Windows Installer & Portable',
      'install.windows_desc': 'Windows 10/11 x64. Both downloads include sing-box, Xray and the Wintun driver.',
      'install.win_setup': 'Download Setup (.exe)',
      'install.win_portable': 'Portable (.zip)',
      'install.win_note': 'Administrator privileges are required only for enabling TUN mode.',
      'install.source_title': 'Build and run from source',
      'install.source_desc': 'Requires Python 3.10+ and external sing-box or Xray binaries:',

      'dl.head': 'Download',
      'dl.archive': 'Archive',
      'dl.run': 'Make executable and run',
      'proto.n_ssh': 'SSH tunnel',
      'dl.subhead_prefix': 'Version',
      'dl.subhead_suffix': '· Standard builds include sing-box and Xray.',
      'dl.win_title': 'Windows',
      'dl.win_desc': 'Windows 10 / 11 · x64',
      'dl.win_inst': 'Installer',
      'dl.win_port': 'Portable',
      'dl.linux_title': 'Linux',
      'dl.linux_desc': 'x86_64',
      'dl.linux_appimage': 'AppImage',
      'dl.all_releases': 'All builds and releases',
      'dl.source_guide': 'Build from source',
      'dl.fine': 'TUN requires administrator rights on Windows and pkexec on Linux.',

      'faq.head': 'FAQ',
      'faq.subhead': 'Everything you need to know about Socksicle.',
      'faq.q1': 'Is it free?',
      'faq.a1': 'Yes. Socksicle is MIT licensed and the source is on GitHub. There is no paid tier and no account. sing-box and Xray are separate projects with their own licences.',
      'faq.q2': 'Does it work with my subscription?',
      'faq.a2': 'If your provider gives you an HTTPS URL that returns plain text, Base64 or SIP008 JSON, yes. Import it once and Socksicle refreshes nodes on a schedule with SSRF protection.',
      'faq.q3': 'Do I have to install sing-box or Xray?',
      'faq.a3': 'Standard builds include both engines. Without-Xray includes only sing-box. Coreless requires you to supply the engines in bin/ or on your PATH. VLESS XHTTP requires Xray.',
      'faq.q4': 'What does TUN mode require?',
      'faq.a4': 'Administrator privileges on Windows and pkexec on Linux, because the app has to create a virtual network adapter. SOCKS5 mode needs neither.',
      'faq.q5': 'Where is my data stored?',
      'faq.a5': 'Locally. %APPDATA%\\socksicle\\ on Windows and ~/.config/socksicle/ on Linux. Nothing is uploaded. The privacy policy ships with the app and lives in the repository.',
      'faq.q6': 'Is there a macOS build?',
      'faq.a6': 'Not yet. macOS is explicitly unsupported in this repository, and there is no build for it.',


      'footer.desc': 'A desktop proxy client for Windows and Linux.',
      'footer.product': 'Product',
      'footer.resources': 'Resources',
      'footer.community': 'Community',
      'footer.source': 'Source',
      'footer.releases': 'Releases',
      'footer.issues': 'Issues',
      'footer.licence': 'Licence',
      'footer.channel': 'Telegram channel',
      'footer.dm': 'Telegram DM',
      'footer.copy': 'sing-box and Xray are separate projects under their own licences.'
    },

    ru: {
      'proto.all': 'Все',
      'site.title': 'Socksicle прокси-клиент для Windows и Linux',
      'site.desc': 'Десктопный прокси-клиент для Windows и Linux. Десять протоколов, ядра sing-box и Xray, зашифрованный обмен серверами TwinSock и интерфейс Material 3.',

      'nav.skip': 'Перейти к контенту',
      'nav.protocols': 'Протоколы',
      'nav.install': 'Установка',
      'nav.download': 'Скачать',
      'nav.faq': 'Вопросы',

      'hero.lede': 'Прокси-клиент с открытым кодом для Windows и Linux.',
      'hero.builds': 'Все сборки',
      'screen.home': 'Серверы',
      'screen.home_desc': 'Подписки и локальные серверы в одном списке.',
      'screen.settings': 'Настройки',
      'screen.settings_desc': 'Правила маршрутизации и горячие клавиши.',
      'screen.about': 'Обновления',
      'screen.about_desc': 'Выбор канала и проверка новых версий.',
      'hero.dl_windows': 'Скачать для Windows',
      'hero.dl_linux': 'Скачать для Linux',
      'hero.dl_default': 'Скачать',

      'proto.head': 'Протоколы',
      'proto.subhead': 'Socksicle выбирает движок автоматически. Для VLESS XHTTP используется Xray.',
      'proto.th_protocol': 'Протокол',
      'proto.th_engine': 'Движок',
      'proto.th_notes': 'Примечания',
      'proto.n_ss': 'Поддержка плагинов SIP003',
      'proto.n_vless': 'Транспорт XHTTP требует ядра Xray',
      'proto.n_vmess': 'TCP, WebSocket и gRPC',
      'proto.n_hy2': 'Для обфускации нужен тип и пароль',
      'proto.n_trojan': 'Стандартный транспорт TLS',
      'proto.n_tuic': 'TUIC версии 5',
      'proto.accepted': 'Форматы ссылок',


      'install.head': 'Как установить',
      'install.subhead': 'Самый быстрый и надежный запуск на Linux и Windows.',
      'install.tab_linux': 'Linux (Рекомендуется)',
      'install.tab_source': 'Из исходников',
      'install.linux_curl_title': 'Быстрая установка одной командой',
      'install.linux_curl_desc': 'Запустите скрипт и выберите AppImage или установку из исходников.',
      'install.linux_source_title': 'Установка из исходников',
      'install.linux_source_desc': 'Скрипт сразу установит последнюю стабильную версию из исходников без выбора в меню. Нужны Git и Python 3.10+ с модулем venv.',
      'install.copy': 'Скопировать',
      'install.copied': 'Скопировано!',
      'install.alt_or': 'или скачайте автономный AppImage:',
      'install.download_appimage': 'Скачать AppImage',
      'install.windows_title': 'Установщик и Portable для Windows',
      'install.windows_desc': 'Windows 10/11 x64. В обе сборки входят sing-box, Xray и драйвер Wintun.',
      'install.win_setup': 'Скачать Setup (.exe)',
      'install.win_portable': 'Портативная версия (.zip)',
      'install.win_note': 'Права администратора требуются исключительно для работы режима TUN.',
      'install.source_title': 'Сборка и запуск из исходного кода',
      'install.source_desc': 'Требуется Python 3.10+ и бинарники sing-box или Xray:',

      'dl.head': 'Загрузки',
      'dl.archive': 'Архив',
      'dl.run': 'Разрешите запуск файла и откройте его',
      'proto.n_ssh': 'SSH-туннель',
      'dl.subhead_prefix': 'Версия',
      'dl.subhead_suffix': '· Стандартные сборки включают sing-box и Xray.',
      'dl.win_title': 'Windows',
      'dl.win_desc': 'Windows 10 / 11 · x64',
      'dl.win_inst': 'Установщик',
      'dl.win_port': 'Портативная',
      'dl.linux_title': 'Linux',
      'dl.linux_desc': 'x86_64',
      'dl.linux_appimage': 'AppImage',
      'dl.all_releases': 'Все сборки и релизы',
      'dl.source_guide': 'Сборка из исходников',
      'dl.fine': 'Для TUN нужны права администратора в Windows и pkexec в Linux.',

      'faq.head': 'Вопросы и ответы',
      'faq.subhead': 'Ответы на ключевые вопросы о работе Socksicle.',
      'faq.q1': 'Это бесплатно?',
      'faq.a1': 'Да. Socksicle распространяется под свободной лицензией MIT, а весь исходный код открыт на GitHub. Никаких платных тарифов, подписок и сбора данных. sing-box и Xray — отдельные проекты со своими лицензиями.',
      'faq.q2': 'Работает ли приложение с моими подписками?',
      'faq.a2': 'Да, если ваш провайдер предоставляет HTTPS-ссылку с открытым текстом, Base64 или SIP008 JSON. Добавьте ссылку один раз — Socksicle автоматически устранит дубликаты и будет обновлять ноды по расписанию с защитой от SSRF.',
      'faq.q3': 'Нужно ли отдельно ставить sing-box или Xray?',
      'faq.a3': 'В стандартной сборке есть оба движка. В Without-Xray есть только sing-box. Для Coreless добавьте движки в bin/ или PATH. Для VLESS XHTTP нужен Xray.',
      'faq.q4': 'Что требуется для режима TUN?',
      'faq.a4': 'Права администратора на Windows (библиотека wintun.dll поставляется вместе с приложением) и pkexec / Polkit на Linux, так как создание виртуального сетевого адаптера требует системных привилегий. Режим локального SOCKS5 не требует повышенных прав.',
      'faq.q5': 'Где сохраняются мои данные?',
      'faq.a5': 'Исключительно на вашем компьютере: в %APPDATA%\\socksicle\\ на Windows и ~/.config/socksicle/ на Linux. Никакие профили или пароли не отправляются на удаленные серверы.',
      'faq.q6': 'Есть ли сборка для macOS?',
      'faq.a6': 'Пока нет. На текущий момент Socksicle разрабатывается исключительно для Linux и Windows.',


      'footer.desc': 'Десктопный клиент прокси для Windows и Linux.',
      'footer.product': 'Продукт',
      'footer.resources': 'Ресурсы',
      'footer.community': 'Сообщество',
      'footer.source': 'Исходный код',
      'footer.releases': 'Релизы',
      'footer.issues': 'Ошибки и тикеты',
      'footer.licence': 'Лицензия',
      'footer.channel': 'Telegram-канал',
      'footer.dm': 'ЛС в Telegram',
      'footer.copy': 'sing-box и Xray являются сторонними проектами со своими лицензиями.'
    }
  };

  /* Current State ------------------------------------------- */
  let currentLang = root.lang || 'en';
  if (currentLang !== 'ru') currentLang = 'en';

  /* Language Switcher & Layout Stabilization ---------------- */
  const langSwitch = document.querySelector('.lang-switch');
  const langBtns = document.querySelectorAll('[data-lang-btn]');

  const updateDetectedOSLabel = () => {
    const heroCta = document.querySelector('[data-detect-os]');
    if (!heroCta) return;

    const dict = I18N[currentLang] || I18N.en;
    const labelEl = heroCta.querySelector('[data-os-label]');

    if (detectedOS === 'windows') {
      heroCta.href = document.querySelector('[data-link-win-setup]').href;
      if (labelEl) labelEl.textContent = dict['hero.dl_windows'];
    } else if (detectedOS === 'linux') {
      heroCta.href = document.querySelector('[data-link-linux-appimage]').href;
      if (labelEl) labelEl.textContent = dict['hero.dl_linux'];
    } else {
      heroCta.href = '#download';
      if (labelEl) labelEl.textContent = dict['hero.dl_default'];
    }
  };

  const updateTexts = (lang) => {
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (dict['site.title']) document.title = dict['site.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['site.desc']) metaDesc.setAttribute('content', dict['site.desc']);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && dict['site.title']) ogTitle.setAttribute('content', dict['site.title']);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && dict['site.desc']) ogDesc.setAttribute('content', dict['site.desc']);

    updateDetectedOSLabel();
  };

  const applyLanguage = (lang, animate) => {
    currentLang = lang;
    root.lang = lang;
    try { localStorage.setItem('socksicle-lang', lang); } catch (e) {}

    if (langSwitch) langSwitch.setAttribute('data-lang', lang);

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', String(active));
    });

    if (animate && !reduceMotion) {
      document.body.classList.add('is-switching-lang');
      setTimeout(() => {
        updateTexts(lang);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.body.classList.remove('is-switching-lang');
          });
        });
      }, 120);
    } else {
      updateTexts(lang);
    }
  };

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang-btn');
      if (targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  /* App bar Sticky Header ----------------------------------- */
  const appbar = document.getElementById('appbar');
  const onScroll = () => {
    if (appbar) appbar.classList.toggle('is-stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile Navigation --------------------------------------- */
  const nav = document.getElementById('nav');
  const menuBtn = document.querySelector('.menu-btn');

  const setMenu = (open) => {
    if (!nav || !menuBtn) return;
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = `<svg class="i i--22" aria-hidden="true"><use href="#i-${open ? 'close' : 'menu'}"/></svg>`;
  };

  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880) setMenu(false);
    });
  }

  /* Dynamic GitHub Releases API ----------------------------- */
  const formatBytes = (bytes) => {
    if (!bytes || isNaN(bytes)) return '';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MiB`;
  };

  const applyReleaseData = (tag, version, assets) => {
    if (!tag || !version) return;

    document.querySelectorAll('[data-release-version]').forEach((el) => {
      el.textContent = version;
    });

    const files = {
      'win-setup': `Socksicle-Setup-${version}-x64.exe`,
      'win-portable': `Socksicle-${version}-Windows-Portable-x64.zip`,
      'linux-appimage': `Socksicle-${version}-x86_64.AppImage`,
      'linux-archive': `Socksicle-${version}-Linux-x86_64.tar.xz`
    };
    const releases = 'https://github.com/Socksicle/desktop/releases';
    for (const [key, name] of Object.entries(files)) {
      const asset = assets?.find(item => item.name === name);
      const url = assets && !asset ? `${releases}/tag/${tag}` : `${releases}/download/${tag}/${name}`;
      document.querySelectorAll(`[data-link-${key}]`).forEach(link => link.href = url);
      document.querySelectorAll(`[data-${key}-size]`).forEach(el => el.textContent = formatBytes(asset?.size));
    }

    updateDetectedOSLabel();
  };

  // Hydrate immediately with cached release or defaults
  try {
    const cached = JSON.parse(localStorage.getItem('socksicle_stable_rel') || 'null');
    if (cached?.tag && cached?.version) {
      applyReleaseData(cached.tag, cached.version, cached.assets);
    } else {
      applyReleaseData(FALLBACK_TAG, FALLBACK_VERSION, null);
    }
  } catch (e) {
    applyReleaseData(FALLBACK_TAG, FALLBACK_VERSION, null);
  }

  const fetchGitHubVersion = async () => {
    try {
      const releaseRes = await fetch('https://api.github.com/repos/Socksicle/desktop/releases/latest');
      if (releaseRes.ok) {
        const rel = await releaseRes.json();
        if (rel.tag_name && rel.assets?.length) {
          const tag = rel.tag_name || '';
          const ver = tag.replace(/^v/, '');
          applyReleaseData(tag, ver, rel.assets);
          try {
            localStorage.setItem('socksicle_stable_rel', JSON.stringify({ tag, version: ver, assets: rel.assets }));
          } catch (e) {}
          return;
        }
      }

    } catch (e) {
      // Offline or rate-limited: fallback data already safely applied
    }
  };

  fetchGitHubVersion();

  /* Install Tabs with WAI-ARIA & Keyboard Navigation -------- */
  const tabBtns = Array.from(document.querySelectorAll('[data-tab-btn]'));
  const tabPanels = Array.from(document.querySelectorAll('[data-panel-name]'));

  const selectTab = (btn) => {
    const targetName = btn.getAttribute('data-tab-btn');
    tabBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach((p) => {
      const active = p.getAttribute('data-panel-name') === targetName;
      p.classList.toggle('is-active', active);
      p.hidden = !active;
    });
  };

  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => selectTab(btn));
    btn.addEventListener('keydown', (e) => {
      let targetIndex = index;
      if (e.key === 'ArrowRight') {
        targetIndex = (index + 1) % tabBtns.length;
      } else if (e.key === 'ArrowLeft') {
        targetIndex = (index - 1 + tabBtns.length) % tabBtns.length;
      } else if (e.key === 'Home') {
        targetIndex = 0;
      } else if (e.key === 'End') {
        targetIndex = tabBtns.length - 1;
      } else {
        return;
      }
      e.preventDefault();
      tabBtns[targetIndex].focus();
      selectTab(tabBtns[targetIndex]);
    });
  });

  /* Copy Command Buttons with Accessible Feedback ----------- */
  const fallbackCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  };

  document.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy-cmd');
      if (!text) return;

      const label = btn.querySelector('.copy-label');
      const dict = I18N[currentLang] || I18N.en;

      const onCopiedSuccess = () => {
        btn.classList.add('is-copied');
        if (label) label.textContent = dict['install.copied'];
        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (label) label.textContent = dict['install.copy'];
        }, 2200);
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(onCopiedSuccess).catch(() => {
          fallbackCopy(text);
          onCopiedSuccess();
        });
      } else {
        fallbackCopy(text);
        onCopiedSuccess();
      }
    });
  });

  /* Smooth FAQ Accordion via Web Animations API ------------- */
  class SmoothAccordion {
    constructor(el) {
      this.el = el;
      this.summary = el.querySelector('summary');
      this.content = el.querySelector('.faq__content');
      this.animation = null;
      this.isClosing = false;
      this.isExpanding = false;

      if (!this.summary || !this.content) return;
      this.summary.addEventListener('click', (e) => this.onClick(e));
    }

    onClick(e) {
      e.preventDefault();
      if (reduceMotion) {
        this.el.open = !this.el.open;
        return;
      }

      if (this.isClosing || !this.el.open) {
        this.open();
      } else if (this.isExpanding || this.el.open) {
        this.shrink();
      }
    }

    shrink() {
      this.isClosing = true;
      const startHeight = `${this.el.offsetHeight}px`;
      const endHeight = `${this.summary.offsetHeight}px`;

      if (this.animation) this.animation.cancel();

      this.animation = this.el.animate({
        height: [startHeight, endHeight]
      }, {
        duration: 260,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
      });

      this.animation.onfinish = () => this.onAnimationFinish(false);
      this.animation.oncancel = () => { this.isClosing = false; };
    }

    open() {
      this.el.style.height = `${this.el.offsetHeight}px`;
      this.el.open = true;
      window.requestAnimationFrame(() => this.expand());
    }

    expand() {
      this.isExpanding = true;
      const startHeight = `${this.el.offsetHeight}px`;
      const endHeight = `${this.summary.offsetHeight + this.content.offsetHeight}px`;

      if (this.animation) this.animation.cancel();

      this.animation = this.el.animate({
        height: [startHeight, endHeight]
      }, {
        duration: 300,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
      });

      this.animation.onfinish = () => this.onAnimationFinish(true);
      this.animation.oncancel = () => { this.isExpanding = false; };
    }

    onAnimationFinish(open) {
      this.el.open = open;
      this.animation = null;
      this.isClosing = false;
      this.isExpanding = false;
      this.el.style.height = '';
    }
  }

  document.querySelectorAll('.faq details').forEach((details) => new SmoothAccordion(details));

  /* Footer Dynamic Year ------------------------------------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function filters(selector, apply) {
    const buttons = document.querySelectorAll(selector);
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      apply(button.dataset);
    }));
  }
  filters('[data-core]', ({core}) => {
    document.querySelectorAll('.proto tbody tr').forEach(row => {
      row.hidden = core !== 'all' && !row.cells[1].textContent.includes(core);
    });
  });
  const viewer = document.querySelector('.viewer');
  const preview = viewer.querySelector('img');
  const shots = [...document.querySelectorAll('.shot')];
  const picker = [...document.querySelectorAll('[data-screen]')];
  let selected = 0;
  function selectScreen(index) {
    selected = index;
    shots.forEach((shot,i) => {
      shot.hidden = i !== index;
      picker[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  picker.forEach((button,index) => button.addEventListener('click', () => selectScreen(index)));
  function showShot(index) {
    selectScreen((index + shots.length) % shots.length);
    const source = shots[selected].querySelector('img');
    preview.src = source.src;
    preview.alt = source.alt;
    viewer.querySelector('span').textContent = (selected + 1) + ' / ' + shots.length;
  }
  shots.forEach((button,index) => button.addEventListener('click', () => {
    showShot(index);
    viewer.showModal();
  }));
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showShot(selected + Number(button.dataset.step)));
  });
  viewer.addEventListener('close', () => shots[selected].focus({preventScroll:true}));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showShot(selected - 1);
    if (event.key === 'ArrowRight') showShot(selected + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  // Apply initial language
  applyLanguage(currentLang, false);
})();
