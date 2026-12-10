const STORAGE_KEY = 'rosalind.anatomy.progress.v1';
const MODULES = ['guide', 'drill', 'stations', 'exam'];
const REGIONS = Object.keys(REGION_LABELS);
const REGION_NAMES = Object.fromEntries(REGIONS.map(region => [region, REGION_LABELS[region].split(' ')[0]]));
const QUESTION_TYPES = ['A1', 'A2', 'A3', 'B1', 'Specimen', 'Short'];
const QUESTION_LABELS = { Specimen: '标本定位', Short: '简答自评' };
const ENGLISH_TERMS = { a: 'artery', aa: 'arteries', n: 'nerve', nn: 'nerves', v: 'vein', vv: 'veins', m: 'muscle', mm: 'muscles' };
const QUESTION_BY_ID = new Map(QUESTIONS.map(question => [question.id, question]));
const guideCards = [...GUIDE_CARDS, ...(typeof GUIDE_LESSON_CARDS === 'undefined' ? [] : GUIDE_LESSON_CARDS)];
const guideLessons = typeof GUIDE_LESSONS === 'undefined' ? [] : GUIDE_LESSONS;
const guideFigures = typeof GUIDE_LESSON_FIGURES === 'undefined' ? {} : GUIDE_LESSON_FIGURES;
const lessonById = new Map(guideLessons.map(lesson => [lesson.id, lesson]));
const lessonTitlesByCard = new Map();
for (const lesson of guideLessons) {
  for (const id of lesson.cardIds) {
    const titles = lessonTitlesByCard.get(id) ?? [];
    titles.push(lesson.title);
    lessonTitlesByCard.set(id, titles);
  }
}
const guideCardById = new Map(guideCards.map(card => [card.id, card]));
const STATION_IDS = new Set(STATIONS.map(station => station.id));
const STATION_ATLAS = {
  'st-01': [['奈特图谱_01.pdf', 101, '图71 · 甲状腺和咽，后面观'], ['解剖实物图_01.pdf', 260, '图9-5 · 甲状腺和甲状旁腺，后面']],
  'st-02': [['奈特图谱_01.pdf', 100, '图70 · 甲状腺，前面观'], ['解剖实物图_01.pdf', 181, '图6-69 · 头颈部的静脉']],
  'st-03': [['奈特图谱_02.pdf', 32, '图227 · 纵隔，左侧面观']],
  'st-04': [['奈特图谱_02.pdf', 31, '图226 · 纵隔，右侧面观'], ['解剖实物图_01.pdf', 183, '图6-75 · 奇静脉系统']],
  'st-05': [['奈特图谱_02.pdf', 97, '图292 · 肝、胰、十二指肠和脾的动脉']],
  'st-06': [['奈特图谱_02.pdf', 90, '图285 · 胆囊和肝外胆道'], ['解剖实物图_01.pdf', 114, '图2-32、2-33 · 肝与肝外胆道，核对胆道位置']],
  'st-07': [['奈特图谱_02.pdf', 104, '图299 · 胃、十二指肠、胰和脾的静脉'], ['解剖实物图_01.pdf', 187, '图6-85 · 肝门静脉组成']],
  'st-08': [['奈特图谱_03.pdf', 31, '图411 · 胸肌筋膜、锁胸筋膜和腋筋膜'], ['解剖实物图_01.pdf', 183, '图6-74 · 上肢浅静脉']],
  'st-09': [['奈特图谱_03.pdf', 80, '图460 · 臂部桡神经和肩部背侧面的神经'], ['解剖实物图_01.pdf', 237, '图8-52 · 副、肩胛上、腋和桡神经']],
  'st-10': [['奈特图谱_03.pdf', 81, '图461 · 前臂的桡神经']],
  'st-11': [['奈特图谱_03.pdf', 105, '图485 · 髋和臀部的神经'], ['解剖实物图_01.pdf', 241, '图8-59 · 臀部神经']],
  'st-12': [['奈特图谱_03.pdf', 143, '图523 · 胫神经及内踝后方走行'], ['解剖实物图_01.pdf', 243, '图8-61 · 胫神经及其分支']],
};

const byId = id => document.getElementById(id);
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const inList = (value, list, fallback) => list.includes(value) ? value : fallback;
const regionOrAll = value => inList(value, REGIONS, 'all');
const knownIds = (source, collection) => Array.isArray(source)
  ? [...new Set(source.filter(id => collection.has(id)))]
  : [];

function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/gu, char => entities[char]);
}

function questionResponses(raw = {}, ids = [...QUESTION_BY_ID.keys()]) {
  const response = { cursor: ids.includes(raw?.cursor) ? raw.cursor : null, choices: {}, drafts: {}, revealed: {}, scores: {} };
  for (const id of ids) {
    const question = QUESTION_BY_ID.get(id);
    if (question.type === 'Short') {
      if (typeof raw?.drafts?.[id] === 'string') response.drafts[id] = raw.drafts[id].slice(0, 3000);
      if (raw?.revealed?.[id] === true) response.revealed[id] = true;
      if ([0, 1, 2].includes(raw?.scores?.[id])) response.scores[id] = raw.scores[id];
      continue;
    }
    const choice = raw?.choices?.[id];
    if (Number.isInteger(choice) && choice >= 0 && choice < question.options.length) response.choices[id] = choice;
  }
  return response;
}

