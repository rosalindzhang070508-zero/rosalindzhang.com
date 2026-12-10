import autoAnimate from '/vendor/auto-animate.mjs';

const timeZone = 'Asia/Singapore';
const topics = new Map([
  ['新闻', 'News'], ['科技', 'Technology'], ['科研', 'Science'],
  ['医学', 'Medicine'], ['视频', 'Video'], ['社交', 'Social']
]);
const sourceNames = new Map([
  ['全部来源', 'All Sources'], ['BBC 中文', 'BBC Chinese'], ['X 动态', 'X Feed']
]);
const kinds = new Map([['刊物', 'Publication'], ['视频', 'Video'], ['社交', 'Social']]);
const hosts = ['bbc.com', 'bbc.co.uk', 'solidot.org', 'sciencedaily.com', 'theguardian.com',
  'ycombinator.com', 'youtube.com', 'youtu.be', 'x.com'];
const locale = () => document.body.dataset.archiveLanguage || 'en-US';
const say = (zh, en) => locale() === 'zh-CN' ? zh : en;
const label = (lookup, text) => say(text, lookup.get(text) ?? text);
// A source selected explicitly can show headlines in the publication's original language.
const inDisplayLanguage = story => locale() === 'zh-CN' || story.sourceId === selectedSource || !/\p{Script=Han}/u.test(story.title);

const date = document.getElementById('liveDate');
const time = document.getElementById('liveTime');
const folders = document.getElementById('newsFolders');
const list = document.getElementById('dailyNews');
const sources = document.getElementById('newsSources');
const status = document.getElementById('newsStatus');
const refreshButton = document.getElementById('refreshNews');
const topicButtons = [...document.querySelectorAll('[data-news-filter]')];
const folderButtons = [...folders.querySelectorAll('[data-news-folder]')];
const allSources = { id: 'all', name: '全部来源', state: 'active' };
const refreshInterval = 30 * 60 * 1000;
let sourceOptions = [allSources];
let entries = [];
let lastUpdated;
let lastAttempt = 0;
let loading = false;
let failed = false;
let selectedTopic = '全部';
let selectedSource = 'all';
let selectedFolder = 'world';
let folderOpened = false;
let displayDate;
let displayTime;
let displayStoryDate;

function sourceLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && hosts.some(host => url.hostname === host || url.hostname.endsWith('.' + host))) {
      return url.href;
    }
  } catch {
    // Drop malformed links from the snapshot.
  }
  return null;
}

function updateFormatters() {
  displayDate = new Intl.DateTimeFormat(locale(), {
    timeZone, year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
  });
  displayTime = new Intl.DateTimeFormat(locale(), {
    timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });
  displayStoryDate = new Intl.DateTimeFormat(locale(), {
    timeZone, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
  });
}

function updateClock() {
  const now = new Date();
  date.textContent = displayDate.format(now);
  time.textContent = displayTime.format(now);
  time.dateTime = now.toISOString();
}

function formatStoryDate(value) {
  const when = new Date(value);
  return value && !Number.isNaN(when.valueOf()) ? displayStoryDate.format(when) : say('日期未提供', 'Date unavailable');
}

function folderCategories(folder) {
  return folder ? folder.dataset.newsFolderCategories.split(',') : [];
}

function renderFolders() {
  for (const folder of folderButtons) {
    const categories = folderCategories(folder);
    const items = entries.filter(item => categories.includes(item.category) && inDisplayLanguage(item));
    const count = items.length;
    folder.setAttribute('aria-pressed', String(folder.dataset.newsFolder === selectedFolder));
    folder.querySelector('[data-news-folder-count]').textContent = say(
      `${count} 条更新`, `${count} ${count === 1 ? 'story' : 'stories'}`
    );
    folder.querySelector('[data-news-folder-summary]').textContent = categories.map(topic => label(topics, topic)).join(' / ');
    [...folder.querySelectorAll('[data-news-folder-paper]')].forEach((paper, index) => {
      const story = items[index];
      paper.hidden = !story;
      paper.textContent = story ? `${label(sourceNames, story.source)} · ${story.title}` : '';
    });
  }
}

