const DRILL_FORMAT = 'rosalind-anatomy-bank-v1';
const DIAGRAMS = {
  neck: {
    view: '颈部横断示意 · 图上为前，中央为气管及食管',
    items: [
      [112,122,'颈内静脉','颈总动脉','迷走神经','颈交感干','颈内静脉位于颈动脉鞘外侧。先辨内外侧，再找鞘内三件结构。'],
      [131,122,'颈总动脉','颈内静脉','椎动脉','颈外静脉','在此示意横断层面，颈总动脉位于鞘内侧。'],
      [121,137,'迷走神经','喉返神经','颈交感干','颈袢','迷走神经在颈动脉鞘内，常在动、静脉之间稍后方。'],
    ],
  },
  thorax: {
    view: '左纵隔面示意 · 图左为前，图右为后',
    items: [
      [159,171,'左膈神经','左迷走神经','左喉返神经','左交感干','以肺根为参照，膈神经从肺根前方下降，在心包与纵隔胸膜之间走行。'],
      [250,172,'左迷走神经','左膈神经','左喉返神经','左交感干','迷走神经从肺根后方通过，并向食管发出分支。'],
      [304,179,'食管','气管','上腔静脉','胸主动脉','沿纵隔后部识别食管。图中胸主动脉为它前方所见的红色管道。'],
    ],
  },
  abdomen: {
    view: '肝外胆道示意 · 图上为肝脏面',
    items: [
      [159,106,'胆囊管','肝总管','胆总管','肝固有动脉','先找胆囊颈，从胆囊颈走向肝总管的一段为胆囊管。'],
      [205,71,'肝总管','胆总管','胆囊管','肝门静脉','胆囊管汇入点的近肝侧是肝总管。'],
      [205,185,'胆总管','胆囊管','肝总管','肝固有动脉','从汇合点向十二指肠方向延续的是胆总管。'],
    ],
  },
  upper: {
    view: '肩胛后区示意 · 图右为肱骨外侧',
    items: [
      [155,103,'三边孔','四边孔','肱骨肌管','腋窝顶','用肱三头肌长头定界。上方两孔中，三边孔在长头的内侧，旋肩胛血管通过。'],
      [257,102,'四边孔','三边孔','肱骨肌管','肘管','四边孔位于长头与肱骨外科颈之间，腋神经与旋肱后血管由此出入。'],
      [304,201,'桡神经与肱深血管','腋神经与旋肱后血管','旋肩胛血管','正中神经与肱动脉','虚线表示向外下绕行肱骨后面的束。这里识别肱骨肌管内的桡神经与肱深血管。'],
    ],
  },
  lower: {
    view: '腹股沟韧带下方示意 · 图左为外侧，图右为内侧',
    items: [
      [115,118,'肌腔隙','血管腔隙','股管','收肌管','髂耻弓将韧带下方分区，肌腔隙在外侧，含髂腰肌及股神经。'],
      [230,126,'股动脉','股静脉','股管','股神经','股鞘三个间隙由外向内依次为动脉、静脉和股管。股神经位于鞘外。'],
      [318,126,'股管','股静脉','股动脉','肌腔隙','股管位于股静脉内侧，是股鞘的内侧间隙。股管上口为股环。'],
    ],
  },
};

const DRILL_CHAPTER = { neck: '第二章 颈部', thorax: '第三章 胸部', abdomen: '第四章 腹部', upper: '第七章 上肢', lower: '第八章 下肢' };
const DRILL_KINDS = new Map([
  ['paper','历年试卷'],['recalled','历年回忆题'],['exercise','资料原题 · 习题'],
  ['practice','仿真练习'],['image','实验图片'],['schematic','结构模式图'],
]);
const DRILL_ROUNDS = { lab: '实验全卷', theory: '理论全卷' };
let drillReady = false;
let importedDrill = [];
let drillRound;
let drillLoad = 0;

function diagramQuestions() {
  return Object.entries(DIAGRAMS).flatMap(([region, diagram]) =>
    diagram.items.map(([x,y,correct,o1,o2,o3,explanation], index) => ({
      id:`diagram-${region}-${index}`, region, type:'Specimen', kind:'schematic', diagram:region,
      stem:'图中标记点指向哪个结构？', options:[correct,o1,o2,o3], answer:0, explanation,
      marker:[x / 4.2,y / 2.6], source:`《局部解剖学（第10版）》${DRILL_CHAPTER[region]} · 站内模式图`,
    })));
}