function normalizeState(raw) {
  const source = isRecord(raw) ? raw : {};
  const guideRegion = regionOrAll(source.guide?.region);
  const savedLesson = source.guide?.lesson;
  const guideLesson = guideRegion !== 'all'
    && (savedLesson === 'all' || lessonById.get(savedLesson)?.regions.includes(guideRegion))
    ? savedLesson : null;
  const stations = {};
  for (const station of STATIONS) {
    const record = source.stations?.[station.id];
    if (!isRecord(record)) continue;
    const index = record.pick;
    const pick = Number.isInteger(index) && index >= 0 && index < station.options.length ? index : null;
    stations[station.id] = { pick, revealed: record.revealed === true, showOptions: record.showOptions === true || pick !== null };
  }
  const mockIds = knownIds(source.mock?.ids, QUESTION_BY_ID);
  const startedAt = source.mock?.startedAt;
  const mock = mockIds.length && Number.isSafeInteger(startedAt) && startedAt > 0 ? {
    ids: mockIds,
    region: regionOrAll(source.mock.region),
    type: inList(source.mock.type, QUESTION_TYPES, 'all'),
    answers: questionResponses(source.mock.answers, mockIds),
    startedAt,
    submittedAt: Number.isSafeInteger(source.mock.submittedAt) && source.mock.submittedAt >= startedAt ? source.mock.submittedAt : null,
  } : null;
  const retryIds = knownIds(source.retry?.ids, QUESTION_BY_ID);
  const score = Number.isInteger(source.lastMockScore) && source.lastMockScore >= 0 && source.lastMockScore <= 100
    ? source.lastMockScore : null;
  return {
    module: inList(source.module, MODULES, 'drill'),
    guide: {
      query: typeof source.guide?.query === 'string' ? source.guide.query.slice(0, 100) : '',
      layer: inList(source.guide?.layer, Object.keys(LAYER_LABELS), 'all'),
      region: guideRegion,
      lesson: guideLesson,
      unmastered: source.guide?.unmastered === true,
      comparison: source.guide?.comparison === true,
      schematic: inList(source.guide?.schematic, REGIONS, 'neck'),
    },
    mastered: knownIds(source.mastered, guideCardById),
    stationRegion: regionOrAll(source.stationRegion),
    currentStation: STATION_IDS.has(source.currentStation) ? source.currentStation : null,
    stations,
    examMode: inList(source.examMode, ['chapter', 'wrong'], 'chapter'),
    chapterFilters: { region: regionOrAll(source.chapterFilters?.region), type: inList(source.chapterFilters?.type, QUESTION_TYPES, 'all') },
    mockFilters: {
      region: regionOrAll(source.mockFilters?.region),
      type: inList(source.mockFilters?.type, QUESTION_TYPES, 'all'),
      count: inList(source.mockFilters?.count, ['8', '12', '16', 'all'], '12'),
    },
    chapter: questionResponses(source.chapter),
    retry: { ids: retryIds, answers: questionResponses(source.retry?.answers, retryIds) },
    mock,
    wrong: knownIds(source.wrong, QUESTION_BY_ID),
    lastMockScore: score,
  };
}

function loadState() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return normalizeState(null);
  }
}

let state = loadState();

function saveState() {
  let message = '进度保存在当前浏览器';
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    message = '当前浏览器无法保存，可下载备份';
  }
  if (byId('save-status').textContent !== message) byId('save-status').textContent = message;
}

function moduleFromHash() {
  return inList(window.location.hash.slice(1), MODULES, null);
}

function renderModule() {
  for (const module of MODULES) byId(`module-${module}`).hidden = module !== state.module;
  for (const link of document.querySelectorAll('[data-module]')) {
    if (link.dataset.module === state.module) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (state.module === 'guide') renderGuide();
  if (state.module === 'drill') renderDrill();
  if (state.module === 'stations') renderStations();
  if (state.module === 'exam') renderExam();
  renderProgress();
}

function showModule(module, focus = false) {
  state.module = module;
  if (moduleFromHash() !== module) history.pushState(null, '', `#${module}`);
  renderModule();
  saveState();
  if (focus) {
    byId('workspace').scrollIntoView({ block: 'start' });
    byId('workspace').focus({ preventScroll: true });
  }
}

function renderProgress() {
  byId('progress-guide').textContent = `${state.mastered.length} / ${guideCards.length}`;
  const stationCorrect = STATIONS.filter(station => state.stations[station.id]?.revealed
    && state.stations[station.id].pick === station.answerIndex).length;
  byId('progress-stations').textContent = `${stationCorrect} / ${STATIONS.length}`;
  const pending = state.mock?.submittedAt && mockSummary().pendingShort;
  byId('progress-mock').textContent = pending ? '待简答自评' : state.lastMockScore === null ? '—' : `${state.lastMockScore}%`;
  byId('progress-wrong').textContent = String(state.wrong.length);
  const worked = state.mastered.length || Object.keys(state.stations).length || state.chapter.cursor;
  byId('resume-button').textContent = worked ? '继续复习' : '开始复习';
}

function regionPills(action, selected) {
  return [['all', '全部'], ...REGIONS.map(region => [region, REGION_NAMES[region]])].map(([id, name]) =>
    `<button type="button" class="pill" data-action="${action}" data-value="${id}" aria-pressed="${selected === id}">${name}</button>`
  ).join('');
}

function regionOptions() {
  return `<option value="all">全部分区</option>${REGIONS.map(region => `<option value="${region}">${REGION_NAMES[region]}</option>`).join('')}`;
}

function label(text, variant = '') {
  return `<span class="label ${variant}">${escapeHtml(text)}</span>`;
}

function sources(text, title = '课程出处') {
  return `<details class="source"><summary>${title}</summary><p>${escapeHtml(text)}</p></details>`;
}

function normalizeSearch(text) {
  return text.normalize('NFKC').toLowerCase().replace(/\b(aa?|nn?|vv?|mm?)\.(?=$|[\s),;，）])/gu, (_, abbreviation) => ENGLISH_TERMS[abbreviation]);
}

function matchesSearch(terms, fields) {
  const searchable = normalizeSearch(fields.join(' '));
  return terms.every(term => searchable.includes(term));
}

function renderLessonPills(lessons, selected, comparison) {
  const container = byId('guide-lessons');
  if (!container) return;
  container.hidden = comparison || !lessons.length;
  if (container.hidden) return;
  container.innerHTML = `
    <span class="guide-lesson-caption">课表小分区</span>
    <div class="pills">
      ${lessons.map(lesson => `
        <button type="button" class="pill" data-action="guide-lesson" data-value="${escapeHtml(lesson.id)}"
          aria-controls="guide-results" aria-pressed="${selected === lesson.id}">${escapeHtml(lesson.title)}</button>`).join('')}
      <button type="button" class="pill" data-action="guide-lesson" data-value="all" aria-controls="guide-results" aria-pressed="${selected === 'all'}">本区全部</button>
    </div>`;
}