function renderSources() {
  const controls = sourceOptions.map(source => {
    const button = document.createElement('button');
    const name = label(sourceNames, source.name);
    button.type = 'button';
    button.className = 'news-source';
    button.dataset.newsSource = source.id;
    button.textContent = name;
    button.disabled = source.state !== 'active';
    if (source.state === 'optional') button.textContent += say(' · 待连接', ' · Not connected');
    if (source.state === 'unavailable') button.textContent += say(' · 暂不可用', ' · Unavailable');
    button.title = button.disabled ? say(`${name} 当前不可用`, `${name} is unavailable`) :
      say(`只显示 ${name}`, `Show only ${name}`);
    button.setAttribute('aria-pressed', String(source.id === selectedSource));
    return button;
  });
  sources.replaceChildren(...controls);
}

function renderNews() {
  const folder = folderButtons.find(button => button.dataset.newsFolder === selectedFolder);
  const categories = folderCategories(folder);
  for (const button of topicButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.newsFilter === selectedTopic));
  }
  const visible = entries.filter(item =>
    inDisplayLanguage(item) &&
    (selectedTopic === '全部' || item.category === selectedTopic) &&
    (selectedSource === 'all' || item.sourceId === selectedSource) &&
    (!folder || categories.includes(item.category))
  ).slice(0, 24);
  const articles = visible.map(item => {
    const article = document.createElement('a');
    article.className = 'news-item';
    article.href = item.link;
    article.target = '_blank';
    article.rel = 'noopener noreferrer';
    const meta = document.createElement('small');
    meta.textContent = [
      label(kinds, item.kind), label(topics, item.category), label(sourceNames, item.source), formatStoryDate(item.publishedAt)
    ].join(' · ');
    const title = document.createElement('h3');
    title.textContent = item.title;
    article.append(meta, title);
    return article;
  });
  if (!articles.length && !loading) {
    const message = document.createElement('p');
    message.className = 'news-empty';
    message.textContent = say('此筛选下暂时没有可显示的条目。', 'No stories match these filters.');
    articles.push(message);
  }
  list.replaceChildren(...articles);
  if (loading) {
    status.textContent = say('正在读取来源…', 'Loading sources…');
  } else if (failed) {
    status.textContent = say('暂时无法刷新新闻，请稍后重试。', 'Could not refresh the news. Try again shortly.');
  } else if (folder && folderOpened) {
    const name = folder.querySelector('strong').textContent;
    status.textContent = say(`已打开「${name}」`, `Showing ${name}`);
  } else {
    const timeLabel = formatStoryDate(lastUpdated);
    const count = entries.filter(inDisplayLanguage).length;
    status.textContent = say(
      `${count} 条更新 · ${timeLabel}（UTC+8）`,
      `${count} ${count === 1 ? 'story' : 'stories'} · ${timeLabel} (UTC+8)`
    );
  }
}

function updateLanguage() {
  updateFormatters();
  updateClock();
  renderFolders();
  renderSources();
  renderNews();
}