function cleanDrillQuestion(raw, index) {
  if (!raw || !REGIONS.includes(raw.region)) return null;
  const cleanText = (value, size) => typeof value === 'string' ? value.trim().slice(0, size) : '';
  const stem = cleanText(raw.stem, 4500);
  const source = cleanText(raw.source, 1000);
  if (!stem || !source || !['paper','recalled','exercise','image'].includes(raw.kind)) return null;
  const row = { id:`local-${index}`, kind:raw.kind, region:raw.region, stem, source,
    sourceGroup:cleanText(raw.sourceGroup, 140) || '其他历年资料',
    family:cleanText(raw.familyKey, 250),
    context:cleanText(raw.context, 4500), explanation:cleanText(raw.explanation, 2700) };
  if (raw.type === 'Short') {
    const points = Array.isArray(raw.rubricPoints) ? raw.rubricPoints.slice(0, 18).map(value => cleanText(value, 1000)).filter(Boolean) : [];
    return points.length ? { ...row, type:'Short', rubricPoints:points } : null;
  }
  if (!Array.isArray(raw.options) || raw.options.length < 2 || raw.options.length > 8 ||
      !Number.isInteger(raw.answer) || raw.answer < 0 || raw.answer >= raw.options.length) return null;
  const options = raw.options.map(value => cleanText(value, 1500));
  if (options.some(value => !value) || new Set(options).size !== options.length) return null;
  if (raw.type === 'Specimen') {
    if (typeof raw.image !== 'string' || raw.image.length > 2_800_000 ||
        !/^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/]+={0,2}$/iu.test(raw.image)) return null;
    const marker = raw.marker;
    return { ...row, type:'Specimen', image:raw.image, options, answer:raw.answer,
      media:raw.media === 'schematic' ? 'schematic' : 'photo',
      figureWidth:raw.imageWidth > 0 && raw.imageHeight > 0 ? Math.max(160,Math.min(650,500 * raw.imageWidth / raw.imageHeight)) : 650,
      marker:Array.isArray(marker) && marker.length === 2 && marker.every(v => Number.isFinite(v) && v >= 0 && v <= 100) ? marker : null };
  }
  return { ...row, type:['A1','A2','A3','B1','Choice'].includes(raw.type) ? raw.type : 'Choice', options, answer:raw.answer };
}

async function loadDrillPack(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  const load = ++drillLoad;
  const status = byId('drill-status');
  status.textContent = '正在读取本地复习包…';
  try {
    if (file.size > 48_000_000) throw new Error('文件需小于 48 MB。');
    const pack = JSON.parse(await file.text());
    if (load !== drillLoad) return;
    if (pack.format !== DRILL_FORMAT || !Array.isArray(pack.questions) || pack.questions.length > 1200) {
      throw new Error('请选择配套的局解复习包。');
    }
    const questions = pack.questions.map(cleanDrillQuestion).filter(Boolean);
    if (!questions.length) throw new Error('题库里没有可判分的题。');
    importedDrill = questions;
    const count = (test) => importedDrill.filter(test).length;
    const past = count(q => (q.kind === 'paper' || q.kind === 'recalled') && q.type !== 'Short');
    const photos = count(q => q.type === 'Specimen');
    const written = count(q => q.type === 'Short');
    const invalid = pack.questions.length - questions.length;
    status.textContent = `已导入 ${questions.length} 题 · 历年单选 ${past} · 图片 ${photos} · 问答 ${written}${invalid ? ` · ${invalid} 题格式无效` : ''}`;
    byId('drill-mode').value = past ? 'past' : photos ? 'photo' : written === questions.length ? 'short' : 'practice';
    byId('drill-region').value = 'all';
    newDrillRound();
  } catch (error) {
    if (load !== drillLoad) return;
    status.textContent = error instanceof SyntaxError ? '复习包格式无法读取，请重新选择 JSON 文件。' : error.message;
  }
}

