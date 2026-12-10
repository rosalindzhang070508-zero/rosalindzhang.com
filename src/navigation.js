(() => {
  const body = document.body;
  const themeKey = 'rz-theme';
  const media = matchMedia('(prefers-color-scheme: dark)');
  const themeButtons = [...document.querySelectorAll('[data-archive-theme]')];
  const themes = new Set(['day', 'night', 'system']);
  let choice = 'day';
  try {
    const stored = localStorage.getItem(themeKey);
    if (themes.has(stored)) choice = stored;
  } catch {
    // The preview also works from file URLs with storage disabled.
  }

  function applyTheme() {
    const theme = choice === 'system' ? (media.matches ? 'night' : 'day') : choice;
    body.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === 'night' ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'night' ? '#0e232d' : '#eff9fa');
    for (const button of themeButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.archiveTheme === choice));
    }
  }

  for (const button of themeButtons) {
    button.addEventListener('click', () => {
      choice = button.dataset.archiveTheme;
      try { localStorage.setItem(themeKey, choice); } catch { }
      applyTheme();
    });
  }
  media.addEventListener('change', applyTheme);
  applyTheme();

  const directory = document.getElementById('archive-directory');
  const openButton = document.querySelector('.archive-open');
  const languageSelect = document.getElementById('archive-language');
  const languageKey = 'rz-language';
  const languageChoices = new Set([...languageSelect.options].map(option => option.value));
  const siteChrome = [...document.querySelectorAll('[data-site-locale]')];
  const localized = [...document.querySelectorAll('[data-archive-copy]')].map(element => ({
    element,
    copy: JSON.parse(element.dataset.archiveCopy)
  }));
  const anatomy = body.dataset.route === 'anatomy';
  const search = directory.querySelector('input[type="search"]');
  const empty = directory.querySelector('.archive-directory-empty');
  const groups = [...directory.querySelectorAll('[data-directory-group]')].map(group => ({
    group,
    entries: [...group.querySelectorAll('[data-directory-entry]')]
  }));
  const shortcutLabel = openButton.querySelector('kbd');
  shortcutLabel.textContent = /Mac|iPad|iPhone/.test(navigator.userAgent) ? '⌘ K' : 'Ctrl K';

  function filterDirectory() {
    const terms = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let resultCount = 0;
    for (const { group, entries } of groups) {
      let groupCount = 0;
      for (const entry of entries) {
        const label = entry.textContent.toLocaleLowerCase();
        entry.hidden = !terms.every(term => label.includes(term));
        if (!entry.hidden) groupCount++;
      }
      group.hidden = groupCount === 0;
      resultCount += groupCount;
    }
    empty.hidden = resultCount !== 0;
    directory.querySelector('.archive-directory-groups').scrollTop = 0;
  }

  function readLanguage() {
    try {
      const saved = localStorage.getItem(languageKey);
      if (languageChoices.has(saved)) return saved;
    } catch { }
    return 'en-US';
  }

  function applyLanguage(language) {
    if (!languageChoices.has(language) || body.dataset.archiveLanguage === language) return;
    body.dataset.archiveLanguage = language;
    languageSelect.value = language;
    document.documentElement.lang = anatomy ? 'zh-CN' : language;
    const index = language === 'zh-CN' ? 1 : 0;
    for (const element of siteChrome) element.lang = language;
    for (const { element, copy } of localized) {
      for (const [i, values] of Object.entries(copy.text ?? {})) {
        const node = element.childNodes[i];
        if (node?.nodeType === Node.TEXT_NODE) node.nodeValue = values[index];
      }
      for (const [name, values] of Object.entries(copy.attrs ?? {})) {
        element.setAttribute(name, values[index]);
      }
    }
    if (directory.open) filterDirectory();
    window.dispatchEvent(new CustomEvent('archive-languagechange', { detail: language }));
  }

  languageSelect.addEventListener('change', () => {
    const language = languageSelect.value;
    try { localStorage.setItem(languageKey, language); } catch { }
    applyLanguage(language);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyLanguage(readLanguage());
  });
  window.addEventListener('storage', event => {
    if (event.key === languageKey) applyLanguage(readLanguage());
  });
  applyLanguage(readLanguage());

  function openDirectory() {
    if (directory.open) return;
    search.value = '';
    filterDirectory();
    directory.showModal();
    search.focus();
  }

  openButton.addEventListener('click', openDirectory);
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openDirectory();
    }
  });
  search.addEventListener('input', filterDirectory);
  search.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || !search.value.trim() || event.isComposing) return;
    event.preventDefault();
    directory.querySelector('[data-directory-entry]:not([hidden]) a')?.click();
  });
  directory.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link?.getAttribute('href')?.startsWith('#')) directory.close();
    if (event.target !== directory) return;
    const rect = directory.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) directory.close();
  });

  const rail = document.querySelector('.archive-rail');
  const links = [...rail.querySelectorAll('a')];
  if (anatomy) {
    const modules = document.querySelector('.workspace-nav');
    const followActiveModule = () => {
      const current = modules.querySelector('[aria-current="page"]')?.dataset.module;
      for (const link of links) {
        if (link.dataset.module === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    new MutationObserver(followActiveModule).observe(modules, {
      subtree: true, attributes: true, attributeFilter: ['aria-current']
    });
    followActiveModule();
    return;
  }

  const sections = links.map(link => ({
    target: document.getElementById(link.hash.slice(1)),
    link
  })).filter(section => section.target);
  const darkBands = body.dataset.route === 'home' ? [...document.querySelectorAll('.hero, .life-band, .closing')] : [];
  let pending = false;
  let currentLink;

  function updateRail() {
    pending = false;
    const guideLine = Math.min(163, innerHeight * .27);
    let current = sections[0];
    for (const section of sections) {
      if (section.target.getBoundingClientRect().top <= guideLine) current = section;
    }
    const scrollingElement = document.scrollingElement;
    if (scrollingElement.scrollTop > 30 &&
        scrollingElement.scrollTop + innerHeight >= scrollingElement.scrollHeight - 3) {
      current = sections.at(-1);
    }
    if (current && current.link !== currentLink) {
      currentLink?.removeAttribute('aria-current');
      currentLink = current.link;
      for (const link of links) {
        if (link !== currentLink) link.removeAttribute('aria-current');
      }
      currentLink.setAttribute('aria-current', 'location');
    }
    const midpoint = innerHeight / 2;
    const dark = darkBands.some(band => {
      const rect = band.getBoundingClientRect();
      return rect.top <= midpoint && midpoint < rect.bottom;
    });
    rail.dataset.surface = dark ? 'dark' : 'default';
  }

  function scheduleRailUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateRail);
  }

  for (const event of ['scroll', 'resize', 'hashchange', 'pageshow', 'load']) {
    window.addEventListener(event, scheduleRailUpdate, { passive: true });
  }
  new ResizeObserver(scheduleRailUpdate).observe(document.querySelector('main'));
  updateRail();
})();
