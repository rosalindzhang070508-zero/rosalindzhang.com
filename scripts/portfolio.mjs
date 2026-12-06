import fs from 'node:fs';
export function renderPortfolio(){
 fs.cpSync('portfolio-assets','public/portfolio',{recursive:true});
 const data=JSON.parse(fs.readFileSync('portfolio-assets/catalog.json','utf8'));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const gallery=data.map(item=>`<figure class="work-piece" data-work-category="${esc(item.category)}"><a href="/portfolio/${esc(item.image)}" target="_blank" rel="noopener noreferrer"><img src="/portfolio/${esc(item.thumb)}" alt="${esc(item.title)}" loading="lazy" decoding="async"></a><figcaption><small>${esc(item.category)}</small><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><a class="work-link" href="/portfolio/${esc(item.image)}" target="_blank" rel="noopener noreferrer">查看大图 ↗</a></figcaption></figure>`).join('');
 const categories=['技术路线','论文配图'];
 const researchDeck=`<div class="work-deck" data-work-deck role="group" aria-label="科研图卡片">
   <div class="news-toolbar work-filters" data-work-filters role="group" aria-label="作品分类" hidden>
     <button type="button" data-work-filter="全部" aria-pressed="true">全部</button>
     ${categories.map(category=>`<button type="button" data-work-filter="${category}" aria-pressed="false">${category} · ${data.filter(item=>item.category===category).length}</button>`).join('')}
   </div>
   <div class="work-gallery" data-work-gallery>${gallery}</div>
   <div class="work-deck-nav" data-work-nav hidden>
     <button type="button" data-work-turn="-1" aria-label="上一张科研图">←</button>
     <output data-work-position aria-live="polite" aria-label="当前科研图序号"></output>
     <button type="button" data-work-turn="1" aria-label="下一张科研图">→</button>
   </div>
 </div>`;
 return `<section class="section portfolio" id="portfolio"><div class="section-head"><div><div class="eyebrow">PORTFOLIO / 个人作品集</div><h2>从工具到图形，<br>让复杂信息更清楚。</h2></div><p>围绕医学学习与研究流程展开的工具原型、技术路线和科研可视化。项目状态和研究结果分别呈现。</p></div><article class="tool-case"><div><small>01 / SOFTWARE PROTOTYPE</small><h3>数据拍照录入工具</h3><p>将照片中的检验信息转为结构化字段，再整理为可用于表格软件的 CSV。项目材料涵盖 iPad、iPhone 原型及 Windows 使用教程。</p><div class="tool-tags"><span>Python</span><span>OCR</span><span>JSON → CSV</span><span>使用流程设计</span></div><details><summary>查看项目说明</summary><p>核心流程包括选图或拍照、图像压缩、识别请求、结果字段整理和动态表头汇总。当前展示为原型作品，尚未逐平台验证运行兼容性；不提供诊断或自动化医疗决策。</p></details></div><div class="tool-flow" aria-label="数据录入流程"><span>01　拍照 / 选图</span><span>02　识别信息</span><span>03　整理字段</span><span>04　导出 CSV</span></div></article><div class="work-heading" id="research-figures"><div><small>02 / SCIENTIFIC COMMUNICATION</small><h3>科研可视化作品</h3></div></div><p class="work-note">以下展示图形表达与信息组织，不将图中研究结果或论文署名自动归为个人成果。</p>${researchDeck}<div class="work-heading"><div><small>03 / NOTES & PHOTOGRAPHY</small><h3>学习笔记与视觉档案</h3></div></div><div class="portfolio-grid">${[['肌与神经','histology/muscle-nerve.pdf'],['结缔组织','histology/connective-tissue.pdf'],['循环与免疫系统','histology/circulatory-immune.pdf'],['组胚实验考最后复习','histology/final-review.pdf']].map(([t,u])=>`<a class="portfolio-card" href="/${u}" target="_blank" rel="noopener noreferrer"><small>MEDICAL NOTES · PDF</small><h3>${t}</h3><p>组胚实验学习笔记</p><span>查看笔记 ↗</span></a>`).join('')}<a class="portfolio-card" href="#visual"><small>PHOTOGRAPHY</small><h3>Visual Journal</h3><p>自然、旅行与生活的视觉档案</p><span>查看影像 ↓</span></a></div></section>`;
}
export const portfolioStyles=`.tool-case{display:grid;grid-template-columns:1.3fr .7fr;gap:40px;background:var(--site-deep);color:#fff;border-radius:24px;padding:42px;margin:20px 0 64px}.tool-case h3{font:36px/1.3 Georgia,"SimSun",serif;margin:14px 0}.tool-case p{line-height:1.9;opacity:.85}.tool-case small{letter-spacing:.12em}.tool-tags{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0}.tool-tags span{border:1px solid #638477;border-radius:30px;padding:6px 12px;font-size:12px}.tool-case summary{cursor:pointer;padding:12px 0}.tool-flow{display:grid;align-content:center;gap:12px}.tool-flow span{display:block;padding:18px;border:1px solid #638477;border-radius:12px}.work-heading{display:flex;justify-content:space-between;align-items:end;gap:20px;margin:48px 0 16px}.work-heading h3{font:30px/1.4 Georgia,"SimSun",serif;margin:12px 0}.work-note{color:var(--site-muted);font-size:13px}.work-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.work-piece{margin:0;border:1px solid var(--site-line);background:var(--site-paper);border-radius:18px;overflow:hidden}.work-piece[hidden]{display:none}.work-piece img{width:100%;height:280px;object-fit:contain;padding:15px;background:#fff}.work-piece figcaption{padding:24px}.work-piece h3{font-size:21px;margin:10px 0}.work-piece p{font-size:13px;color:var(--site-muted)}.work-piece small{font-size:11px;color:var(--site-muted)}.work-link{display:inline-block;font-size:13px;border-bottom:1px solid currentColor;margin-top:12px;padding-bottom:4px}@media(max-width:750px){.tool-case,.work-gallery{grid-template-columns:1fr}.tool-case{padding:24px}.work-heading{align-items:start;flex-direction:column}.work-piece img{height:220px}}
/* The grid remains readable before the interactive card stack initializes. */
#research-figures { scroll-margin-top:88px; }
.work-filters[hidden], .work-deck-nav[hidden] { display:none; }
.work-deck.is-stacked { --work-width:min(820px, calc(100% - 44px)); }
.work-deck.is-stacked .work-filters {
  width:var(--work-width); margin:22px auto 24px; justify-content:flex-start;
}
.work-deck.is-stacked .work-gallery {
  position:relative; isolation:isolate; display:block; width:var(--work-width);
  margin:0 auto; touch-action:pan-y;
}
.work-gallery[data-work-depth]::before, .work-gallery[data-work-depth="2"]::after {
  content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
  background:var(--site-soft); border:1px solid var(--site-line); border-radius:18px;
  transform:translate(11px,7px) rotate(1.25deg);
}
.work-gallery[data-work-depth="0"]::before { content:none; }
.work-gallery[data-work-depth="2"]::after {
  z-index:-2; transform:translate(20px,14px) rotate(2.5deg); background:var(--site-bg);
}
.work-deck.is-stacked .work-piece {
  box-shadow:0 10px 24px rgba(13,47,59,.11);
}
.work-deck.is-stacked .work-piece > a { display:block; }
.work-deck.is-stacked .work-piece > a:focus-visible { outline-offset:-5px; }
.work-deck.is-stacked .work-piece img {
  height:clamp(190px, 40vw, 355px); display:block; padding:clamp(12px, 3vw, 24px);
}
.work-deck-nav {
  display:flex; justify-content:center; align-items:center; gap:10px;
  width:var(--work-width); margin:29px auto 0;
}
.work-deck-nav button {
  min-width:44px; min-height:44px; border-radius:50%; border:1px solid var(--site-line);
  background:var(--site-paper); color:var(--site-ink); font-size:18px; cursor:pointer;
}
.work-deck-nav button:hover { background:var(--site-soft); }
.work-deck-nav output { min-width:68px; text-align:center; color:var(--site-muted); font-size:13px; }
.work-piece[data-work-motion="next"] { --work-travel:11px; }
.work-piece[data-work-motion="previous"] { --work-travel:-11px; }
.work-piece[data-work-motion] { animation:work-card-in 210ms ease-out; }
@keyframes work-card-in {
  from { transform:translateX(var(--work-travel)); opacity:.7; }
  to { transform:translateX(0); opacity:1; }
}
@media(max-width:750px) {
  .work-deck.is-stacked { --work-width:calc(100% - 16px); }
  .work-deck.is-stacked .work-filters { margin:18px auto; }
  .work-filters button { min-height:40px; padding-inline:12px; font-size:13px; }
  .work-gallery[data-work-depth]::before { transform:translate(5px,5px) rotate(.8deg); }
  .work-gallery[data-work-depth="2"]::after { transform:translate(10px,10px) rotate(1.6deg); }
  .work-deck.is-stacked .work-piece figcaption { padding:16px; }
  .work-deck-nav { margin-top:24px; }
}
@media(prefers-reduced-motion:reduce) { .work-piece[data-work-motion] { animation:none; } }
`;