function newDrillRound() {
  const mode = byId('drill-mode').value;
  const whole = Object.hasOwn(DRILL_ROUNDS, mode);
  const region = whole ? 'all' : byId('drill-region').value;
  byId('drill-region').disabled = whole;
  const publicTheory = QUESTIONS.map(q => ({ ...q, kind:'practice' }));
  const past = importedDrill.filter(q => q.kind === 'paper' || q.kind === 'recalled');
  const photos = importedDrill.filter(q => q.type === 'Specimen');
  const diagrams = diagramQuestions();
  const written = [...importedDrill, ...publicTheory].filter(q => q.type === 'Short');
  const theory = [...importedDrill, ...publicTheory].filter(q => ['A1','A2','A3','B1','Choice'].includes(q.type));
  const practice = [...importedDrill.filter(q => q.kind === 'exercise' && q.type !== 'Short' && q.type !== 'Specimen'),
    ...publicTheory.filter(q => q.type !== 'Short' && q.type !== 'Specimen')];
  const pool = { past:past.filter(q => q.type !== 'Short'), photo:photos, atlas:diagrams, practice, short:written,
    lab:[...photos,...diagrams], theory:[...theory,...written] };
  let list = pool[mode].filter(q => region === 'all' || q.region === region);
  const paper = byId('drill-paper');
  const selection = paper.value;
  const groups = [...new Set(pool.past.map(q => q.sourceGroup))];
  byId('drill-paper-field').hidden = mode !== 'past' || !groups.length;
  paper.innerHTML = `<option value="">全部试卷</option>${groups.map(group => `<option>${escapeHtml(group)}</option>`).join('')}`;
  paper.value = groups.includes(selection) ? selection : '';
  if (mode === 'past' && paper.value) list = list.filter(q => q.sourceGroup === paper.value);
  let empty = '这个考区暂时没有符合条件的题。可选择其他考区，或导入本地复习包。';
  if (mode === 'lab') {
    const specimen = photos.filter(q => q.media === 'photo');
    if (specimen.length && list.length >= 50) {
      const required = [shuffle(specimen)[0],shuffle([...diagrams,...photos.filter(q=>q.media === 'schematic')])[0]];
      list = shuffle([...required,...shuffle(list.filter(q=>!required.includes(q))).slice(0,48)]);
    } else {
      empty = `当前共有 ${list.length} 道图题（${specimen.length} 道实物图）。合计至少 50 道且覆盖两种图片后，可开启实验全卷。`;
      list = [];
    }
  }
  if (mode === 'theory') {
    const unique = items => [...new Map(items.map(q => [q.family || q.id,q])).values()];
    const choices = unique(theory);
    const short = unique(written);
    if (choices.length >= 80 && short.length >= 4) {
      const required = ['A1','A2','A3','B1'].map(type => shuffle(choices.filter(q => q.type === type))[0]).filter(Boolean);
      const remaining = shuffle(choices.filter(q => !required.includes(q))).slice(0,80-required.length);
      list = [...shuffle([...required,...remaining]),...shuffle(short).slice(0,4)];
    } else {
      empty = `去重后有 ${choices.length} 道理论单选和 ${short.length} 道问答。可先逐题练习，题量达到 80＋4 后可开启理论全卷。`;
      list = [];
    }
  }
  // Preserve the original option order in local exam papers, including A3/B1 groups.
  const questions = list.map(q => {
    if (q.kind !== 'schematic') return q;
    const shuffled = shuffle(q.options);
    return { ...q, options:shuffled, answer:shuffled.indexOf(q.options[q.answer]) };
  });
  drillRound = { questions, mode, whole, empty, index:0, answers:[], drafts:[], show:false, draft:'', submitted:false, finished:false };
  drawDrill();
}

function renderDrill() {
  if (drillReady) return;
  drillReady = true;
  byId('drill-region').innerHTML = regionOptions();
  byId('drill-mode').value = 'atlas';
  byId('drill-mode').addEventListener('change', newDrillRound);
  byId('drill-region').addEventListener('change', newDrillRound);
  byId('drill-paper').addEventListener('change', newDrillRound);
  byId('drill-restart').addEventListener('click', newDrillRound);
  byId('drill-import').addEventListener('click', () => byId('drill-file').click());
  byId('drill-file').addEventListener('change', loadDrillPack);
  byId('drill-card').addEventListener('click', handleDrillClick);
  newDrillRound();
}

