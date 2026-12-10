import { localizeDocument } from './translations.mjs';

const workspace = '/workspace/';
const anatomy = 'study/anatomy/';

const pages = {
  home: {
    name: '首页', file: 'index.html',
    sections: [
      ['top', '首页'], ['today', '今日'],
      ['daily-news', '每日新闻'], ['anatomy-review', '课程复习'], ['portfolio', '作品集'],
      ['research-figures', '科研图表'], ['visual', '视觉日记'], ['life', '日常档案'],
      ['research', '研究方向'], ['notes', '笔记'], ['projects', '项目']
    ]
  },
  visual: {
    name: '视觉日记', file: 'visual.html',
    sections: [['top', '视觉日记'], ['observations', '观察主题'], ['practice', '观察方法'], ['related', '接着浏览']],
    next: [
      ['index.html#visual', '首页照片墙', '回看地点、光线与日常的图像记录'],
      ['projects.html#field-notes', 'Field Notes', '从一张照片进入日常观察项目'],
      ['about.html#perspective', '关于本站', '从个人档案了解这些记录的由来']
    ]
  },
  about: {
    name: '关于', file: 'about.html',
    sections: [['top', '关于'], ['perspective', '个人档案'], ['principle', '记录方法'], ['related', '接着浏览']],
    next: [
      ['research.html#topics', '研究方向', '了解医学、影像与数据相关的问题'],
      ['visual.html#observations', '视觉日记', '沿着地点、光线、物件与移动浏览'],
      ['projects.html#project-list', '项目', '看这些兴趣怎样变成具体工具']
    ]
  },
  research: {
    name: '研究', file: 'research.html',
    sections: [['top', '研究'], ['topics', '研究主题'], ['method', '研究方法'], ['related', '接着浏览']],
    next: [
      ['index.html#research-figures', '科研图表', '翻看叠放的技术路线与科研图表'],
      ['index.html#data-entry', '数据拍照录入工具', '查看数据从图像到结构化字段的流程'],
      ['notes.html#learning', '学习资料', '沿原始材料回到笔记与复习']
    ]
  },
  notes: {
    name: '笔记', file: 'notes.html',
    sections: [['top', '笔记'], ['learning', '组胚与局解'], ['reading', '笔记方法'], ['related', '接着浏览']],
    next: [
      [anatomy + '#guide', '局解分区速查', '按课程分区看知识卡与图谱'],
      [anatomy + '#exam', '练习与模考', '进入章节练习、错题重做和模考'],
      ['research.html#method', '研究方法', '回到问题、来源、模型和修订的流程']
    ]
  },
  projects: {
    name: '项目', file: 'projects.html',
    sections: [['top', '项目'], ['project-list', '项目方向'], ['field-notes', 'Field Notes'], ['criteria', '项目方法'], ['related', '接着浏览']],
    next: [
      ['index.html#data-entry', '数据拍照录入工具', '查看原型流程与项目说明'],
      ['index.html#research-figures', '科研图表', '浏览技术路线和可视化研究样例'],
      ['visual.html#observations', '视觉日记', '从项目回到地点与影像记录']
    ]
  },
  anatomy: {
    name: '局解复习', file: anatomy,
    sections: [['guide', '分区速查'], ['drill', '实物识图与原题'], ['stations', '标本识别'], ['exam', '练习与模考']]
  }
};

