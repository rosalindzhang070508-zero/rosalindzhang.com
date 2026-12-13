(() => {
  const key = 'rz-theme';
  const root = document.documentElement;
  const themeColor = document.getElementById('themeColor');
  const media = matchMedia('(prefers-color-scheme: dark)');
  const choices = ['day', 'system', 'night'];
  let choice = 'day';
  let buttons = [];

  function applyTheme() {
    const resolved = choice === 'system' ? (media.matches ? 'night' : 'day') : choice;
    root.dataset.theme = resolved;
    if (document.body) document.body.dataset.theme = resolved;
    themeColor.setAttribute('content', resolved === 'night' ? '#0e232d' : '#eff9fa');
    for (const button of buttons) {
      const active = button.dataset.themeChoice === choice;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
  }

  function readTheme() {
    try {
      const saved = localStorage.getItem(key);
      choice = choices.includes(saved) ? saved : 'day';
    } catch { }
    applyTheme();
  }

  readTheme();
  document.addEventListener('DOMContentLoaded', () => {
    const switcher = document.querySelector('.theme-switcher');
    buttons = [...switcher.querySelectorAll('[data-theme-choice]')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        choice = button.dataset.themeChoice;
        try { localStorage.setItem(key, choice); } catch { }
        applyTheme();
      });
    }
    applyTheme();
    switcher.hidden = false;
  }, { once: true });

  media.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) readTheme();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) readTheme();
  });
})();
