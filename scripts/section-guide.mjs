const routes = {
  home: [
    ['top', '首页'], ['today', '今日'], ['daily-news', '每日新闻'],
    ['anatomy-review', '课程复习'], ['portfolio', '作品集'], ['research-figures', '科研图表'],
    ['visual', '视觉日记'], ['life', '日常档案'], ['research', '研究'],
    ['notes', '笔记'], ['projects', '项目']
  ],
  about: [['top', '关于'], ['perspective', '个人档案'], ['principle', '记录方法']],
  research: [['top', '研究'], ['topics', '研究主题'], ['method', '研究方法']],
  notes: [['top', '笔记'], ['learning', '组胚实验笔记'], ['reading', '笔记方法']],
  projects: [['top', '项目'], ['project-list', '项目方向'], ['criteria', '项目方法']],
  visual: [['top', '视觉日记'], ['observations', '观察主题'], ['practice', '观察方法']],
  anatomy: [['guide', '分区速查'], ['drill', '实物识图与原题'], ['stations', '标本识别'], ['exam', '练习与模考']]
};

export function withSectionGuide(html, route) {
  const sections = routes[route];
  if (!sections) throw new Error(`Unknown section guide route: ${route}`);
  if (!['home', 'anatomy'].includes(route)) {
    let index = 0;
    html = html.replace(/<section class="route-(hero|section)" data-reveal>/g, (opening, name) => {
      const target = sections[index++]?.[0];
      if (!target) throw new Error(`Unexpected section on ${route}`);
      return `<section class="route-${name}" id="${target}" data-reveal>`;
    });
    if (index !== sections.length) throw new Error(`Missing section on ${route}`);
  }
  if (route !== 'anatomy') {
    for (const [id] of sections) {
      const marker = `id="${id}"`;
      if (!html.includes(marker)) throw new Error(`Missing target ${id} on ${route}`);
      html = html.replace(marker, marker + ' data-section-guide-target');
    }
  }
  const links = sections.map(([id, name], index) => {
    const module = route === 'anatomy' ? ` data-module="${id}"` : '';
    const current = index === 0 ? ' aria-current="location"' : '';
    return `<a href="#${id}" aria-label="${name}"${module}${current}><span aria-hidden="true">${name}</span></a>`;
  }).join('');
  const guide = `<nav class="section-guide" aria-label="本页引导"${route === 'anatomy' ? ' data-study-guide' : ''}>${links}</nav>`;
  if (!html.includes('</head>') || !html.includes('</body>')) throw new Error(`Incomplete page: ${route}`);
  return html.replace('</head>', '<link rel="stylesheet" href="/section-guide.css"><script src="/section-guide.js" defer></script></head>')
    .replace('</body>', guide + '</body>');
}