const mainPages = ['visual', 'about', 'research', 'notes', 'projects'];
const shortcuts = [
  ['index.html#daily-news', '每日新闻', '首页 · 新闻文件夹'],
  ['index.html#research-figures', '科研图表', '作品集 · 技术路线与图表叠卡'],
  ['index.html#data-entry', '数据拍照录入', '作品集 · OCR 原型'],
  ['notes.html#learning', '组织学与胚胎学', '笔记 · 四份实验资料'],
  [anatomy + '#guide', '局解分区速查', '课程复习 · 知识卡与图谱'],
  [anatomy + '#drill', '局解实物识图', '课程复习 · 原题与标注'],
  [anatomy + '#exam', '局解练习与模考', '课程复习 · 练习及错题']
];

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
function href(page, to) {
  if (to.startsWith('#') || to.startsWith('https://')) return escape(to);
  if (page !== pages.anatomy && to.startsWith(page.file + '#')) return escape(to.slice(page.file.length));
  if (to.startsWith('/')) return escape(to);
  const canonical = to.replace(/^index\.html(?=$|#)/, '').replace(/^(visual|about|research|notes|projects)\.html(?=$|#)/, '$1');
  return escape('/' + canonical);
}
const arrow = '<span class="archive-arrow" aria-hidden="true">↗</span>';
const moduleAttribute = (page, target) => page === pages.anatomy ? ` data-module="${target}"` : '';

function header(page) {
  const themes = [['day', '日间'], ['system', '跟随系统'], ['night', '夜间']];
  const active = page === pages.anatomy ? pages.notes : page;
  return `<header class="archive-bar" data-site-locale>
    <a class="archive-brand" href="${href(page, 'index.html#top')}"${page === pages.home ? ' aria-current="page"' : ''}>
      Rosalind Zhang
    </a>
    <nav class="archive-main-nav" aria-label="主导航">
      ${mainPages.map(key => {
        const entry = pages[key];
        const current = entry === active ? (entry === page ? ' aria-current="page"' : ' class="archive-parent-page"') : '';
        return `<a href="${href(page, entry.file)}"${current}>${entry.name}</a>`;
      }).join('')}
      <a href="${href(page, 'index.html#daily-news')}">新闻</a>
    </nav>
    <div class="archive-bar-actions">
      <div class="archive-preferences">
        <div class="archive-theme" aria-label="网站配色" role="group">
          ${themes.map(([value, name]) =>
            `<button data-archive-theme="${value}" type="button" aria-pressed="${value === 'day'}">${name}</button>`).join('')}
        </div>
        <label class="archive-language">
          <span lang="en-US">Language</span>
          <select id="archive-language" aria-label="Language">
            <option value="en-US" lang="en-US" selected>English(United States)</option>
            <option value="zh-CN" lang="zh-CN" data-preserve-language>中文（简体）</option>
          </select>
        </label>
      </div>
      <button class="archive-open" type="button" aria-haspopup="dialog" aria-controls="archive-directory">
        <span class="archive-open-icon" aria-hidden="true"></span>站内导览<kbd aria-hidden="true">⌘ K</kbd>
      </button>
      ${page === pages.home ? `<a class="archive-workspace" href="${workspace}" target="_blank" rel="noopener noreferrer">工作台 ↗</a>` : ''}
    </div>
  </header>`;
}

function breadcrumbs(page) {
  const notes = page === pages.anatomy ?
    `<span aria-hidden="true">/</span><a href="${href(page, 'notes.html#learning')}">笔记</a>` : '';
  return `<nav class="archive-breadcrumb" aria-label="当前位置" data-site-locale>
    <a href="${href(page, 'index.html')}">首页</a>
    ${notes}
    <span aria-hidden="true">/</span><span aria-current="page"${page === pages.anatomy ? ' lang="zh-CN" data-preserve-language' : ''}>${page.name}</span>
  </nav>`;
}

function rail(page) {
  return `<nav class="archive-rail" aria-label="${page === pages.anatomy ? '复习模块引导' : '本页章节引导'}">
    ${page.sections.map(([target, name], index) =>
    `<a class="archive-rail-link" href="#${target}"${moduleAttribute(page, target)}
        aria-label="${name}"${index === 0 ? ' aria-current="location"' : ''}>
        <span class="archive-rail-label" aria-hidden="true">${name}</span>
        <span class="archive-rail-stroke" aria-hidden="true"></span>
      </a>`).join('')}
  </nav>`;
}

function linkRow(page, to, name, summary = '', attributes = '') {
  return `<li data-directory-entry><a class="archive-directory-link" href="${href(page, to)}"${attributes}>
    <span><strong${attributes.includes('data-module') ? ' lang="zh-CN" data-preserve-language' : ''}>${escape(name)}</strong>${summary ? `<small>${escape(summary)}</small>` : ''}</span>${arrow}
  </a></li>`;
}

function directory(page) {
  const pathName = page === pages.home ? '首页章节' : '本页章节';
  return `<dialog class="archive-directory" id="archive-directory" aria-labelledby="archive-directory-title" data-site-locale>
    <div class="archive-directory-heading">
      <h2 id="archive-directory-title">站内导览</h2>
      <form method="dialog"><button class="archive-directory-close" aria-label="关闭站内导览">×</button></form>
    </div>
    <label class="archive-search">
      <span class="archive-open-icon" aria-hidden="true"></span>
      <input type="search" aria-label="搜索页面或章节" placeholder="搜索页面或章节" autocomplete="off" autofocus>
    </label>
    <div class="archive-directory-groups">
      <div class="archive-directory-group" data-directory-group>
        <h3>${pathName}</h3>
        <ul>${page.sections.map(([target, name]) =>
          linkRow(page, '#' + target, name, '', moduleAttribute(page, target))).join('')}</ul>
      </div>
      <div class="archive-directory-group" data-directory-group>
        <h3>全站入口</h3>
        <ul>${['home', ...mainPages].filter(key => pages[key] !== page).map(key =>
          linkRow(page, pages[key].file, pages[key].name)).join('')}
          ${shortcuts.map(destination => linkRow(page, ...destination)).join('')}
        </ul>
      </div>
      <p class="archive-directory-empty" role="status" hidden>没有找到对应的页面或章节。</p>
    </div>
    <div class="archive-directory-foot">
      <a href="${workspace}" target="_blank" rel="noopener noreferrer">个人工作台 ↗</a>
    </div>
  </dialog>`;
}

function related(page) {
  return `<section class="archive-related" id="related" aria-labelledby="archive-related-title">
    <h2 id="archive-related-title">接着浏览</h2>
    <ul class="archive-related-grid">
      ${page.next.map(([to, name, summary]) => `<li>
        <a href="${href(page, to)}"><span><strong>${name}</strong><small>${summary}</small></span>${arrow}</a>
      </li>`).join('')}
    </ul>
  </section>`;
}

const studyEntry = `<aside class="archive-study-entry" aria-labelledby="archive-study-title" lang="zh-CN" data-preserve-language>
  <div><h3 id="archive-study-title">局部解剖学期末复习</h3><p>从分区知识卡看到真实标本，再进入对应的练习。</p></div>
  <div class="archive-inline-links">
    <a href="${anatomy}#guide">分区速查 ${arrow}</a>
    <a href="${anatomy}#drill">实物识图 ${arrow}</a>
  </div>
</aside>`;

function replace(sourceText, pattern, replacement) {
  if (sourceText.search(pattern) === -1) throw new Error(`Missing template marker: ${pattern}`);
  return sourceText.replace(pattern, replacement);
}

function stripOriginalNavigation(html) {
  return html
    .replace(/<script\b[^>]*\b(?:explore\.js|legacy\.js|beacon\.min\.js)[^>]*><\/script>/g, '')
    .replace(/<link\b[^>]*https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>/g, '')
    .replace(/<dialog\b[^>]*\bid="routeMap"[\s\S]*?<\/dialog>/g, '')
    .replace(/<div\b[^>]*\bid="routeLive"[^>]*><\/div>/g, '');
}

function homePage(html) {
  html = replace(html, /<header>[\s\S]*?<\/header>/,
    '<a class="route-skip" href="#main">跳到正文</a>' + header(pages.home) + '<main id="main">');
  html = replace(html, /<a class="p" href="#research">Selected work<\/a>/, '<a class="p" href="#portfolio">Selected work</a>');
  html = replace(html, /id="anatomy-review"/, 'id="anatomy-review" lang="zh-CN" data-preserve-language');
  html = replace(html, /<article class="tool-case">/, '<article class="tool-case" id="data-entry">');
  html = replace(html, /<section class="route-bridge"[\s\S]*?<\/section>/, '</main>');
  return html;
}

function innerPage(html, page) {
  html = replace(html, /<header class="route-header">[\s\S]*?<\/header>/, header(page));
  html = replace(html, /(<main class="route-page" id="main">)/, '$1' + breadcrumbs(page));
  html = replace(html, /<section class="route-hero" data-reveal>/, '<section class="route-hero" id="top">');
  const middle = page.sections.map(([id]) => id).filter(id => !['top', 'related', 'field-notes'].includes(id));
  let inserted = 0;
  html = replace(html, /<section class="route-section" data-reveal>/g, () => {
    if (!middle[inserted]) throw new Error(`Unexpected section count on ${page.name}`);
    return `<section class="route-section" id="${middle[inserted++]}">`;
  });
  if (inserted !== middle.length) throw new Error(`Missing section on ${page.name}`);
  html = replace(html, /<nav class="route-next"[\s\S]*?<\/nav>/, related(page));
  if (page === pages.notes) {
    html = replace(html, /<section class="route-section" id="learning">/,
      '<section class="route-section" id="learning">' + studyEntry);
  }
  if (page === pages.projects) {
    html = replace(html, /href="index\.html#checklist"/,
      `href="${workspace}" target="_blank" rel="noopener noreferrer"`);
    html = replace(html, /<article (class="[^"]*")>(?=<span class="route-card-meta">Visual archive)/,
      '<article $1 id="field-notes">');
  }
  if (page === pages.research) {
    html = replace(html, /(<section class="route-hero" id="top">[\s\S]*?<\/h1>)/, '$1' +
      `<div class="archive-inline-links archive-hero-links">
        <a href="index.html#research-figures">浏览科研图表 ${arrow}</a>
        <a href="notes.html#learning">打开学习资料 ${arrow}</a>
      </div>`);
  }
  return html;
}

function anatomyPage(html) {
  html = replace(html, /<body>([\s\S]*?<a class="skip-link"[^>]+>[^<]+<\/a>)/,
    `<body class="archive-anatomy" data-route="anatomy">$1${header(pages.anatomy)}`);
  html = replace(html, /<div class="page">/, '<div class="page">' + breadcrumbs(pages.anatomy));
  return replace(html, /<a href="\.\.\/\.\.\/#anatomy-review" class="home-link" id="home-link" hidden>/,
    '<a href="/#anatomy-review" class="home-link" id="home-link">');
}


export function renderPublicNavigation(markup, route) {
  const page = pages[route];
  let html = stripOriginalNavigation(markup);
  if (page === pages.home) html = homePage(html);
  else html = page === pages.anatomy ? anatomyPage(html) : innerPage(html, page);
  html = html.replaceAll('href="/private/"', 'href="/workspace/"');
  html = replace(html, /<\/head>/,
    '<link rel="stylesheet" href="/navigation.css"><script src="/navigation.js" defer></script></head>');
  html = replace(html, /<\/body>/, () => rail(page) + directory(page) + '</body>');
  return localizeDocument(html, page.file, page === pages.anatomy);
}