for (const holder of [list, sources]) {
  autoAnimate(holder, { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
}

for (const button of topicButtons) {
  button.addEventListener('click', () => {
    selectedTopic = button.dataset.newsFilter;
    selectedFolder = null;
    renderFolders();
    renderNews();
  });
}

folders.addEventListener('click', event => {
  const folder = event.target.closest('[data-news-folder]');
  if (!folder) return;
  selectedTopic = '全部';
  selectedFolder = folder.dataset.newsFolder;
  folderOpened = true;
  renderFolders();
  renderNews();
});

sources.addEventListener('click', event => {
  const button = event.target.closest('[data-news-source]');
  if (!button) return;
  selectedSource = button.dataset.newsSource;
  for (const item of sources.querySelectorAll('[data-news-source]')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  renderFolders();
  renderNews();
});

async function refreshNews(force = false) {
  if (loading) return;
  lastAttempt = Date.now();
  loading = true;
  refreshButton.disabled = true;
  renderNews();
  try {
    const response = await fetch(force ? '/api/news?refresh=1' : '/api/news', {
      credentials: 'omit',
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error('News unavailable');
    const data = await response.json();
    if (!Array.isArray(data.items) || !Array.isArray(data.sources)) throw new Error('Invalid news response');
    entries = data.items.flatMap(item => {
      const link = sourceLink(item.url);
      return link && typeof item.title === 'string' ? [{ ...item, link }] : [];
    });
    sourceOptions = [allSources, ...data.sources];
    lastUpdated = data.updatedAt;
    failed = false;
  } catch {
    failed = true;
  } finally {
    loading = false;
    refreshButton.disabled = false;
    renderFolders();
    renderSources();
    renderNews();
  }
}

function refreshVisibleNews() {
  if (!document.hidden && Date.now() - lastAttempt >= refreshInterval) void refreshNews();
}

window.addEventListener('archive-languagechange', updateLanguage);
refreshButton.addEventListener('click', () => void refreshNews(true));
document.addEventListener('visibilitychange', refreshVisibleNews);
window.addEventListener('pageshow', refreshVisibleNews);
window.addEventListener('online', refreshVisibleNews);
setInterval(refreshVisibleNews, 60 * 1000);
updateFormatters();
updateClock();
setInterval(updateClock, 1000);
void refreshNews();

function setupWorkDeck(deck) {
  const gallery = deck.querySelector('[data-work-gallery]');
  const cards = [...gallery.querySelectorAll('[data-work-category]')];
  if (!cards.length) return;

  const filters = [...deck.querySelectorAll('[data-work-filter]')];
  const status = deck.querySelector('[data-work-position]');
  let matches = cards;
  let current = 0;
  let touchStart;

  function showCard(direction = '') {
    const selected = matches[current];
    const moveFocus = gallery.contains(document.activeElement) && !selected.contains(document.activeElement);
    for (const card of cards) {
      card.hidden = card !== selected;
      delete card.dataset.workMotion;
    }
    if (direction) selected.dataset.workMotion = direction;
    gallery.dataset.workDepth = String(Math.min(2, matches.length - 1));
    status.value = `${current + 1} / ${matches.length}`;
    if (moveFocus) selected.querySelector('a').focus({preventScroll:true});
  }

  function turn(step) {
    if (matches.length < 2) return;
    current = (current + step + matches.length) % matches.length;
    showCard(step > 0 ? 'next' : 'previous');
  }

  for (const button of filters) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const category = button.dataset.workFilter;
      matches = category === '全部' ? cards : cards.filter(card => card.dataset.workCategory === category);
      for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
      current = 0;
      showCard();
    });
  }
  for (const button of deck.querySelectorAll('[data-work-turn]')) {
    button.addEventListener('click', () => turn(Number(button.dataset.workTurn)));
  }
  deck.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    turn(event.key === 'ArrowRight' ? 1 : -1);
  });
  gallery.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  gallery.addEventListener('touchend', event => {
    if (!touchStart) return;
    const {clientX,clientY} = event.changedTouches[0];
    const dx = clientX - touchStart.clientX;
    const dy = clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.4 * Math.abs(dy) && event.cancelable) {
      event.preventDefault();
      turn(dx < 0 ? 1 : -1);
    }
  }, {passive:false});

  showCard();
  deck.classList.add('is-stacked');
  deck.querySelector('[data-work-filters]').hidden = false;
  deck.querySelector('[data-work-nav]').hidden = false;
}

const workDeck = document.querySelector('[data-work-deck]');
if (workDeck) setupWorkDeck(workDeck);
