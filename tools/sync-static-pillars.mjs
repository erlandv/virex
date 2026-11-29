/**
 * 同步 5×4 內容矩陣的「首屏 GEO 定義區」與「依 matrixRole 分組的文章矩陣」
 * 至兩支靜態支柱首頁：
 *   - public/ai-work-team/index.html（支柱 2：ai-workflow）
 *   - public/threads/index.html（支柱 3：threads）
 *
 * 完整保留原有章節導覽與網址結構，不覆蓋任何現有區塊。
 */
import fs from 'node:fs';
import path from 'node:path';

const BLOG_DIR = path.resolve('src/content/blog');

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fm = match[1];
  const get = (key) => {
    const m = fm.match(new RegExp(`^${key}:\\s*["']?(.*?)["']?\\s*$`, 'm'));
    return m ? m[1].trim() : '';
  };
  const draft = /^draft:\s*true\b/m.test(fm);
  const pubRaw = get('publishedDate');
  const pubTime = pubRaw ? Date.parse(pubRaw) : 0;
  return {
    title: get('title'),
    description: get('description'),
    pillar: get('pillar'),
    matrixRole: get('matrixRole') || 'howto',
    draft,
    pubTime: Number.isFinite(pubTime) ? pubTime : 0,
  };
}

function loadPublishedPosts() {
  const now = Date.now();
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'));
  const posts = [];
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const data = parseFrontmatter(raw);
    if (data.draft) continue;
    if (data.pubTime && data.pubTime > now) continue;
    posts.push({ slug, ...data });
  }
  return posts.sort((a, b) => b.pubTime - a.pubTime);
}

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const MATRIX_CSS = `
<style id="mx-pillar-style">
.mx-geo{margin:24px auto 0;max-width:960px;padding:0 24px}
.mx-geo-box{border:1px solid rgba(234,88,12,.28);background:rgba(255,251,245,.92);border-radius:16px;padding:20px 24px}
.mx-geo-kicker{margin:0;font-size:12px;font-weight:700;letter-spacing:.14em;color:#EA580C}
.mx-geo-text{margin:8px 0 0;font-size:15px;line-height:1.75;color:#27272A}
.mx-sec{padding:56px 0;border-top:1px solid rgba(24,24,27,.1);background:#FFFBF5}
.mx-wrap{max-width:960px;margin:0 auto;padding:0 24px}
.mx-kicker{margin:0;font-size:12px;font-weight:700;letter-spacing:.15em;color:#EA580C}
.mx-h2{margin:8px 0 0;font-size:26px;font-weight:800;line-height:1.3;color:#18181B}
.mx-intro{margin:10px 0 0;font-size:15px;line-height:1.7;color:#52525B}
.mx-group{margin-top:34px}
.mx-ghead{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid rgba(24,24,27,.1)}
.mx-gtitle{display:flex;align-items:center;gap:10px}
.mx-badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(234,88,12,.1);color:#EA580C;border:1px solid rgba(234,88,12,.25)}
.mx-h3{margin:0;font-size:17px;font-weight:800;color:#18181B}
.mx-ghint{font-size:12px;color:#71717A}
.mx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:14px}
@media(max-width:680px){.mx-grid{grid-template-columns:1fr}}
.mx-card{display:flex;flex-direction:column;justify-content:space-between;padding:16px 18px;border-radius:14px;border:1px solid rgba(24,24,27,.1);background:#fff;text-decoration:none;transition:border-color .15s,background .15s}
.mx-card:hover{border-color:rgba(234,88,12,.45);background:rgba(234,88,12,.03)}
.mx-ctitle{margin:0;font-size:15px;font-weight:700;line-height:1.45;color:#18181B}
.mx-card:hover .mx-ctitle{color:#EA580C}
.mx-cdesc{margin:6px 0 0;font-size:13px;line-height:1.6;color:#52525B;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mx-cmore{margin-top:10px;font-size:12px;font-weight:700;color:#EA580C}
.mx-cross{margin-top:40px;padding:20px 22px;border-radius:16px;border:1px solid rgba(24,24,27,.1);background:#fff}
.mx-cross-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}
@media(max-width:680px){.mx-cross-grid{grid-template-columns:1fr}}
.mx-cross-a{display:block;padding:14px 16px;border-radius:12px;border:1px solid rgba(24,24,27,.1);background:#FFFBF5;text-decoration:none}
.mx-cross-a:hover{border-color:rgba(234,88,12,.45)}
.mx-cross-a b{display:block;font-size:14px;color:#18181B}
.mx-cross-a span{display:block;margin-top:4px;font-size:12px;line-height:1.55;color:#52525B}
.mx-cross-a em{display:block;margin-top:8px;font-style:normal;font-size:12px;font-weight:700;color:#EA580C}
</style>`;