function drawDrillFigure(q, reveal) {
  if (!q.diagram && !q.image) return '';
  const title = q.diagram ? DIAGRAMS[q.diagram].view : q.media === 'photo' ? '实物标本' : '实验模式图';
  const index = q.marker;
  const graphic = q.diagram
    ? SCHEMATICS[q.diagram].svg.replace(/<text\b[^>]*>[\s\S]*?<\/text>/giu,'')
    : `<img src="${q.image}" alt="用于结构识别的实验图">`;
  return `<div class="svg-frame">
    <p class="muted">${escapeHtml(title)}</p>
    <figure class="drill-board"${q.image ? ` style="--figure-width:${q.figureWidth}px"` : ''}>
      ${graphic}
      ${index ? `<button type="button" class="drill-pin" data-drill="pin" aria-label="${reveal ? escapeHtml(q.options[q.answer]) : '标记点 1'}" style="left:${index[0]}%;top:${index[1]}%">1</button>` : ''}
    </figure>
    ${reveal ? `<p class="drill-pin-label">标注 · ${escapeHtml(q.options[q.answer])}</p>` : ''}
  </div>`;
}

function drillFeedback(q, result) {
  if (q.type === 'Short') return `<p class="drill-copy">采分点 · ${escapeHtml(q.rubricPoints.join('\n'))}</p>`;
  const correct = result === q.answer;
  return `<p class="label ${correct ? 'good' : 'bad'}">${correct ? '回答正确' : '回答错误'} · ${escapeHtml(q.options[q.answer])}</p>
    ${q.explanation ? `<p class="drill-copy">${escapeHtml(q.explanation)}</p>` : ''}`;
}

function drillAnswerReview(q, result) {
  const selection = q.type === 'Short' ? `自评 ${result} / 5 分` : `你的答案 · ${escapeHtml(q.options[result])}`;
  return `<p class="muted">${selection}</p>${drawDrillFigure(q,true)}${drillFeedback(q,result)}<small>${escapeHtml(q.source)}</small>`;
}

function drawDrill() {
  const r = drillRound;
  const host = byId('drill-card');
  if (!r.questions.length) {
    host.innerHTML = `<h2>${r.mode === 'past' ? '导入历年题库后开始' : '当前题库'}</h2><p>${escapeHtml(r.empty)}</p>
      ${r.mode === 'past' ? '<p class="muted">选择随本次更新提供的「局解个人复习包.json」，按试卷来源练习。</p>' : ''}`;
    return;
  }
  if (r.finished) {
    const points = r.questions.reduce((total,q,i) => total + (q.type === 'Short' ? r.answers[i] ?? 0 : Number(r.answers[i] === q.answer)), 0);
    const max = r.questions.reduce((total,q) => total + (q.type === 'Short' ? 5 : 1),0);
    const missed = r.questions.filter((q,i) => q.type !== 'Short' && r.answers[i] !== q.answer);
    host.innerHTML = `<h2 tabindex="-1" id="drill-heading">${r.whole ? DRILL_ROUNDS[r.mode] : '本轮完成'}</h2>
      <p><strong>${points} / ${max} 分</strong> · 单选错 ${missed.length} 题${r.questions.some(q => q.type === 'Short') ? ' · 问答计入自评分' : ''}</p>
      ${missed.length ? '<div><button class="button button-secondary" type="button" data-drill="retry">重做本轮错题</button></div>' : ''}
      <ol class="drill-results">${r.questions.map((q,i) => `<li><details><summary>${i+1}. ${escapeHtml(q.stem.slice(0,80))}</summary>${drillAnswerReview(q,r.answers[i])}</details></li>`).join('')}</ol>`;
    return;
  }
  const q = r.questions[r.index];
  const locked = r.submitted ? Number.isInteger(r.answers[r.index]) : r.answers[r.index] !== undefined;
  const reveal = locked && !r.whole;
  const status = r.submitted ? '已交卷 · 按采分点自评' : locked ? (r.whole ? '已记录答案' : '已自动判分') :
    q.type !== 'Short' ? '点击选项即可提交' : r.whole ? '交卷后统一查看采分点' : '参考答案揭晓后按 0–5 分自评';
  const endButton = r.mode === 'theory' && !r.submitted ? '交卷并核对问答' : '查看成绩';
  host.innerHTML = `<div class="drill-progress">
    <span class="label">第 ${r.index + 1} / ${r.questions.length} 题</span><span class="muted" role="status">${status}</span>
    <progress aria-label="本轮进度" max="${r.questions.length}" value="${r.answers.length}"></progress>
  </div>
  <div class="labels">${label(REGION_NAMES[q.region])}${label(DRILL_KINDS.get(q.kind))}${label(q.type === 'Choice' ? '单选' : typeLabel(q.type))}</div>
  ${q.context ? `<p class="note drill-copy">${escapeHtml(q.context)}</p>` : ''}
  <h2 class="drill-copy" id="drill-heading" tabindex="-1">${escapeHtml(q.stem)}</h2>
  ${drawDrillFigure(q,reveal)}
  ${q.type === 'Short' ? drawDrillShort(q,r,locked) : choicesMarkup(q.options,r.answers[r.index],q.answer,'drill-option',reveal,locked)}
  ${reveal && q.type !== 'Short' ? drillFeedback(q,r.answers[r.index]) : ''}
  ${!r.whole || reveal || r.submitted ? `<p class="muted">${escapeHtml(q.source)}</p>` : ''}
  ${locked ? `<div><button class="button" type="button" data-drill="next">${r.index + 1 === r.questions.length ? endButton : '下一题'}</button></div>` : ''}`;
}