function lessonFigure(figure) {
  const marks = (figure.marks ?? []).filter(mark => Number.isFinite(mark.x) && mark.x >= 0 && mark.x <= 100
    && Number.isFinite(mark.y) && mark.y >= 0 && mark.y <= 100);
  const description = figure.alt ?? figure.title;
  const hasSourceLink = /^https:\/\//u.test(figure.href ?? '');
  return `
    <figure class="guide-figure">
      ${figure.src ? `
        <div class="guide-figure-board">
          <img src="${escapeHtml(figure.src)}" alt="${escapeHtml(description)}" loading="lazy" decoding="async">
          ${marks.map((mark, index) => `<span class="guide-figure-mark" aria-hidden="true"
            style="left: ${mark.x}%; top: ${mark.y}%">${index + 1}</span>`).join('')}
        </div>` : ''}
      <figcaption class="guide-figure-caption">
        <strong>${escapeHtml(figure.kind)} ｜ ${escapeHtml(figure.title)}</strong>
        ${figure.context ? `<p>${escapeHtml(figure.context)}</p>` : ''}
        ${marks.length ? `<ol class="guide-figure-labels">${marks.map(mark => `<li>${escapeHtml(mark.label)}</li>`).join('')}</ol>` : ''}
        ${figure.reference ? `<small>${escapeHtml(figure.reference)}</small>` : ''}
        ${hasSourceLink ? `<a href="${escapeHtml(figure.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(figure.credit || '查看图像出处')} ↗</a>`
          : figure.credit ? `<small>${escapeHtml(figure.credit)}</small>` : ''}
      </figcaption>
    </figure>`;
}

function renderGuide() {
  const filters = state.guide;
  const terms = normalizeSearch(filters.query).trim().split(/\s+/u).filter(Boolean);
  const included = item => filters.region === 'all' || item.region === filters.region;
  const lessons = guideLessons.filter(lesson => lesson.regions.includes(filters.region));
  const lesson = lessonById.get(filters.lesson);
  byId('guide-search').value = filters.query;
  byId('guide-layer').value = filters.layer;
  byId('guide-regions').innerHTML = regionPills('guide-region', filters.region);
  byId('guide-unmastered').setAttribute('aria-pressed', String(filters.unmastered));
  byId('guide-comparison').setAttribute('aria-pressed', String(filters.comparison));
  byId('guide-layout').hidden = filters.comparison;
  byId('guide-layout').classList.toggle('has-lesson', Boolean(lesson));
  renderLessonPills(lessons, filters.lesson, filters.comparison);

  if (!filters.comparison) {
    const layers = Object.keys(LAYER_LABELS).filter(layer => filters.layer === 'all' || layer === filters.layer);
    const awaitingLesson = lessons.length && !filters.lesson && !terms.length && filters.layer === 'all' && !filters.unmastered;
    const candidates = lesson ? lesson.cardIds.map(id => guideCardById.get(id)).filter(Boolean) : guideCards;
    const cards = candidates.filter(card => included(card)
      && (!filters.unmastered || !state.mastered.includes(card.id))
      && matchesSearch(terms, [card.title, card.en, ...card.terms, ...layers.map(layer => card[layer]), ...(lessonTitlesByCard.get(card.id) ?? [])]));
    const figures = (guideFigures[lesson?.id] ?? []).filter(figure => !figure.regions || figure.regions.includes(filters.region));
    const lessonFigures = figures.filter(figure => !figure.cardIds?.length);
    const lessonIntro = lesson && (lesson.note || lesson.video || lessonFigures.length) ? `
      <section class="panel guide-lesson-intro">
        ${lesson.note ? `<p class="muted">${escapeHtml(lesson.note)}</p>` : ''}
        ${lesson.video ? `<p class="muted">课程视频文件 · ${escapeHtml(lesson.video)}</p>` : ''}
        ${lessonFigures.length ? `<details class="guide-figures"><summary>图谱与实物标注 · ${lessonFigures.length} 项</summary>${lessonFigures.map(lessonFigure).join('')}</details>` : ''}
      </section>` : '';
    byId('guide-count').textContent = awaitingLesson ? `${REGION_NAMES[filters.region]} · 课表速查`
      : `${lesson?.title ?? '知识卡'} · ${cards.length} 张`;
    const cardContent = cards.length
      ? cards.map(card => guideCard(card, layers, figures.filter(figure => figure.cardIds?.includes(card.id)))).join('')
      : `<div class="panel empty"><strong>没有符合条件的知识卡</strong><button type="button" class="button button-secondary" data-action="clear-guide">清除筛选</button></div>`;
    byId('guide-results').innerHTML = awaitingLesson ? '<p class="panel muted">选择上方的小分区，查看对应的知识卡和配图。</p>'
      : lessonIntro + cardContent;
    if (byId('schematic-select').value !== filters.schematic || !byId('schematic-svg').firstElementChild) renderSchematic();
  }

  const comparisons = COMPARISONS.filter(item => included(item)
    && matchesSearch(terms, [item.title, ...item.headers, ...item.rows.flat()]));
  byId('comparison-count').textContent = `易混对比 · ${comparisons.length} 组`;
  byId('comparison-results').innerHTML = comparisons.length ? comparisons.map(item => `
    <article class="panel card">
      ${label(REGION_NAMES[item.region])}<h3 class="card-title">${escapeHtml(item.title)}</h3>
      <div class="table-scroll" tabindex="0" aria-label="${escapeHtml(item.title)}">
        <table>
          <thead><tr>${item.headers.map(text => `<th scope="col">${escapeHtml(text)}</th>`).join('')}</tr></thead>
          <tbody>${item.rows.map(row => `<tr>${row.map((text, index) => index === 0
            ? `<th scope="row">${escapeHtml(text)}</th>` : `<td>${escapeHtml(text)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      ${sources(item.source)}
    </article>`).join('') : `<p class="panel muted">当前筛选下没有匹配的易混对比。</p>`;
}

function guideCard(card, layers, figures = []) {
  const mastered = state.mastered.includes(card.id);
  return `
    <article class="panel card ${mastered ? 'is-mastered' : ''}">
      <div class="card-heading">
        <div>
          <div class="labels">${label(REGION_NAMES[card.region])}${mastered ? label('已掌握', 'good') : ''}</div>
          <h3 class="card-title">${escapeHtml(card.title)}</h3>
          <p class="muted" lang="en">${escapeHtml(card.en)}</p>
        </div>
        <button type="button" class="button button-secondary" data-action="master-card" data-value="${card.id}" aria-pressed="${mastered}">
          ${mastered ? '取消掌握标记' : '标为已掌握'}
        </button>
      </div>
      <div class="terms">${card.terms.map(term => `<span class="term">${escapeHtml(term)}</span>`).join('')}</div>
      <div class="layers">${layers.map(layer => `<div class="layer"><strong>${LAYER_LABELS[layer].slice(1, -1)}</strong><p>${escapeHtml(card[layer])}</p></div>`).join('')}</div>
      ${figures.length ? `<details class="guide-figures"><summary>配图与标注 · ${figures.length} 张</summary>${figures.map(lessonFigure).join('')}</details>` : ''}
      ${sources(card.source)}
    </article>`;
}

function renderSchematic() {
  const region = state.guide.schematic;
  const scheme = SCHEMATICS[region];
  byId('schematic-select').value = region;
  byId('schematic-title').textContent = scheme.title;
  byId('schematic-svg').innerHTML = scheme.svg;
  byId('schematic-hotspots').innerHTML = scheme.hotspots.map((point, index) =>
    `<button type="button" class="pill" data-action="hotspot" data-value="${index}" aria-pressed="${index === 0}">${escapeHtml(point.name)}</button>`
  ).join('');
  showHotspot(0);
}

function showHotspot(index) {
  const point = SCHEMATICS[state.guide.schematic].hotspots[index];
  byId('schematic-detail').innerHTML = `<strong>${escapeHtml(point.name)}</strong><p>${escapeHtml(point.desc)}</p>`;
  for (const button of byId('schematic-hotspots').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.value) === index));
  }
}

function currentStations() {
  return STATIONS.filter(station => state.stationRegion === 'all' || station.region === state.stationRegion);
}

function atlasReferences(station) {
  return `<div class="source"><strong>图谱定位 · 分卷 PDF 页码</strong><ul>${STATION_ATLAS[station.id].map(([file, page, figure]) =>
    `<li>${file} · 第 ${page} 页<br><small>${figure}</small></li>`).join('')}</ul></div>`;
}

function choicesMarkup(options, picked, correct, action, reviewed, locked = reviewed) {
  return `<div class="options" role="group" aria-label="备选答案">${options.map((choice, index) => {
    const selected = picked === index;
    const variant = reviewed ? index === correct ? 'correct' : selected ? 'wrong' : '' : '';
    const status = reviewed ? index === correct ? '正确答案' : selected ? '你的选择' : '' : '';
    return `<button type="button" class="option ${variant}" data-action="${action}" data-value="${index}" aria-pressed="${selected}" ${locked ? 'disabled' : ''}>
      <b aria-hidden="true">${String.fromCharCode(65 + index)}.</b>
      <span>${escapeHtml(choice.replace(/^[A-E]\.\s+/u, ''))}${status ? `<span class="option-state">${status}</span>` : ''}</span>
    </button>`;
  }).join('')}</div>`;
}

function pager(items, index, action) {
  const previous = items[index - 1]?.id;
  const next = items[index + 1]?.id;
  return `<div class="pager"><button type="button" class="button button-secondary" data-action="${action}" data-value="${previous ?? ''}" ${previous ? '' : 'disabled'}>上一题</button>
    <span class="muted">${index + 1} / ${items.length}</span>
    <button type="button" class="button button-secondary" data-action="${action}" data-value="${next ?? ''}" ${next ? '' : 'disabled'}>下一题</button></div>`;
}

function indexPanel(items, currentId, action, title, summary, statusFor) {
  return `<aside class="panel question-index" aria-label="${title}"><h2>${title}</h2><p class="muted">${summary}</p>
    <div class="index-grid">${items.map((item, index) => {
      const status = statusFor(item);
      return `<button type="button" class="index-button ${status.variant}" data-action="${action}" data-value="${item.id}"
        ${currentId === item.id ? 'aria-current="step"' : ''} aria-label="${title} ${index + 1}，${status.name}">${index + 1}</button>`;
    }).join('')}</div></aside>`;
}

function stationAnswerFigure(station) {
  const plate = STATION_FIGURES[station.id];
  if (!plate) return '';
  const kind = plate.media === 'photo' ? '实物标本' : '图谱模式图';
  const [x, y] = plate.marker;
  return `<figure class="station-figure">
    <div class="drill-board"${plate.figureWidth ? ` style="--figure-width:${plate.figureWidth}px"` : ''}>
      <img src="${escapeHtml(plate.image)}"${plate.imageWidth && plate.imageHeight ? ` width="${plate.imageWidth}" height="${plate.imageHeight}"` : ''} alt="${escapeHtml(`${kind}，标记处为${station.answerBilingual}`)}" decoding="async">
      <span class="station-pin" aria-hidden="true" style="left:${x}%;top:${y}%"></span>
    </div>
    <figcaption><strong>${escapeHtml(`${kind} · ${station.answerBilingual}`)}</strong>
      ${plate.context ? `<span>${escapeHtml(plate.context)}</span>` : ''}
      <small>${escapeHtml(plate.source)}</small></figcaption>
  </figure>`;
}

function renderStations() {
  const list = currentStations();
  const position = Math.max(0, list.findIndex(item => item.id === state.currentStation));
  const station = list[position];
  state.currentStation = station.id;
  const record = state.stations[station.id] ?? { showOptions: false, pick: null, revealed: false };
  const correct = record.pick === station.answerIndex;
  const status = !record.revealed ? '' : record.pick === null ? label('已查看', 'pending') : label(correct ? '识别正确' : '识别错误', correct ? 'good' : 'bad');
  const revealed = record.revealed ? `
    <div class="result ${record.pick === null ? 'neutral' : correct ? '' : 'bad'}">
      <h3>${escapeHtml(station.answerBilingual)}</h3>
      ${stationAnswerFigure(station)}
      <p><strong>辨认依据</strong> ${escapeHtml(station.basis)}</p>
      <p><strong>易混点</strong> ${escapeHtml(station.traps)}</p>
      ${atlasReferences(station)}
      ${sources(station.source)}
    </div>` : '';
  byId('station-regions').innerHTML = regionPills('station-region', state.stationRegion);
  byId('station-work').innerHTML = `
    <article class="panel card activity-card">
      <div class="labels">${label(REGION_NAMES[station.region])}${status}</div>
      <h3 tabindex="-1" id="station-heading">${escapeHtml(station.title)}</h3>
      <p class="note"><strong>观察方向</strong> ${escapeHtml(station.orientation)}</p>
      <div><strong>定位线索</strong><ul>${station.clues.map(clue => `<li>${escapeHtml(clue)}</li>`).join('')}</ul></div>
      <details class="note" ${record.revealed ? 'open' : ''}><summary>加一条提示</summary><p>${escapeHtml(station.pinLabel)}</p></details>
      ${record.showOptions || record.revealed ? choicesMarkup(station.options, record.pick, station.answerIndex, 'station-choice', record.revealed) : ''}
      ${revealed}
      <div class="actions">
        ${record.revealed ? `<button type="button" class="button button-secondary" data-action="station-reset">重练本站</button>` : `
          ${record.showOptions
            ? `<button type="button" class="button" data-action="station-reveal" ${record.pick === null ? 'disabled' : ''}>确认并查看解析</button>`
            : `<button type="button" class="button" data-action="station-options">显示选项</button>`}
          <button type="button" class="button button-quiet" data-action="station-skip">直接看答案</button>`}
      </div>
      ${pager(list, position, 'station-jump')}
    </article>
    ${indexPanel(list, station.id, 'station-jump', '考站导航', `${list.filter(item => state.stations[item.id]?.revealed).length} / ${list.length} 站已查看`, item => {
      const response = state.stations[item.id];
      if (!response?.revealed) return { variant: '', name: '待答' };
      if (response.pick === null) return { variant: 'done', name: '已查看' };
      return response.pick === item.answerIndex ? { variant: 'mark-correct', name: '答对' } : { variant: 'mark-wrong', name: '答错' };
    })}`;
}

function filteredQuestions({ region, type }) {
  return QUESTIONS.filter(question => (region === 'all' || question.region === region)
    && (type === 'all' || question.type === type));
}

function byQuestionIds(ids) {
  return ids.map(id => QUESTION_BY_ID.get(id));
}

function currentExam() {
  if (state.examMode === 'mock') return state.mock ? { items: byQuestionIds(state.mock.ids), responses: state.mock.answers } : null;
  if (state.examMode === 'wrong') return { items: byQuestionIds(state.retry.ids), responses: state.retry.answers };
  return { items: filteredQuestions(state.chapterFilters), responses: state.chapter };
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function generateMock() {
  const filters = state.mockFilters;
  const pool = filteredQuestions(filters);
  if (!pool.length) return;
  if (state.mock && (!state.mock.submittedAt || mockSummary().pendingShort)
    && !window.confirm('新开一卷会覆盖当前模考和它的草稿。确定新开一卷？')) return;

  const limit = filters.count === 'all' ? pool.length : Math.min(pool.length, Number(filters.count));
  const groups = shuffle(REGIONS.map(region => shuffle(pool.filter(question => question.region === region))));
  const chosen = [];
  while (chosen.length < limit) {
    for (const group of groups) {
      if (group.length && chosen.length < limit) chosen.push(group.pop());
    }
  }
  const ids = shuffle(chosen).map(question => question.id);
  state.mock = { ids, region: filters.region, type: filters.type, answers: questionResponses({}, ids), startedAt: Date.now(), submittedAt: null };
  renderExam();
  renderProgress();
  saveState();
  focusActivity('question-heading');
}

function startRetry() {
  const ids = [...state.wrong];
  state.retry = { ids, answers: questionResponses({}, ids) };
  state.examMode = 'wrong';
  showModule('exam', true);
}

function markWrong(id, wrong) {
  if (wrong && !state.wrong.includes(id)) state.wrong.push(id);
  if (!wrong) state.wrong = state.wrong.filter(item => item !== id);
}

function inputFinished(question, responses) {
  return question.type === 'Short' ? Boolean(responses.drafts[question.id]?.trim())
    || responses.scores[question.id] !== undefined : responses.choices[question.id] !== undefined;
}

function questionStatus(question, responses, reviewAllowed) {
  const completed = inputFinished(question, responses);
  if (!reviewAllowed) return completed ? { variant: 'done', name: '已作答' } : { variant: '', name: '待答' };
  if (question.type === 'Short') {
    const mark = responses.scores[question.id];
    if (mark === undefined) return completed ? { variant: 'done', name: '待自评' } : { variant: '', name: '待答' };
    return mark === 2 ? { variant: 'mark-correct', name: '满分' } : { variant: 'mark-wrong', name: '待巩固' };
  }
  if (!completed && state.examMode !== 'mock') return { variant: '', name: '待答' };
  if (!completed) return { variant: 'mark-wrong', name: '未作答' };
  return responses.choices[question.id] === question.answer
    ? { variant: 'mark-correct', name: '答对' }
    : { variant: 'mark-wrong', name: '答错' };
}

function mockSummary() {
  const answers = state.mock.answers;
  const regions = Object.fromEntries(REGIONS.map(region => [region, { earned: 0, graded: 0, pending: 0 }]));
  let earned = 0;
  let graded = 0;
  let pendingShort = 0;
  let correctObjective = 0;
  let totalObjective = 0;
  for (const question of byQuestionIds(state.mock.ids)) {
    const stats = regions[question.region];
    let points;
    if (question.type === 'Short') {
      points = answers.scores[question.id];
      if (points === undefined) {
        pendingShort++;
        stats.pending++;
        continue;
      }
    } else {
      points = answers.choices[question.id] === question.answer ? 2 : 0;
      totalObjective++;
      if (points === 2) correctObjective++;
    }
    earned += points;
    graded += 2;
    stats.earned += points;
    stats.graded += 2;
  }
  return { earned, graded, pendingShort, correctObjective, totalObjective, regions };
}

function recordMockScore() {
  const result = mockSummary();
  state.lastMockScore = result.pendingShort ? null : Math.round(100 * result.earned / result.graded);
}

function submitMock() {
  if (state.examMode !== 'mock' || !state.mock || state.mock.submittedAt) return;
  const objective = byQuestionIds(state.mock.ids).filter(question => question.type !== 'Short');
  const unanswered = objective.filter(question => state.mock.answers.choices[question.id] === undefined).length;
  if (unanswered && !window.confirm(`还有 ${unanswered} 道客观题未作答，交卷后按 0 分计。确定交卷？`)) return;
  state.mock.submittedAt = Math.max(Date.now(), state.mock.startedAt);
  for (const question of objective) {
    if (state.mock.answers.choices[question.id] !== question.answer) markWrong(question.id, true);
  }
  recordMockScore();
  renderExam();
  renderProgress();
  saveState();
  focusActivity('mock-results-title');
}

function formatElapsed() {
  if (!state.mock) return '';
  const seconds = Math.max(0, Math.floor(((state.mock.submittedAt ?? Date.now()) - state.mock.startedAt) / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function renderMockResults() {
  const result = mockSummary();
  const rows = Object.entries(result.regions).filter(([, stats]) => stats.graded || stats.pending);
  const pending = result.pendingShort ? `${result.pendingShort} 道简答待自评` : `总分 ${result.earned} / ${result.graded} · ${state.lastMockScore}%`;
  const firstPending = byQuestionIds(state.mock.ids).find(question => question.type === 'Short' && state.mock.answers.scores[question.id] === undefined);
  return `<section class="panel result neutral">
    <div class="exam-banner">
      <div>
        <h2 id="mock-results-title" tabindex="-1">模考结果</h2>
        <p class="muted">${result.totalObjective ? `客观题答对 ${result.correctObjective} / ${result.totalObjective} · ` : ''}${pending} · 用时 ${formatElapsed()}</p>
      </div>
      <div class="actions">
        ${firstPending ? `<button type="button" class="button" data-action="exam-jump" data-value="${firstPending.id}">开始简答自评</button>` : ''}
        <button type="button" class="button button-secondary" data-action="start-retry">错题重做 (${state.wrong.length})</button>
      </div>
    </div>
    <div class="score-rows">${rows.map(([region, stats]) => `
      <div class="score-row">
        <strong>${REGION_NAMES[region]}</strong>
        ${stats.graded ? `<progress aria-label="${REGION_NAMES[region]}已评分的得分" max="${stats.graded}" value="${stats.earned}"></progress>` : '<span></span>'}
        <span>${stats.graded ? `${stats.earned}/${stats.graded} 分` : ''}${stats.pending ? ` · ${stats.pending} 题待评` : ''}</span>
      </div>`).join('')}</div>
  </section>`;
}

function currentQuestion(session) {
  return session.items.find(item => item.id === session.responses.cursor) ?? session.items[0];
}

function renderExam() {
  const mockMode = state.examMode === 'mock';
  const retryMode = state.examMode === 'wrong';
  const filters = mockMode ? state.mockFilters : state.chapterFilters;
  const poolSize = filteredQuestions(filters).length;
  byId('exam-mode').value = state.examMode;
  byId('exam-region-field').hidden = retryMode;
  byId('exam-type-field').hidden = retryMode;
  byId('exam-count-field').hidden = !mockMode;
  byId('exam-region').value = filters.region;
  byId('exam-type').value = filters.type;

  if (mockMode) {
    const limits = ['8', '12', '16', 'all'].filter(value => value === 'all' || Number(value) <= poolSize);
    const count = limits.includes(filters.count) ? filters.count : 'all';
    byId('exam-count').innerHTML = limits.map(value =>
      `<option value="${value}">${value === 'all' ? `全部 ${poolSize} 题` : `${value} 题`}</option>`
    ).join('');
    byId('exam-count').value = count;
  }

  const session = currentExam();
  const total = session?.items.length ?? 0;
  const done = session?.items.filter(question => inputFinished(question, session.responses)).length ?? 0;
  const submitted = mockMode && Boolean(state.mock?.submittedAt);
  const feedback = byId('exam-feedback');
  if (mockMode) {
    const configuration = state.mock
      ? `本卷 ${REGION_NAMES[state.mock.region] ?? '全部分区'} · ${typeLabel(state.mock.type)} · ${total} 题`
      : `当前筛选共 ${poolSize} 道备选题`;
    feedback.innerHTML = `
      <div class="panel exam-banner">
        <div>
          <h2>${state.mock ? submitted ? '本卷已交卷' : '模考进行中' : '开始一套模考'}</h2>
          <p class="muted">${configuration}${state.mock && !submitted ? ` · 已作答 <span id="mock-answered">${done}/${total}</span>` : ''}</p>
        </div>
        <div class="actions">
          ${state.mock && !submitted ? `<span class="label" id="mock-timer">用时 ${formatElapsed()}</span><button type="button" class="button" data-action="submit-mock">提交模考</button>` : ''}
          <button type="button" class="button ${state.mock && !submitted ? 'button-secondary' : ''}" data-action="generate-mock" ${poolSize ? '' : 'disabled'}>${state.mock ? '新开一卷' : '生成模考'}</button>
        </div>
      </div>
      ${submitted ? renderMockResults() : ''}`;
  } else if (retryMode) {
    feedback.innerHTML = `<div class="panel exam-banner"><div><h2>错题重做</h2>
      <p class="muted">本轮 ${total} 题 · 错题本剩余 ${state.wrong.length} 题</p></div>
      <button type="button" class="button button-secondary" data-action="start-retry" ${state.wrong.length ? '' : 'disabled'}>按当前错题开始新一轮</button></div>`;
  } else {
    feedback.innerHTML = '';
  }

  const work = byId('exam-work');
  if (!total) {
    work.innerHTML = mockMode ? '' : `<div class="panel empty"><h2>${retryMode ? '本轮没有错题' : '当前筛选下没有题目'}</h2>
      <p class="muted">${retryMode ? '章节练习或模考中答错的题会进入错题本。' : '可更换分区或题型。'}</p>
      ${retryMode ? '<button type="button" class="button" data-action="chapter-mode">去章节练习</button>' : ''}</div>`;
    return;
  }
  const question = currentQuestion(session);
  session.responses.cursor = question.id;
  const reviewAllowed = !mockMode || submitted;
  const index = session.items.indexOf(question);
  work.innerHTML = `
    <article class="panel card activity-card">
      <div class="labels">${label(`第 ${index + 1} 题`)}${label(REGION_NAMES[question.region])}${label(typeLabel(question.type))}</div>
      ${question.context ? `<p class="note">${escapeHtml(question.context)}</p>` : ''}
      <h3 tabindex="-1" id="question-heading">${escapeHtml(question.stem.replace(/^(?:【简答自评 · [^】]+】|\[B1型配伍题\]\s*|\[标本定位\]\s*|第[12]问[：:]\s*)/u, ''))}</h3>
      ${question.type === 'Short' ? shortQuestion(question, session.responses, mockMode, submitted) : objectiveQuestion(question, session.responses, reviewAllowed)}
      ${pager(session.items, index, 'exam-jump')}
    </article>
    ${indexPanel(session.items, question.id, 'exam-jump', '题目导航', `已作答 ${done} / ${total}`, item => questionStatus(item, session.responses, reviewAllowed))}`;
}

function typeLabel(type) {
  return QUESTION_LABELS[type] ?? (type === 'all' ? '全部题型' : `${type} 型`);
}

function objectiveQuestion(question, responses, reviewAllowed) {
  const picked = responses.choices[question.id];
  const result = reviewAllowed && (state.examMode === 'mock' || picked !== undefined);
  const correct = picked === question.answer;
  const heading = picked === undefined ? '未作答' : correct ? '回答正确' : '回答错误';
  return `
    ${choicesMarkup(question.options, picked, question.answer, 'exam-choice', result)}
    ${result ? `<div class="result ${correct ? '' : 'bad'}">
      <strong>${heading}</strong><p>${escapeHtml(question.explanation)}</p>
      <p class="muted">${escapeHtml(question.enTerm)}</p>${sources(question.source)}
    </div>` : ''}
    ${result && state.examMode !== 'mock' ? '<div><button type="button" class="button button-secondary" data-action="retry-question">再答一次</button></div>' : ''}`;
}

function shortQuestion(question, responses, mockMode, submitted) {
  const revealed = mockMode ? submitted : responses.revealed[question.id];
  const score = responses.scores[question.id];
  return `
    <label class="field" for="short-draft">简答草稿
      <textarea id="short-draft" maxlength="3000" placeholder="写下自己的答案或关键词" ${submitted ? 'readonly' : ''}>${escapeHtml(responses.drafts[question.id] ?? '')}</textarea>
    </label>
    ${!revealed ? mockMode ? '<p class="muted">交卷后查看采分点并自评。</p>' :
      '<div><button type="button" class="button" data-action="show-rubric">查看采分点</button></div>' : `
      <div class="result neutral">
        <strong>参考采分点</strong>
        <ul>${question.rubricPoints.map(point => `<li>${escapeHtml(point.replace(/^[1-9]\.[ \t]{0,}/u, ''))}</li>`).join('')}</ul>
        <p class="muted">${escapeHtml(question.enTerm)}</p>
        ${sources(question.source)}
      </div>
      <div class="pills" role="group" aria-label="简答自评分数">${[[2, '2 分 · 完整'], [1, '1 分 · 有遗漏'], [0, '0 分 · 待掌握']].map(([points, caption]) =>
        `<button type="button" class="pill" data-action="mark-short" data-value="${points}" aria-pressed="${score === points}">${caption}</button>`
      ).join('')}</div>`}`;
}

function focusActivity(id) {
  byId(id)?.focus();
}

function focusAction(action, value) {
  const button = [...document.querySelectorAll(`[data-action="${action}"]`)].find(item => item.dataset.value === value);
  button?.focus({ preventScroll: true });
}

function actOnQuestion(action, value) {
  const session = currentExam();
  if (!session?.items.length) return;
  const { responses } = session;
  const question = currentQuestion(session);
  const id = question.id;
  const mock = state.examMode === 'mock';
  const retry = state.examMode === 'wrong';
  if (action === 'exam-jump') {
    if (!session.items.some(item => item.id === value)) return;
    responses.cursor = value;
  } else if (action === 'exam-choice' && (!mock || !state.mock.submittedAt)) {
    responses.choices[id] = Number(value);
    if (!mock) {
      const correct = question.answer === Number(value);
      if (!correct || retry) markWrong(id, !correct);
    }
  } else if (action === 'retry-question' && !mock) {
    delete responses.choices[id];
  } else if (action === 'show-rubric' && !mock) {
    responses.revealed[id] = true;
  } else if (action === 'mark-short' && (!mock || state.mock.submittedAt)) {
    const score = Number(value);
    responses.scores[id] = score;
    if (score < 2 || retry || mock) markWrong(id, score < 2);
    if (mock) recordMockScore();
  }
  renderExam();
  renderProgress();
  saveState();
  if (action === 'exam-jump' || action === 'retry-question') focusActivity('question-heading');
  if (action === 'exam-choice' && mock) focusAction(action, value);
  if (action === 'exam-choice' && !mock) byId('exam-work').querySelector('[data-action="retry-question"]')?.focus({ preventScroll: true });
  if (action === 'show-rubric') byId('exam-work').querySelector('[data-action="mark-short"]')?.focus({ preventScroll: true });
  if (action === 'mark-short') focusAction(action, value);
}

function actOnStation(action, value) {
  if (action === 'station-region') {
    state.stationRegion = value;
  } else if (action === 'station-jump') {
    state.currentStation = value;
  } else {
    const id = state.currentStation;
    const record = state.stations[id] ?? { showOptions: false, pick: null, revealed: false };
    if (action === 'station-reset') delete state.stations[id];
    else {
      state.stations[id] = record;
      if (action === 'station-options') record.showOptions = true;
      if (action === 'station-choice') record.pick = Number(value);
      if (action === 'station-reveal') record.revealed = true;
      if (action === 'station-skip') {
        record.pick = null;
        record.revealed = true;
      }
    }
  }
  renderStations();
  renderProgress();
  saveState();
  if (action === 'station-jump' || action === 'station-reset') focusActivity('station-heading');
  if (action === 'station-choice' || action === 'station-region') focusAction(action, value);
  if (action === 'station-options') focusAction('station-choice', '0');
  if (action === 'station-reveal' || action === 'station-skip') byId('station-work').querySelector('[data-action="station-reset"]')?.focus({ preventScroll: true });
}

function actOnGuide(action, value) {
  if (action === 'guide-region') {
    if (state.guide.region !== value) state.guide.lesson = null;
    state.guide.region = value;
    if (value !== 'all') state.guide.schematic = value;
  } else if (action === 'guide-lesson') {
    if (value !== 'all' && !lessonById.get(value)?.regions.includes(state.guide.region)) return;
    state.guide.lesson = value;
  } else if (action === 'guide-unmastered') {
    state.guide.unmastered = !state.guide.unmastered;
    if (state.guide.unmastered) state.guide.comparison = false;
  } else if (action === 'guide-comparison') {
    state.guide.comparison = !state.guide.comparison;
    if (state.guide.comparison) state.guide.unmastered = false;
  } else if (action === 'clear-guide') {
    Object.assign(state.guide, { query: '', region: 'all', lesson: null, layer: 'all', unmastered: false, comparison: false });
  } else if (action === 'master-card') {
    state.mastered = state.mastered.includes(value) ? state.mastered.filter(id => id !== value) : [...state.mastered, value];
  }
  renderGuide();
  renderProgress();
  saveState();
  if (value) focusAction(action, value);
  if (action === 'clear-guide') byId('guide-search').focus();
}

function download(filename, contents, mediaType) {
  const url = URL.createObjectURL(new Blob([contents], { type: mediaType }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportReport() {
  const lines = [
    '局部解剖学期末复习 · 错题与进度',
    `已掌握 ${state.mastered.length} / ${guideCards.length} 张知识卡`,
    `最近模考 ${state.lastMockScore === null ? '暂无完整成绩' : `${state.lastMockScore}%`}`,
    '',
    `待重做 ${state.wrong.length} 题`,
    ...byQuestionIds(state.wrong).map((question, index) =>
      `${index + 1}. ${REGION_NAMES[question.region]} · ${typeLabel(question.type)}\n${question.stem}\n${question.source}\n`),
  ];
  download('局部解剖学-错题与进度.txt', lines.join('\n'), 'text/plain;charset=utf-8');
}

async function importBackup(event) {
  const file = event.currentTarget.files[0];
  event.currentTarget.value = '';
  if (!file) return;
  const feedback = byId('backup-feedback');
  try {
    if (file.size > 512_000) throw new Error('size');
    const backup = JSON.parse(await file.text());
    if (backup.format !== STORAGE_KEY || !isRecord(backup.progress)) throw new Error('format');
    if (!window.confirm('用该备份替换当前浏览器里的复习记录？')) return;
    state = normalizeState(backup.progress);
    if (state.mock?.submittedAt) recordMockScore();
    showModule(state.module);
    feedback.textContent = '备份已导入。';
  } catch {
    feedback.textContent = '无法读取这份备份，请选择本复习工具导出的 JSON。';
  }
}

function handleClick(event) {
  const module = event.target.closest('[data-module]');
  if (module && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    showModule(module.dataset.module, true);
    return;
  }
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const { action, value } = button.dataset;
  if (action.startsWith('station-')) return actOnStation(action, value);
  if (action.startsWith('guide-') || ['clear-guide', 'master-card'].includes(action)) return actOnGuide(action, value);
  if (action.startsWith('exam-') || ['retry-question', 'show-rubric', 'mark-short'].includes(action)) return actOnQuestion(action, value);

  switch (action) {
    case 'resume':
      showModule(state.module, true);
      break;
    case 'open-full-exam':
      if (!['lab', 'theory'].includes(value)) return;
      showModule('drill', true);
      byId('drill-mode').value = value;
      byId('drill-region').value = 'all';
      newDrillRound();
      break;
    case 'hotspot':
      showHotspot(Number(value));
      break;
    case 'generate-mock':
      generateMock();
      break;
    case 'submit-mock':
      submitMock();
      break;
    case 'start-retry':
      startRetry();
      break;
    case 'chapter-mode':
      state.examMode = 'chapter';
      showModule('exam', true);
      break;
    case 'open-progress':
      byId('backup-feedback').textContent = '';
      byId('progress-dialog').showModal();
      break;
    case 'export-backup':
      download('局部解剖学-复习进度.json', JSON.stringify({ format: STORAGE_KEY, progress: state }, null, 2), 'application/json');
      break;
    case 'export-report':
      exportReport();
      break;
    case 'import-backup':
      byId('backup-input').click();
      break;
    case 'reset-progress':
      if (window.confirm('清空当前浏览器中的全部复习记录？')) {
        state = normalizeState(null);
        byId('progress-dialog').close();
        showModule('guide', true);
      }
      break;
  }
}

function handleInput(event) {
  const { id, value } = event.target;
  if (id === 'guide-search') {
    state.guide.query = value;
    renderGuide();
  } else if (id === 'short-draft') {
    const session = currentExam();
    const question = currentQuestion(session);
    session.responses.drafts[question.id] = value;
    const done = session.items.filter(item => inputFinished(item, session.responses)).length;
    const navigation = byId('exam-work').querySelector('.question-index');
    navigation.querySelector('p').textContent = `已作答 ${done} / ${session.items.length}`;
    const summary = byId('mock-answered');
    if (summary) summary.textContent = `${done}/${session.items.length}`;
    const index = session.items.indexOf(question);
    const button = navigation.querySelectorAll('button')[index];
    const status = questionStatus(question, session.responses, state.examMode !== 'mock');
    button.className = `index-button ${status.variant}`;
    button.setAttribute('aria-label', `题目导航 ${index + 1}，${status.name}`);
  } else {
    return;
  }
  saveState();
}

function handleChange(event) {
  const { id, value } = event.target;
  if (id === 'guide-layer') {
    state.guide.layer = value;
    renderGuide();
  } else if (id === 'schematic-select') {
    state.guide.schematic = value;
    renderSchematic();
  } else if (id === 'exam-mode') {
    if (value === 'wrong') return startRetry();
    state.examMode = value;
    renderExam();
  } else if (['exam-region', 'exam-type', 'exam-count'].includes(id)) {
    const filters = state.examMode === 'mock' ? state.mockFilters : state.chapterFilters;
    filters[id.slice('exam-'.length)] = value;
    renderExam();
  } else {
    return;
  }
  saveState();
}

function initApp() {
  byId('exam-region').innerHTML = regionOptions();
  byId('schematic-select').innerHTML = REGIONS.map(region => `<option value="${region}">${REGION_NAMES[region]}</option>`).join('');
  if (matchMedia('(max-width: 840px)').matches) byId('schematic-panel').open = false;
  if (location.protocol !== 'file:' && location.pathname.startsWith('/study/anatomy')) byId('home-link').hidden = false;
  if (state.mock?.submittedAt) recordMockScore();
  state.module = moduleFromHash() ?? state.module;
  renderModule();
  saveState();
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  byId('backup-input').addEventListener('change', importBackup);
  const restoreModuleFromUrl = () => {
    const next = moduleFromHash();
    if (next && next !== state.module) {
      state.module = next;
      renderModule();
      saveState();
    }
  };
  window.addEventListener('hashchange', restoreModuleFromUrl);
  window.addEventListener('popstate', restoreModuleFromUrl);
  setInterval(() => {
    const timer = byId('mock-timer');
    if (timer) timer.textContent = `用时 ${formatElapsed()}`;
  }, 1000);
}

initApp();