function renderGeoBlock(kicker, definition) {
  return `<!--MX:GEO START-->
<div class="mx-geo" aria-label="支柱核心定義">
  <div class="mx-geo-box">
    <p class="mx-geo-kicker">${esc(kicker)}</p>
    <p class="mx-geo-text">${esc(definition)}</p>
  </div>
</div>
<!--MX:GEO END-->`;
}

function renderMatrixSection(config, posts) {
  const roleSpecs = [
    { role: 'diagnosis', badge: '痛點診斷', title: '痛點診斷與觀念校準', hint: '先搞懂問題卡在哪、避開常見誤區' },
    { role: 'howto', badge: '實戰操作', title: '實戰操作與系統方法', hint: '照著框架與步驟一步步落地執行' },
    { role: 'tool', badge: '工具模板', title: '工具、試算與實戰模板', hint: '可以直接套用或拿來檢查的實用工具' },
  ];

  const groupsHtml = roleSpecs
    .map((spec) => {
      const items = posts.filter((p) => p.matrixRole === spec.role);
      if (items.length === 0) return '';
      const cards = items
        .map(
          (p) => `<a class="mx-card" href="/blog/${esc(p.slug)}/">
          <div>
            <h4 class="mx-ctitle">${esc(p.title)}</h4>
            <p class="mx-cdesc">${esc(p.description)}</p>
          </div>
          <span class="mx-cmore">閱讀全文 →</span>
        </a>`
        )
        .join('\n');
      return `<div class="mx-group">
        <div class="mx-ghead">
          <div class="mx-gtitle">
            <span class="mx-badge">${spec.badge}</span>
            <h3 class="mx-h3">${spec.title}</h3>
          </div>
          <span class="mx-ghint">${spec.hint} · ${items.length} 篇</span>
        </div>
        <div class="mx-grid">${cards}</div>
      </div>`;
    })
    .filter(Boolean)
    .join('\n');

  const crossHtml = config.crossLinks
    .map(
      (c) => `<a class="mx-cross-a" href="${esc(c.href)}">
        <b>${esc(c.name)}</b>
        <span>${esc(c.summary)}</span>
        <em>${esc(c.label)} →</em>
      </a>`
    )
    .join('\n');

  return `<!--MX:MATRIX START-->
<section class="mx-sec" id="pillar-matrix" aria-labelledby="mx-title">
  <div class="mx-wrap">
    <p class="mx-kicker">5×4 內容矩陣收錄 · 共 ${posts.length} 篇深度文章</p>
    <h2 class="mx-h2" id="mx-title">${esc(config.matrixHeading)}</h2>
    <p class="mx-intro">${esc(config.matrixIntro)}</p>
    ${groupsHtml}
    <div class="mx-cross">
      <p class="mx-kicker">跨支柱場景連動</p>
      <div class="mx-cross-grid">${crossHtml}</div>
    </div>
  </div>
</section>
<!--MX:MATRIX END-->`;
}