function drawDrillShort(q, r, locked) {
  const writingExam = r.mode === 'theory' && !r.submitted;
  return `<label class="field" for="drill-draft">作答草稿
    <textarea id="drill-draft" ${r.show || locked ? 'readonly' : ''} maxlength="3000">${escapeHtml(r.draft)}</textarea></label>
    ${writingExam ? (locked ? '' : '<div><button type="button" class="button" data-drill="draft">记录答案</button></div>') :
      !r.show ? '<div><button type="button" class="button" data-drill="rubric">查看采分点并自评</button></div>' : `
      <div class="result neutral"><strong>参考采分点</strong><ul>${q.rubricPoints.map(pt=>`<li>${escapeHtml(pt)}</li>`).join('')}</ul></div>
      ${locked ? `<p>本题自评 ${r.answers[r.index]} / 5 分</p>` : `<div class="pills" aria-label="自评分数">
        ${[0,1,2,3,4,5].map(score=>`<button type="button" class="pill" data-drill="score" data-value="${score}">${score} 分</button>`).join('')}
      </div>`}`}`;
}

function handleDrillClick(event) {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const r = drillRound;
  const q = r.questions[r.index];
  if (button.dataset.action === 'drill-option' && q && r.answers[r.index] === undefined) {
    r.answers[r.index] = Number(button.dataset.value);
    drawDrill();
    byId('drill-card').querySelector('[data-drill="next"]').focus({preventScroll:true});
    return;
  }
  switch (button.dataset.drill) {
    case 'pin':
      byId('drill-card').querySelector('.option:not(:disabled)')?.focus();
      return;
    case 'rubric':
      r.draft = byId('drill-draft').value;
      r.show = true;
      break;
    case 'draft':
      r.draft = byId('drill-draft').value;
      r.drafts[r.index] = r.draft;
      r.answers[r.index] = null;
      break;
    case 'score':
      if (Number.isInteger(r.answers[r.index])) return;
      r.answers[r.index] = Number(button.dataset.value);
      break;
    case 'next':
      if (r.index === r.questions.length - 1) {
        if (r.mode === 'theory' && !r.submitted) {
          r.submitted = true;
          r.index = r.questions.findIndex(question => question.type === 'Short');
        } else r.finished = true;
      } else r.index++;
      r.show = r.submitted;
      r.draft = r.drafts[r.index] ?? '';
      break;
    case 'retry':
      r.questions = r.questions.filter((question,i) => question.type !== 'Short' && r.answers[i] !== question.answer);
      Object.assign(r,{ mode:'practice', index:0, answers:[], drafts:[], whole:false, show:false, draft:'', submitted:false, finished:false });
      break;
    default: return;
  }
  drawDrill();
  byId('drill-heading')?.focus();
}
