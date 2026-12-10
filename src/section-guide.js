(() => {
  const guide = document.querySelector('.section-guide');
  if (!guide) return;
  const links = [...guide.querySelectorAll('a')];
  if (guide.hasAttribute('data-study-guide')) {
    const modules = document.querySelector('.workspace-nav');
    if (!modules) return;
    const sync = () => {
      const current = modules.querySelector('[aria-current]')?.dataset.module;
      for (const link of links) {
        if (link.dataset.module === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    new MutationObserver(sync).observe(modules, { subtree: true, attributeFilter: ['aria-current'] });
    sync();
    return;
  }

  const sections = links.map(link => [link, document.getElementById(link.hash.slice(1))]);
  const darkBands = [...document.querySelectorAll('body[data-route="home"] .hero, .life-band, .closing')];
  let pending = false;
  let current;
  function update() {
    pending = false;
    const threshold = Math.min(163, innerHeight * .27);
    let active = links[0];
    for (const [link, section] of sections) {
      if (section && section.getBoundingClientRect().top <= threshold) active = link;
    }
    const scroller = document.scrollingElement;
    if (scroller.scrollTop > 30 && scroller.scrollTop + innerHeight >= scroller.scrollHeight - 3) active = links.at(-1);
    if (current !== active) {
      for (const link of links) {
        if (link === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
      current = active;
    }
    guide.toggleAttribute('data-dark-surface', darkBands.some(section => {
      const { top, bottom } = section.getBoundingClientRect();
      return top <= innerHeight / 2 && bottom > innerHeight / 2;
    }));
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  for (const event of ['scroll', 'resize', 'hashchange', 'pageshow', 'load']) {
    window.addEventListener(event, schedule, { passive: true });
  }
  new ResizeObserver(schedule).observe(document.body);
  update();
})();