function syncStaticPillar(config, allPosts) {
  const filePath = path.resolve(config.file);
  let html = fs.readFileSync(filePath, 'utf8');
  const pillarPosts = allPosts.filter((p) => p.pillar === config.pillar);

  // Inject or replace CSS before </head>
  if (html.includes('<style id="mx-pillar-style">')) {
    html = html.replace(/<style id="mx-pillar-style">[\s\S]*?<\/style>/, MATRIX_CSS.trim());
  } else {
    html = html.replace('</head>', `${MATRIX_CSS.trim()}\n</head>`);
  }

  // Inject or replace GEO definition right after hero anchor
  const geoBlock = renderGeoBlock(config.geoKicker, config.geoDefinition);
  if (html.includes('<!--MX:GEO START-->')) {
    html = html.replace(/<!--MX:GEO START-->[\s\S]*?<!--MX:GEO END-->/, geoBlock);
  } else {
    html = html.replace(config.geoInsertBefore, `${geoBlock}\n\n${config.geoInsertBefore}`);
  }

  // Inject or replace Matrix section right before </main>
  const matrixBlock = renderMatrixSection(config, pillarPosts);
  if (html.includes('<!--MX:MATRIX START-->')) {
    html = html.replace(/<!--MX:MATRIX START-->[\s\S]*?<!--MX:MATRIX END-->/, matrixBlock);
  } else {
    html = html.replace('</main>', `${matrixBlock}\n</main>`);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`[matrix-static] 已同步 ${config.file}（${pillarPosts.length} 篇文章）`);
}

const allPosts = loadPublishedPosts();

syncStaticPillar(
  {
    file: 'public/ai-work-team/index.html',
    pillar: 'ai-workflow',
    geoKicker: '支柱 02 · 一句話定義 · AI 工作流與產能',
    geoDefinition:
      '打造 AI 工作團隊，不是多買幾個 AI 帳號，而是把重複性的研究、整理與初稿工作拆解成標準流程，分配給不同專長的 AI 角色協作，由人類負責定義問題與最終判斷。透過建立個人工作說明書、多工具交接規則與交付前檢查關卡，上班族即使下班後只有零碎時間，也能穩定產出高品質成果。',
    geoInsertBefore: '<section class="section" id="needs">',
    matrixHeading: 'AI 工作流與產能文章矩陣',
    matrixIntro: '除了上方 6 套系統教學與任務卡，這裡依「痛點診斷 / 實戰操作 / 工具模板」收錄所有 AI 與 NotebookLM 深度文章：',
    crossLinks: [
      {
        name: '支柱 01：定位與職涯破局',
        summary: '先把能力與可攜帶資產盤點清楚，AI 才不會只幫你加速做錯的事。',
        href: '/positioning-guide/',
        label: '進入定位與職涯破局指南',
      },
      {
        name: '支柱 04：SEO 與長青資產',
        summary: '用 AI 輔助整理長文架構與事實查核，把成果沉澱成 24 小時自然流量。',
        href: '/seo/',
        label: '進入 SEO 從零開始指南',
      },
    ],
  },
  allPosts
);

syncStaticPillar(
  {
    file: 'public/threads/index.html',
    pillar: 'threads',
    geoKicker: '支柱 03 · 一句話定義 · Threads 與社群驗證',
    geoDefinition:
      'Threads 是一個以「即時對話感」與「興趣演算法分發」為核心的文字社群平台。不同於 IG 講究精緻排版，上班族在 Threads 經營個人品牌不需要露臉或包裝完美人設，只要掌握「黃金前三行勾子、短句輕語氣、留下互動缺口」的節奏，就能低成本驗證觀點、累積信任並自然導流至電子報。',
    geoInsertBefore: '<!-- 會理順的三件事 -->',
    matrixHeading: 'Threads 與社群驗證深度文章矩陣',
    matrixIntro: '配合上方完整心態與寫作章節，這裡收錄站上關於個人品牌、Substack 導流與溝通信任的長文拆解：',
    crossLinks: [
      {
        name: '支柱 02：AI 工作流與產能',
        summary: '用碎片化語音與 AI 工作流協助整理草稿，降低下班後穩定輸出的阻力。',
        href: '/ai-work-team/',
        label: '進入打造 AI 工作團隊指南',
      },
      {
        name: '支柱 04：SEO 與長青資產',
        summary: '把在 Threads 測試出高互動的觀點，週末擴寫成能長期被搜尋到的深度文章。',
        href: '/seo/',
        label: '進入 SEO 從零開始指南',
      },
    ],
  },
  allPosts
);
