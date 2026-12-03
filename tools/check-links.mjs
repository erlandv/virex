#!/usr/bin/env node
/**
 * check-links.mjs
 * 全站超連結、錨點與 301 轉址完整性檢查工具（零外部依賴）
 *
 * 檢查範圍：
 *   1. Markdown 文章內鏈與圖片（src/content/blog/**\/*.{md,mdx}）
 *   2. Astro 頁面、版面與元件的 href（src/pages, src/components, src/layouts）
 *   3. 網站導覽、頁尾、分類、主題與資源設定（src/config, src/lib）
 *   4. public/ 靜態 HTML 頁面超連結與結構化麵包屑（如 public/narrative-engine/index.html）
 *   5. 建置後的 dist/**\/*.html 實際輸出頁面（涵蓋動態生成的導覽、頁尾、分類、標籤與文章頁）
 *   6. public/_redirects 的 301 目的地存在性、多重跳轉（含跨 Astro 舊轉址頁）與循環轉址
 *   7. 同頁與跨頁錨點連結（#id）是否存在對應的 HTML ID
 *   8. 自動排除 mailto:、tel:、javascript:、data:、外部網址與正常靜態資源
 *   9. 選配外部網址線上可用性檢查（--check-external）
 *
 * 用法：
 *   node tools/check-links.mjs                  # 執行全站站內連結與轉址檢查（含 dist/ 若存在）
 *   node tools/check-links.mjs --source-only    # 僅檢查原始碼與 _redirects（不讀 dist/）
 *   node tools/check-links.mjs --check-external # 另外線上檢查所有外部網址
 */

import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const startTime = performance.now();

const ROOT_DIR = process.cwd();
const SRC_DIR = path.join(ROOT_DIR, 'src');
const BLOG_DIR = path.join(SRC_DIR, 'content', 'blog');
const PAGES_DIR = path.join(SRC_DIR, 'pages');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const REDIRECTS_FILE = path.join(PUBLIC_DIR, '_redirects');

const ARGS = new Set(process.argv.slice(2));
const CHECK_EXTERNAL = ARGS.has('--check-external');
const SOURCE_ONLY = ARGS.has('--source-only');

const SITE_ORIGIN_RE = /^https?:\/\/(?:www\.)?billy4select\.com(?=\/|$|\?|#)/i;
const IGNORED_SCHEMES_RE = /^(?:mailto:|tel:|javascript:|data:|blob:|sms:)/i;
const STATIC_ASSET_EXT_RE =
  /\.(?:png|jpe?g|webp|gif|svg|ico|avif|css|mjs|cjs|js|json|xml|txt|pdf|woff2?|ttf|eot|mp4|webm|mp3|wav|zip|csv|webmanifest)$/i;
const VALID_REDIRECT_STATUSES = new Set(['301', '302', '303', '307', '308']);
const GENERATED_ENDPOINTS = new Set([
  '/rss.xml',
  '/robots.txt',
  '/sitemap-index.xml',
  '/sitemap-0.xml',
]);
const SKIP_PUBLIC_HTML_RE = /^google[a-z0-9]+\.html$/i;

// ---------------------------------------------------------------------------
// 工具函式
// ---------------------------------------------------------------------------

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function relFromRoot(fullPath) {
  return toPosix(path.relative(ROOT_DIR, fullPath));
}

function walkFiles(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git') continue;
      walkFiles(full, predicate, out);
    } else if (predicate(full, entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function safeDecode(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

function normalizeRoute(pathname) {
  if (!pathname) return '/';
  let clean = pathname.replace(/\/{2,}/g, '/');
  if (!clean.startsWith('/')) clean = '/' + clean;
  return clean;
}

function ensureTrailingSlash(pathname) {
  if (pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

function stripQueryAndHash(url) {
  return url.split(/[?#]/)[0];
}

function splitUrlParts(rawUrl) {
  const hashIdx = rawUrl.indexOf('#');
  const beforeHash = hashIdx === -1 ? rawUrl : rawUrl.slice(0, hashIdx);
  const hash = hashIdx === -1 ? '' : rawUrl.slice(hashIdx + 1);
  const queryIdx = beforeHash.indexOf('?');
  const pathname = queryIdx === -1 ? beforeHash : beforeHash.slice(0, queryIdx);
  const query = queryIdx === -1 ? '' : beforeHash.slice(queryIdx + 1);
  return { pathname, query, hash };
}

function isDynamicPlaceholder(raw) {
  return (
    raw.includes('${') ||
    raw.includes('{') ||
    raw.includes('}') ||
    raw.includes('<') ||
    raw.includes('>')
  );
}

/**
 * 計算字串編輯距離，用於建議最接近的站內路徑或錨點 ID
 */
function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function findClosestCandidate(target, candidates, maxDistance = 8) {
  let best = null;
  let bestDist = Infinity;
  for (const candidate of candidates) {
    const dist = levenshtein(target, candidate);
    if (dist < bestDist) {
      bestDist = dist;
      best = candidate;
    }
  }
  return bestDist <= maxDistance ? best : null;
}

/**
 * 將 Markdown 標題文字轉為與 Astro / github-slugger 相容的簡易錨點 ID（source-only 模式備用）
 */
function slugifyHeading(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * 從 HTML 擷取所有 id 與 name 屬性
 */
function extractHtmlIds(html) {
  const ids = new Set();
  const idRe = /\b(?:id|name)=["']([^"']+)["']/gi;
  for (const m of html.matchAll(idRe)) {
    const val = m[1].trim();
    if (val) {
      ids.add(val);
      ids.add(safeDecode(val));
    }
  }
  return ids;
}

/**
 * 檢查 HTML 是否為 Astro 靜態輸出的 301 / meta-refresh 轉址頁
 */
function extractMetaRefreshTarget(html) {
  const m = html.match(
    /<meta\s+[^>]*http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"';\s]+)["'][^>]*>/i
  );
  if (m) return m[1].trim();
  const m2 = html.match(
    /<meta\s+[^>]*content=["'][^"']*url=([^"';\s]+)["'][^>]*http-equiv=["']refresh["'][^>]*>/i
  );
  return m2 ? m2[1].trim() : null;
}

// ---------------------------------------------------------------------------
// 1. 建立全站頁面、靜態資源與錨點清單
// ---------------------------------------------------------------------------

function buildInventory() {
  const hasDist = !SOURCE_ONLY && fs.existsSync(DIST_DIR);
  const validRoutes = new Set(); // 真正存在的最終內容頁（含結尾 /）
  const astroRedirects = new Map(); // Astro 靜態產生的 301/meta-refresh 頁：route -> target
  const validStaticFiles = new Set(); // 合法靜態檔（如 /images/..., /rss.xml）
  const pageAnchors = new Map(); // route -> Set<id>

  const addAnchors = (route, ids) => {
    const key = ensureTrailingSlash(normalizeRoute(route));
    if (!pageAnchors.has(key)) pageAnchors.set(key, new Set());
    const set = pageAnchors.get(key);
    for (const id of ids) set.add(id);
  };

  // A. 先從 dist/ 取得精確建置結果（若存在）
  if (hasDist) {
    const distFiles = walkFiles(DIST_DIR, () => true);
    for (const full of distFiles) {
      const rel = toPosix(path.relative(DIST_DIR, full));
      if (rel.startsWith('_worker.js')) continue;

      if (rel === '404.html' || rel === '404/index.html') continue;

      if (rel === 'index.html' || rel.endsWith('/index.html')) {
        const route = rel === 'index.html' ? '/' : `/${rel.slice(0, -'/index.html'.length)}/`;
        const decodedRoute = safeDecode(route);
        const html = fs.readFileSync(full, 'utf8');
        const refreshTarget = extractMetaRefreshTarget(html);
        if (refreshTarget) {
          const normalizedTarget = refreshTarget.replace(SITE_ORIGIN_RE, '');
          astroRedirects.set(route, normalizedTarget);
          if (decodedRoute !== route) astroRedirects.set(decodedRoute, normalizedTarget);
        } else {
          validRoutes.add(route);
          if (decodedRoute !== route) validRoutes.add(decodedRoute);
          const ids = extractHtmlIds(html);
          addAnchors(route, ids);
          if (decodedRoute !== route) addAnchors(decodedRoute, ids);
        }
      } else {
        const assetPath = `/${rel}`;
        validStaticFiles.add(assetPath);
        validStaticFiles.add(safeDecode(assetPath));
      }
    }
  }

  // B. 從原始碼補充頁面清單（確保 --source-only 或無 dist/ 時同樣完整運作）
  if (!hasDist) {
    // 1. src/pages/ 靜態頁面
    const pageFiles = walkFiles(PAGES_DIR, (_, name) => name.endsWith('.astro'));
    for (const full of pageFiles) {
      const rel = toPosix(path.relative(PAGES_DIR, full));
      if (rel.includes('[') || rel === '404.astro') continue;
      let route;
      if (rel === 'index.astro') route = '/';
      else if (rel.endsWith('/index.astro')) route = `/${rel.slice(0, -'/index.astro'.length)}/`;
      else route = `/${rel.replace(/\.astro$/, '')}/`;
      validRoutes.add(route);

      const content = fs.readFileSync(full, 'utf8');
      addAnchors(route, extractHtmlIds(content));
      // 所有使用 BaseLayout 的頁面都有 #main-content 與 #site-header
      addAnchors(route, ['main-content', 'site-header']);
    }

    // 2. Blog 文章（排除 draft: true）
    const blogFiles = walkFiles(BLOG_DIR, (_, name) => /\.(md|mdx)$/i.test(name));
    const tagSet = new Set();
    for (const full of blogFiles) {
      const raw = fs.readFileSync(full, 'utf8');
      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      const fm = fmMatch ? fmMatch[1] : '';
      if (/^\s*draft\s*:\s*true\b/m.test(fm)) continue;

      const slug = path.basename(full).replace(/\.(md|mdx)$/i, '');
      const route = `/blog/${slug}/`;
      validRoutes.add(route);

      const ids = new Set(['main-content', 'site-header']);
      const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;
      const seenHeadingSlugs = new Map();
      for (const line of body.split(/\r?\n/)) {
        const hm = line.match(/^#{1,6}\s+(.+?)\s*#*$/);
        if (hm) {
          const base = slugifyHeading(hm[1]);
          if (base) {
            const count = seenHeadingSlugs.get(base) || 0;
            seenHeadingSlugs.set(base, count + 1);
            ids.add(count === 0 ? base : `${base}-${count}`);
          }
        }
      }
      for (const id of extractHtmlIds(body)) ids.add(id);
      addAnchors(route, ids);

      // 擷取 tags
      const inlineTags = fm.match(/^tags\s*:\s*\[([^\]]*)\]/m);
      if (inlineTags) {
        for (const t of inlineTags[1].split(',')) {
          const clean = t.trim().replace(/^['"]|['"]$/g, '');
          if (clean) tagSet.add(clean);
        }
      }
    }

    for (const tag of tagSet) {
      validRoutes.add(`/blog/tag/${tag}/`);
      validRoutes.add(`/blog/tag/${encodeURIComponent(tag)}/`);
    }

    // 3. 四大主題頁（src/lib/themes.ts）
    const themesPath = path.join(SRC_DIR, 'lib', 'themes.ts');
    if (fs.existsSync(themesPath)) {
      const themesText = fs.readFileSync(themesPath, 'utf8');
      const themeBlocks = themesText.match(/slug:\s*['"]([a-z0-9-]+)['"],\s*\n\s*name:/g) || [];
      for (const block of themeBlocks) {
        const m = block.match(/slug:\s*['"]([a-z0-9-]+)['"]/);
        if (m) {
          const route = `/topics/${m[1]}/`;
          validRoutes.add(route);
          addAnchors(route, [
            'main-content',
            'site-header',
            'learning-path-heading',
            'archive-heading',
          ]);
        }
      }
    }

    // 4. public/ 靜態 HTML 與靜態資源
    const publicFiles = walkFiles(PUBLIC_DIR, () => true);
    for (const full of publicFiles) {
      const rel = toPosix(path.relative(PUBLIC_DIR, full));
      if (rel.endsWith('/index.html')) {
        const route = `/${rel.slice(0, -'/index.html'.length)}/`;
        validRoutes.add(route);
        addAnchors(route, extractHtmlIds(fs.readFileSync(full, 'utf8')));
      } else {
        validStaticFiles.add(`/${rel}`);
      }
    }

    // 5. 已知建置期生成的檔案端點
    for (const ep of GENERATED_ENDPOINTS) validStaticFiles.add(ep);

    // 6. 擷取已知 Astro 舊轉址頁（供無 dist/ 時也能偵測 _redirects 多重跳轉）
    const knownLegacyTopicRedirects = [
      ['/topics/ai-workflow/', '/topics/work-ai/'],
      ['/topics/notebooklm/', '/topics/work-ai/'],
      ['/topics/ai-tech/', '/topics/work-ai/'],
      ['/topics/work-efficiency/', '/topics/work-ai/'],
      ['/topics/business-model/', '/topics/business-thinking/'],
      ['/topics/investment-market/', '/topics/business-thinking/'],
      ['/topics/career/', '/topics/learning-thinking/'],
      ['/topics/learning/', '/topics/learning-thinking/'],
      ['/topics/marketing/', '/topics/marketing-brand/'],
      ['/topics/personal-business/threads-growth/', '/topics/marketing-brand/'],
      ['/topics/personal-business/start-self-media/', '/topics/marketing-brand/'],
      ['/topics/marketing/seo-from-zero/', '/topics/marketing-brand/'],
      ['/topics/marketing/copywriting/', '/topics/marketing-brand/'],
      ['/topics/book-guides/', '/topics/'],
    ];
    for (const [from, to] of knownLegacyTopicRedirects) {
      astroRedirects.set(from, to);
    }
  } else {
    // 若有 dist/，仍補進 public/ 既有靜態檔避免漏掉任何未複製檔案
    for (const full of walkFiles(PUBLIC_DIR, () => true)) {
      const rel = toPosix(path.relative(PUBLIC_DIR, full));
      if (!rel.endsWith('/index.html') && rel !== '_redirects') {
        validStaticFiles.add(`/${rel}`);
      }
    }
    for (const ep of GENERATED_ENDPOINTS) validStaticFiles.add(ep);
  }

  return { hasDist, validRoutes, astroRedirects, validStaticFiles, pageAnchors };
}

// ---------------------------------------------------------------------------
// 2. 檢查 public/_redirects（301 目的地、多重跳轉、循環轉址）
// ---------------------------------------------------------------------------

function checkRedirects(inventory) {
  const errors = [];
  const warnings = [];
  const redirectMap = new Map(); // from -> { to, status, line, pending }
  const rules = [];

  if (!fs.existsSync(REDIRECTS_FILE)) {
    errors.push({
      location: 'public/_redirects:1',
      url: 'public/_redirects',
      type: '轉址設定檔遺失',
      suggestion: '請確認 public/_redirects 是否存在',
    });
    return { errors, warnings, redirectMap, ruleCount: 0 };
  }

  const rawLines = fs.readFileSync(REDIRECTS_FILE, 'utf8').split(/\r?\n/);
  const seenLower = new Map();
  let pendingCommentForNext = false;

  rawLines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const trimmed = raw.trim();
    if (!trimmed) {
      pendingCommentForNext = false;
      return;
    }
    if (trimmed.startsWith('#')) {
      if (trimmed.includes('@pending-confirm')) {
        pendingCommentForNext = true;
      }
      return;
    }

    const isPending = pendingCommentForNext;
    pendingCommentForNext = false;

    const parts = trimmed.split(/\s+/);
    if (parts.length < 2) {
      errors.push({
        location: `public/_redirects:${lineNo}`,
        url: trimmed,
        type: '301 規則格式不完整',
        suggestion: '格式應為：<來源路徑> <目標路徑> 301',
      });
      return;
    }

    const [from, to, status = '301'] = parts;

    if (!from.startsWith('/')) {
      errors.push({
        location: `public/_redirects:${lineNo}`,
        url: from,
        type: '301 來源路徑格式錯誤',
        suggestion: `來源路徑必須以 / 開頭，例如 /${from}`,
      });
    }

    if (!to.startsWith('/') && !/^https?:\/\//i.test(to)) {
      errors.push({
        location: `public/_redirects:${lineNo}`,
        url: to,
        type: '301 目標路徑格式錯誤',
        suggestion: '目標必須為以 / 開頭的站內路徑或完整 https:// 網址',
      });
    }

    if (!VALID_REDIRECT_STATUSES.has(status)) {
      errors.push({
        location: `public/_redirects:${lineNo}`,
        url: `${from} -> ${to} (${status})`,
        type: '301 狀態碼不合法',
        suggestion: '請改為 301（永久轉址）或合法轉址狀態碼（301/302/303/307/308）',
      });
    }

    const lowerFrom = from.toLowerCase();
    if (seenLower.has(lowerFrom)) {
      errors.push({
        location: `public/_redirects:${lineNo}`,
        url: from,
        type: '301 來源重複',
        suggestion: `與第 ${seenLower.get(lowerFrom)} 行重複，請移除其中一條以避免 Cloudflare 拒絕部署`,
      });
    } else {
      seenLower.set(lowerFrom, lineNo);
    }

    if (from === to) {
      errors.push({
        location: `public/_redirects:${lineNo}`,
        url: `${from} -> ${to}`,
        type: '循環轉址（自我導向）',
        suggestion: '移除此規則或改指向不同的最終頁面',
      });
    }

    const rule = { lineNo, from, to, status, pending: isPending };
    rules.push(rule);
    redirectMap.set(from, rule);
  });

  // 建立合併轉址圖（public/_redirects + Astro 靜態 301 轉址頁）以檢查跳轉鏈與循環
  const combinedGraph = new Map();
  for (const [from, rule] of redirectMap.entries()) {
    combinedGraph.set(from, { to: rule.to, source: `_redirects:${rule.lineNo}` });
  }
  for (const [from, to] of inventory.astroRedirects.entries()) {
    if (!combinedGraph.has(from)) {
      combinedGraph.set(from, { to, source: 'Astro 舊轉址頁' });
    }
  }

  for (const rule of rules) {
    if (/^https?:\/\//i.test(rule.to) && !SITE_ORIGIN_RE.test(rule.to)) {
      continue;
    }

    const destClean = stripQueryAndHash(rule.to.replace(SITE_ORIGIN_RE, ''));
    const destNormalized = normalizeRoute(destClean);

    // 1. 檢查循環轉址與多重跳轉（A -> B -> C）
    const chain = [rule.from];
    const visited = new Set([rule.from]);
    let current = destNormalized;
    let isLoop = false;
    let hops = 0;

    while (hops < 20) {
      const nextNode =
        combinedGraph.get(current) ||
        combinedGraph.get(ensureTrailingSlash(current)) ||
        (current.endsWith('/') ? combinedGraph.get(current.slice(0, -1)) : undefined);

      if (!nextNode) break;

      if (visited.has(current)) {
        chain.push(current);
        isLoop = true;
        break;
      }
      visited.add(current);
      chain.push(current);
      const nextClean = normalizeRoute(stripQueryAndHash(nextNode.to.replace(SITE_ORIGIN_RE, '')));
      if (visited.has(nextClean)) {
        chain.push(nextClean);
        isLoop = true;
        break;
      }
      current = nextClean;
      hops += 1;
    }

    if (isLoop) {
      errors.push({
        location: `public/_redirects:${rule.lineNo}`,
        url: `${rule.from} -> ${rule.to}`,
        type: '循環轉址 (Redirect Loop)',
        suggestion: `偵測到循環路徑 ${chain.join(' → ')}，請中斷循環並改指向最終實際頁面`,
      });
      continue;
    }

    if (hops >= 1) {
      chain.push(current);
      const finalExists =
        inventory.validRoutes.has(ensureTrailingSlash(current)) ||
        inventory.validStaticFiles.has(current);
      errors.push({
        location: `public/_redirects:${rule.lineNo}`,
        url: `${rule.from} -> ${rule.to}`,
        type: '多重跳轉 (Redirect Chain)',
        suggestion: finalExists
          ? `偵測到多層跳轉（${chain.join(' → ')}），請直接改為：${rule.from} ${ensureTrailingSlash(current)} ${rule.status}`
          : `偵測到多層跳轉（${chain.join(' → ')}），且最終目的地 ${current} 不存在，請改指向實際存在的頁面`,
      });
      continue;
    }

    // 2. 檢查目的地是否存在
    const destWithSlash = ensureTrailingSlash(destNormalized);
    const existsAsPage = inventory.validRoutes.has(destWithSlash);
    const existsAsFile = inventory.validStaticFiles.has(destNormalized);

    if (!existsAsPage && !existsAsFile) {
      const closest = findClosestCandidate(destWithSlash, inventory.validRoutes, 10);
      const record = {
        location: `public/_redirects:${rule.lineNo}`,
        url: `${rule.from} -> ${rule.to}`,
        type: rule.pending ? '301 目的地不存在（已標記待確認）' : '301 目的地不存在',
        suggestion: rule.pending
          ? `此規則已標記 @pending-confirm，請確認 ${rule.from} 的最終目的地並更新（目前指向 ${rule.to} 不存在）`
          : closest
            ? `目標頁面不存在；最接近的既有頁面為 ${closest}，請確認後修改`
            : '目標頁面不存在，請改指向實際存在的 /blog/.../ 或 /topics/.../ 頁面',
      };

      if (rule.pending) warnings.push(record);
      else errors.push(record);
      continue;
    }

    // 3. 檢查 trailingSlash（本站 trailingSlash = always）
    if (existsAsPage && !destNormalized.endsWith('/')) {
      errors.push({
        location: `public/_redirects:${rule.lineNo}`,
        url: `${rule.from} -> ${rule.to}`,
        type: '301 目的地缺少結尾斜線',
        suggestion: `本站設定 trailingSlash = always，請改為 ${destWithSlash}`,
      });
    }
  }

  return { errors, warnings, redirectMap, ruleCount: rules.length };
}

// ---------------------------------------------------------------------------
// 3. 掃描各類檔案的超連結
// ---------------------------------------------------------------------------

/**
 * 掃描 Markdown 文章（src/content/blog/**\/*.{md,mdx}）
 */
function scanMarkdownFiles() {
  const links = [];
  const files = walkFiles(BLOG_DIR, (_, name) => /\.(md|mdx)$/i.test(name)).sort();

  for (const full of files) {
    const rel = relFromRoot(full);
    const slug = path.basename(full).replace(/\.(md|mdx)$/i, '');
    const sourceRoute = `/blog/${slug}/`;
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);

    let inFrontmatter = false;
    let frontmatterClosed = false;
    let inCodeFence = false;
    let fenceMarker = '';

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      const line = lines[i];

      if (i === 0 && line.trim() === '---') {
        inFrontmatter = true;
        continue;
      }

      if (inFrontmatter) {
        if (line.trim() === '---') {
          inFrontmatter = false;
          frontmatterClosed = true;
          continue;
        }
        // 檢查 frontmatter 內的 image 與 sources url
        const imgMatch = line.match(/^\s*image\s*:\s*['"]?([^'"\s#]+)['"]?/);
        if (imgMatch && imgMatch[1].startsWith('/')) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl: imgMatch[1],
            sourceRoute,
            kind: 'markdown-frontmatter-image',
          });
        }
        const srcUrlMatch = line.match(/^\s*(?:-\s*)?url\s*:\s*['"]?(https?:\/\/[^'"\s]+)['"]?/);
        if (srcUrlMatch) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl: srcUrlMatch[1],
            sourceRoute,
            kind: 'markdown-frontmatter-source',
          });
        }
        continue;
      }

      if (frontmatterClosed || i > 0) {
        const fenceMatch = line.match(/^\s*(```+|~~~+)/);
        if (fenceMatch) {
          const marker = fenceMatch[1][0];
          if (!inCodeFence) {
            inCodeFence = true;
            fenceMarker = marker;
          } else if (marker === fenceMarker) {
            inCodeFence = false;
            fenceMarker = '';
          }
          continue;
        }
        if (inCodeFence) continue;

        // 移除行內反引號程式碼，避免程式碼範例造成誤判
        const cleaned = line.replace(/(`+)[^`]*?\1/g, '');

        // Markdown 連結與圖片 [text](url) / ![alt](url)
        const mdRe = /\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g;
        for (const m of cleaned.matchAll(mdRe)) {
          const rawUrl = m[1].replace(/^<|>$/g, '').trim();
          if (rawUrl) {
            links.push({
              location: `${rel}:${lineNo}`,
              rawUrl,
              sourceRoute,
              kind: 'markdown-link',
            });
          }
        }

        // Markdown reference link: [id]: url
        const refMatch = cleaned.match(/^\s*\[[^\]]+\]:\s*(<[^>]+>|\S+)/);
        if (refMatch) {
          const rawUrl = refMatch[1].replace(/^<|>$/g, '').trim();
          if (rawUrl) {
            links.push({
              location: `${rel}:${lineNo}`,
              rawUrl,
              sourceRoute,
              kind: 'markdown-ref-link',
            });
          }
        }

        // 內嵌 HTML href / src
        const htmlRe = /\b(href|src)=["']([^"']+)["']/gi;
        for (const m of cleaned.matchAll(htmlRe)) {
          const rawUrl = m[2].trim();
          if (rawUrl) {
            links.push({
              location: `${rel}:${lineNo}`,
              rawUrl,
              sourceRoute,
              kind: m[1].toLowerCase() === 'src' ? 'markdown-html-src' : 'markdown-html-href',
            });
          }
        }
      }
    }
  }

  return { links, fileCount: files.length };
}

/**
 * 掃描 Astro 頁面、版面與元件（src/pages, src/components, src/layouts）
 */
function scanAstroFiles() {
  const links = [];
  const dirs = ['pages', 'components', 'layouts'].map((d) => path.join(SRC_DIR, d));
  const files = dirs.flatMap((d) => walkFiles(d, (_, name) => name.endsWith('.astro'))).sort();

  // 這些檔案本身就是用來產生舊路徑 301 轉址頁，不將其 redirect 規則誤判成頁面超連結
  const redirectStubFiles = new Set([
    'src/pages/topics/[topic]/[slug].astro',
    'src/pages/blog/category/[category].astro',
    'src/pages/blog/page/[page].astro',
  ]);

  for (const full of files) {
    const rel = relFromRoot(full);
    if (redirectStubFiles.has(rel)) continue;

    // 推導頁面本身 route（供同頁 #anchor 驗證）
    let sourceRoute = null;
    if (rel.startsWith('src/pages/') && !rel.includes('[')) {
      const sub = rel.slice('src/pages/'.length);
      if (sub === 'index.astro') sourceRoute = '/';
      else if (sub.endsWith('/index.astro'))
        sourceRoute = `/${sub.slice(0, -'/index.astro'.length)}/`;
      else if (sub !== '404.astro') sourceRoute = `/${sub.replace(/\.astro$/, '')}/`;
    }

    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    let inStyle = false;
    let inBlockComment = false;
    let inHtmlComment = false;

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      let line = lines[i];

      if (/<style\b/i.test(line)) inStyle = true;
      if (inStyle) {
        if (/<\/style>/i.test(line)) inStyle = false;
        continue;
      }

      // 略過 HTML 註解 <!-- ... -->
      if (inHtmlComment) {
        const endIdx = line.indexOf('-->');
        if (endIdx === -1) continue;
        line = line.slice(endIdx + 3);
        inHtmlComment = false;
      }
      line = line.replace(/<!--[\s\S]*?-->/g, '');
      const htmlStart = line.indexOf('<!--');
      if (htmlStart !== -1) {
        line = line.slice(0, htmlStart);
        inHtmlComment = true;
      }

      // 略過 JSDoc / 多行註解 /* ... */
      if (inBlockComment) {
        const endIdx = line.indexOf('*/');
        if (endIdx === -1) continue;
        line = line.slice(endIdx + 2);
        inBlockComment = false;
      }
      line = line.replace(/\/\*[\s\S]*?\*\//g, '');
      const blockStart = line.indexOf('/*');
      if (blockStart !== -1) {
        line = line.slice(0, blockStart);
        inBlockComment = true;
      }

      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('//')) continue;

      // 1. HTML 屬性 href="..." / href='...'
      const attrRe = /\bhref=["']([^"']+)["']/g;
      for (const m of line.matchAll(attrRe)) {
        const rawUrl = m[1].trim();
        if (rawUrl && !isDynamicPlaceholder(rawUrl)) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl,
            sourceRoute,
            kind: 'astro-href',
          });
        }
      }

      // 2. Frontmatter 資料結構中的 href: '/...' 或 href: 'https://...'
      const propRe = /\bhref\s*:\s*['"]([^'"]+)['"]/g;
      for (const m of line.matchAll(propRe)) {
        const rawUrl = m[1].trim();
        if (rawUrl && !isDynamicPlaceholder(rawUrl)) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl,
            sourceRoute,
            kind: 'astro-data-href',
          });
        }
      }
    }
  }

  return { links, fileCount: files.length };
}

/**
 * 掃描導覽、頁尾、分類與主題設定檔（src/config, src/lib）
 */
function scanConfigAndLibFiles() {
  const links = [];
  const dirs = ['config', 'lib'].map((d) => path.join(SRC_DIR, d));
  const files = dirs.flatMap((d) => walkFiles(d, (_, name) => /\.(ts|js|mjs)$/i.test(name))).sort();

  for (const full of files) {
    const rel = relFromRoot(full);
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    let inBlockComment = false;

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      let line = lines[i];

      if (inBlockComment) {
        const endIdx = line.indexOf('*/');
        if (endIdx === -1) continue;
        line = line.slice(endIdx + 2);
        inBlockComment = false;
      }
      line = line.replace(/\/\*[\s\S]*?\*\//g, '');
      const blockStart = line.indexOf('/*');
      if (blockStart !== -1) {
        line = line.slice(0, blockStart);
        inBlockComment = true;
      }

      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('*')) continue;

      // 掃描 href: '...'（navigation.ts 頁首/頁尾/CTA、topic-curation.ts series.href 等）
      const hrefRe = /\bhref\s*:\s*['"]([^'"]+)['"]/g;
      for (const m of line.matchAll(hrefRe)) {
        const rawUrl = m[1].trim();
        if (rawUrl && !isDynamicPlaceholder(rawUrl)) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl,
            sourceRoute: null,
            kind: 'config-href',
          });
        }
      }

      // 掃描 url: 'https://...'（排除 JSON-LD @id 錨點與 siteConfig.url 網域根設定）
      if (rel !== 'src/config/site.ts' && rel !== 'src/config/entity.ts') {
        const urlRe = /\burl\s*:\s*['"]((?:\/|https?:\/\/)[^'"]+)['"]/g;
        for (const m of line.matchAll(urlRe)) {
          const rawUrl = m[1].trim();
          if (rawUrl && !isDynamicPlaceholder(rawUrl)) {
            links.push({
              location: `${rel}:${lineNo}`,
              rawUrl,
              sourceRoute: null,
              kind: 'config-url',
            });
          }
        }
      }
    }
  }

  return { links, fileCount: files.length };
}

/**
 * 掃描 public/ 靜態 HTML 頁面（例如 public/narrative-engine/index.html）
 */
function scanPublicHtmlFiles() {
  const links = [];
  const files = walkFiles(
    PUBLIC_DIR,
    (_, name) => name.endsWith('.html') && !SKIP_PUBLIC_HTML_RE.test(name)
  ).sort();

  for (const full of files) {
    const rel = relFromRoot(full);
    const pubRel = toPosix(path.relative(PUBLIC_DIR, full));
    const sourceRoute = pubRel.endsWith('/index.html')
      ? `/${pubRel.slice(0, -'/index.html'.length)}/`
      : `/${pubRel}`;

    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    let inJsonLd = false;

    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      const line = lines[i];

      if (/<script[^>]*type=["']application\/ld\+json["']/i.test(line)) {
        inJsonLd = true;
      }

      if (inJsonLd) {
        // 檢查 JSON-LD BreadcrumbList 的 "item": "https://www.billy4select.com/..."
        const itemRe = /"item"\s*:\s*"(https?:\/\/[^"]+)"/g;
        for (const m of line.matchAll(itemRe)) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl: m[1].trim(),
            sourceRoute,
            kind: 'public-html-jsonld',
          });
        }
        if (/<\/script>/i.test(line)) inJsonLd = false;
        continue;
      }

      // 掃描 <a href="..."> 與 <link rel="canonical" href="...">
      const anchorRe = /<a\b[^>]*\bhref=["']([^"']+)["']/gi;
      for (const m of line.matchAll(anchorRe)) {
        const rawUrl = m[1].trim();
        if (rawUrl) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl,
            sourceRoute,
            kind: 'public-html-href',
          });
        }
      }

      const canonicalRe = /<link\b[^>]*rel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/gi;
      for (const m of line.matchAll(canonicalRe)) {
        const rawUrl = m[1].trim();
        if (rawUrl) {
          links.push({
            location: `${rel}:${lineNo}`,
            rawUrl,
            sourceRoute,
            kind: 'public-html-canonical',
          });
        }
      }
    }
  }

  return { links, fileCount: files.length };
}

/**
 * 掃描 public/llms.txt 內的 Markdown 連結
 */
function scanLlmsTxt() {
  const links = [];
  const llmsPath = path.join(PUBLIC_DIR, 'llms.txt');
  if (!fs.existsSync(llmsPath)) return { links, fileCount: 0 };

  const lines = fs.readFileSync(llmsPath, 'utf8').split(/\r?\n/);
  const mdRe = /\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g;
  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1;
    for (const m of lines[i].matchAll(mdRe)) {
      const rawUrl = m[1].replace(/^<|>$/g, '').trim();
      if (rawUrl) {
        links.push({
          location: `public/llms.txt:${lineNo}`,
          rawUrl,
          sourceRoute: null,
          kind: 'public-llms-link',
        });
      }
    }
  }
  return { links, fileCount: 1 };
}

/**
 * 掃描建置後的 dist/**\/*.html（驗證所有實際渲染出的導覽、頁尾、文章、分類、標籤與錨點）
 */
function scanDistHtmlFiles(inventory) {
  const links = [];
  if (!inventory.hasDist) return { links, fileCount: 0 };

  const files = walkFiles(DIST_DIR, (full, name) => {
    if (!name.endsWith('.html')) return false;
    const rel = toPosix(path.relative(DIST_DIR, full));
    if (rel === '404.html' || rel === '404/index.html') return false;
    if (SKIP_PUBLIC_HTML_RE.test(name)) return false;
    return true;
  }).sort();

  let scannedPages = 0;

  for (const full of files) {
    const rel = toPosix(path.relative(DIST_DIR, full));
    const sourceRoute =
      rel === 'index.html'
        ? '/'
        : rel.endsWith('/index.html')
          ? `/${rel.slice(0, -'/index.html'.length)}/`
          : `/${rel}`;

    // 跳過 Astro 靜態產生的 301 轉址殼頁
    if (inventory.astroRedirects.has(sourceRoute)) continue;

    const html = fs.readFileSync(full, 'utf8');
    if (extractMetaRefreshTarget(html)) continue;

    scannedPages += 1;

    // 擷取所有 <a ... href="...">（排除 <script> 與 <style> 內容）
    const stripped = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

    const anchorRe = /<a\b[^>]*\bhref=["']([^"']+)["']/gi;
    const seenOnPage = new Set();
    for (const m of stripped.matchAll(anchorRe)) {
      const rawUrl = m[1].trim();
      if (!rawUrl || seenOnPage.has(rawUrl)) continue;
      seenOnPage.add(rawUrl);
      links.push({
        location: `dist/${rel} (頁面 ${sourceRoute})`,
        rawUrl,
        sourceRoute,
        kind: 'dist-rendered-href',
      });
    }
  }

  return { links, fileCount: scannedPages };
}

// ---------------------------------------------------------------------------
// 4. 驗證所有擷取到的站內連結與錨點
// ---------------------------------------------------------------------------

function resolveFinalRedirect(pathname, redirectMap, astroRedirects) {
  let current = normalizeRoute(pathname);
  const visited = new Set();
  for (let i = 0; i < 15; i++) {
    if (visited.has(current)) return null;
    visited.add(current);

    const r =
      redirectMap.get(current) ||
      redirectMap.get(ensureTrailingSlash(current)) ||
      (current.endsWith('/') ? redirectMap.get(current.slice(0, -1)) : undefined);
    if (r) {
      current = normalizeRoute(stripQueryAndHash(r.to.replace(SITE_ORIGIN_RE, '')));
      continue;
    }

    const ar = astroRedirects.get(current) || astroRedirects.get(ensureTrailingSlash(current));
    if (ar) {
      current = normalizeRoute(stripQueryAndHash(ar.replace(SITE_ORIGIN_RE, '')));
      continue;
    }
    break;
  }
  return current !== normalizeRoute(pathname) ? current : null;
}

function validateLinks(allLinks, inventory, redirectMap) {
  const errors = [];
  const externalUrls = new Map(); // url -> Set<location>
  const seenErrorKey = new Set();

  const recordError = (err) => {
    // 若同一頁面與同網址已在原始碼抓到，不再於 dist/ 重複輸出
    const dedupKey = `${err.sourceRoute || err.location}|${err.url}|${err.type}`;
    if (seenErrorKey.has(dedupKey)) return;
    seenErrorKey.add(dedupKey);
    errors.push(err);
  };

  for (const item of allLinks) {
    const raw = item.rawUrl.trim();
    if (!raw || raw === '#') continue;
    if (IGNORED_SCHEMES_RE.test(raw)) continue;

    // 判斷是否為外部網址或本站絕對網址
    let internalRaw = raw;
    if (/^https?:\/\//i.test(raw)) {
      if (SITE_ORIGIN_RE.test(raw)) {
        internalRaw = raw.replace(SITE_ORIGIN_RE, '') || '/';
      } else {
        if (!externalUrls.has(raw)) externalUrls.set(raw, new Set());
        externalUrls.get(raw).add(item.location);
        continue;
      }
    } else if (raw.startsWith('//')) {
      const fullExternal = `https:${raw}`;
      if (!externalUrls.has(fullExternal)) externalUrls.set(fullExternal, new Set());
      externalUrls.get(fullExternal).add(item.location);
      continue;
    }

    // 同頁錨點連結（#section-id）
    if (internalRaw.startsWith('#')) {
      const targetId = safeDecode(internalRaw.slice(1));
      if (!targetId) continue;
      if (!item.sourceRoute) continue; // 共用元件內的 #anchor 會透過 dist/ 實際渲染頁驗證

      const anchors = inventory.pageAnchors.get(ensureTrailingSlash(item.sourceRoute));
      if (anchors && !anchors.has(targetId)) {
        const closest = findClosestCandidate(targetId, anchors, 6);
        recordError({
          location: item.location,
          sourceRoute: item.sourceRoute,
          url: raw,
          type: '錨點 ID 不存在（同頁）',
          suggestion: closest
            ? `頁面 ${item.sourceRoute} 找不到 id="${targetId}"；最接近的 ID 為 #${closest}`
            : `頁面 ${item.sourceRoute} 找不到 id="${targetId}"，請確認標題或區塊 ID 是否正確`,
        });
      }
      continue;
    }

    // 非根相對路徑（例如相對檔案路徑）：若是站內有效路徑則補齊解析
    let resolvedPath = internalRaw;
    if (!internalRaw.startsWith('/')) {
      if (item.sourceRoute) {
        try {
          const u = new URL(internalRaw, `https://www.billy4select.com${item.sourceRoute}`);
          resolvedPath = `${u.pathname}${u.search}${u.hash}`;
        } catch {
          continue;
        }
      } else {
        continue;
      }
    }

    const { pathname, hash } = splitUrlParts(resolvedPath);
    const decodedPathname = normalizeRoute(safeDecode(pathname));
    const encodedPathname = normalizeRoute(pathname);

    // 靜態資源檢查（不誤判為頁面，同時確認實際檔案存在）
    if (
      STATIC_ASSET_EXT_RE.test(decodedPathname) ||
      decodedPathname.startsWith('/_astro/') ||
      decodedPathname.startsWith('/pagefind/') ||
      GENERATED_ENDPOINTS.has(decodedPathname)
    ) {
      if (
        !inventory.hasDist &&
        (decodedPathname.startsWith('/_astro/') ||
          decodedPathname.startsWith('/pagefind/') ||
          GENERATED_ENDPOINTS.has(decodedPathname))
      ) {
        continue;
      }
      if (
        !inventory.validStaticFiles.has(decodedPathname) &&
        !inventory.validStaticFiles.has(encodedPathname)
      ) {
        recordError({
          location: item.location,
          sourceRoute: item.sourceRoute,
          url: raw,
          type: '靜態資源不存在',
          suggestion: `找不到檔案 public${decodedPathname}，請確認檔名或路徑是否正確`,
        });
      }
      continue;
    }

    // 站內頁面存在性檢查
    const routeWithSlash = ensureTrailingSlash(decodedPathname);
    const encodedWithSlash = ensureTrailingSlash(encodedPathname);
    const existsAsPage =
      inventory.validRoutes.has(routeWithSlash) || inventory.validRoutes.has(encodedWithSlash);

    if (!existsAsPage) {
      // 是否指向舊版轉址路徑？（應改為直連最終頁）
      const finalTarget = resolveFinalRedirect(
        decodedPathname,
        redirectMap,
        inventory.astroRedirects
      );
      if (finalTarget && inventory.validRoutes.has(ensureTrailingSlash(finalTarget))) {
        const finalUrl = `${ensureTrailingSlash(finalTarget)}${hash ? `#${hash}` : ''}`;
        recordError({
          location: item.location,
          sourceRoute: item.sourceRoute,
          url: raw,
          type: '連向舊轉址路徑（建議直連最終頁）',
          suggestion: `請直接改連至最終頁面：${finalUrl}`,
        });
      } else {
        const closest = findClosestCandidate(routeWithSlash, inventory.validRoutes, 10);
        recordError({
          location: item.location,
          sourceRoute: item.sourceRoute,
          url: raw,
          type: '站內頁面不存在 (404)',
          suggestion: closest
            ? `最接近的既有頁面為 ${closest}，請確認後修正`
            : '找不到對應頁面，請改為實際存在的站內路徑或移除失效連結',
        });
      }
      continue;
    }

    // 跨頁錨點 ID 檢查（/path/#anchor）
    if (hash) {
      const targetId = safeDecode(hash);
      const anchors =
        inventory.pageAnchors.get(routeWithSlash) || inventory.pageAnchors.get(encodedWithSlash);
      if (anchors && !anchors.has(targetId)) {
        const closest = findClosestCandidate(targetId, anchors, 6);
        recordError({
          location: item.location,
          sourceRoute: item.sourceRoute,
          url: raw,
          type: '錨點 ID 不存在（跨頁）',
          suggestion: closest
            ? `目標頁 ${routeWithSlash} 找不到 id="${targetId}"；最接近的 ID 為 ${routeWithSlash}#${closest}`
            : `目標頁 ${routeWithSlash} 找不到 id="${targetId}"，請確認目標頁區塊或標題 ID`,
        });
      }
    }
  }

  return { errors, externalUrls };
}

// ---------------------------------------------------------------------------
// 5. 選配：外部網址線上檢查（--check-external）
// ---------------------------------------------------------------------------

async function checkExternalUrls(externalUrls) {
  const entries = [...externalUrls.entries()];
  const broken = [];
  const warned = [];
  let okCount = 0;

  const CONCURRENCY = 6;
  const TIMEOUT_MS = 10000;
  let cursor = 0;

  async function probe(url) {
    const headers = {
      'user-agent':
        'Mozilla/5.0 (compatible; Billy4SelectLinkChecker/1.0; +https://www.billy4select.com/)',
      accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    };

    const doFetch = async (method) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        return await fetch(url, {
          method,
          headers,
          redirect: 'follow',
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      let res = await doFetch('HEAD');
      if (res.status === 405 || res.status === 403 || res.status === 400 || res.status === 501) {
        res = await doFetch('GET');
      }
      return { status: res.status, error: null };
    } catch (err) {
      // HEAD 失敗時改試一次 GET
      try {
        const res = await doFetch('GET');
        return { status: res.status, error: null };
      } catch (err2) {
        return {
          status: 0,
          error: err2?.name === 'AbortError' ? '連線逾時 (10s)' : String(err2?.message || err),
        };
      }
    }
  }

  async function worker() {
    while (cursor < entries.length) {
      const idx = cursor++;
      const [url, locations] = entries[idx];
      const { status, error } = await probe(url);
      const locList = [...locations].slice(0, 3).join(', ');
      const extraCount = locations.size > 3 ? ` 等共 ${locations.size} 處` : '';

      if (status >= 200 && status < 400) {
        okCount += 1;
      } else if (status === 401 || status === 403 || status === 429 || status === 999) {
        warned.push({
          location: `${locList}${extraCount}`,
          url,
          type: `外部網站阻擋自動爬蟲 (HTTP ${status})`,
          suggestion: '請用瀏覽器人工點擊確認該外部網址是否可正常開啟',
        });
      } else {
        broken.push({
          location: `${locList}${extraCount}`,
          url,
          type: status ? `外部連結失效 (HTTP ${status})` : `外部連結無法連線 (${error})`,
          suggestion: '請確認外部網址是否已移除、改址，或替換為有效參考來源',
        });
      }
    }
  }

  console.log(`\n🌐 開始線上檢查 ${entries.length} 個不重複外部網址...`);
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, entries.length) }, () => worker()));
  return { total: entries.length, okCount, warned, broken };
}

// ---------------------------------------------------------------------------
// 6. 主程式與報表輸出
// ---------------------------------------------------------------------------

function printIssues(title, list, isError = true) {
  if (!list.length) return;
  const log = isError ? console.error : console.log;
  log(`\n${title}（共 ${list.length} 筆）：`);
  for (const item of list) {
    log(`  • 原始檔案位置：${item.location}`);
    log(`    原始網址：${item.url}`);
    log(`    錯誤類型：${item.type}`);
    log(`    建議修改方式：${item.suggestion}`);
  }
}

async function main() {
  const inventory = buildInventory();
  const redirectResult = checkRedirects(inventory);

  const mdScan = scanMarkdownFiles();
  const astroScan = scanAstroFiles();
  const configScan = scanConfigAndLibFiles();
  const publicHtmlScan = scanPublicHtmlFiles();
  const llmsScan = scanLlmsTxt();
  const distHtmlScan = scanDistHtmlFiles(inventory);

  // 先驗證原始碼（保留精確檔案與行號），再驗證 dist/（補足動態生成的連結與錨點）
  const allLinks = [
    ...mdScan.links,
    ...astroScan.links,
    ...configScan.links,
    ...publicHtmlScan.links,
    ...llmsScan.links,
    ...distHtmlScan.links,
  ];

  const { errors: linkErrors, externalUrls } = validateLinks(
    allLinks,
    inventory,
    redirectResult.redirectMap
  );

  const allErrors = [...redirectResult.errors, ...linkErrors];
  const allWarnings = [...redirectResult.warnings];

  let externalSummary = null;
  if (CHECK_EXTERNAL) {
    externalSummary = await checkExternalUrls(externalUrls);
    allWarnings.push(...externalSummary.warned);
    allErrors.push(...externalSummary.broken);
  }

  const elapsedMs = (performance.now() - startTime).toFixed(0);
  const modeLabel = inventory.hasDist ? '原始碼 + dist/ 建置產物' : '僅原始碼（尚未建置 dist/）';

  console.log(`\n🔗 全站超連結與 301 轉址檢查完成（模式：${modeLabel}，耗時 ${elapsedMs} ms）`);
  console.log(
    `   - 有效最終頁面：${inventory.validRoutes.size} 頁｜Astro 舊轉址殼頁：${inventory.astroRedirects.size} 頁`
  );
  console.log(
    `   - 掃描範圍：Markdown ${mdScan.fileCount} 篇、Astro ${astroScan.fileCount} 檔、導覽/設定 ${configScan.fileCount} 檔、public HTML ${publicHtmlScan.fileCount} 檔、llms.txt ${llmsScan.fileCount} 檔` +
      (inventory.hasDist ? `、dist HTML ${distHtmlScan.fileCount} 頁` : '')
  );
  console.log(
    `   - 檢查 301 規則：${redirectResult.ruleCount} 條｜站內/原始碼連結紀錄：${allLinks.length} 筆｜不重複外部網址：${externalUrls.size} 個`
  );

  if (externalSummary) {
    console.log(
      `   - 外部網址線上檢查：${externalSummary.okCount}/${externalSummary.total} 正常、${externalSummary.warned.length} 阻擋待人工確認、${externalSummary.broken.length} 失效`
    );
  } else {
    console.log('   - 提示：如需線上檢查外部網址，請執行 npm run check:links:external');
  }

  printIssues('⚠️  待確認項目／提醒（不阻斷建置）', allWarnings, false);
  printIssues('❌ 發現連結或轉址錯誤', allErrors, true);

  if (allErrors.length > 0) {
    console.error(`\n❌ 連結檢查未通過：共發現 ${allErrors.length} 個錯誤，已中止流程。`);
    process.exit(1);
  }

  console.log(
    allWarnings.length > 0
      ? `\n✅ 站內連結與 301 檢查通過（0 個錯誤，另有 ${allWarnings.length} 個待確認項目）。`
      : '\n✅ 站內連結與 301 檢查完全通過（0 個錯誤，0 個警告）！'
  );
}

main().catch((err) => {
  console.error('❌ check-links.mjs 執行失敗：', err);
  process.exit(1);
});
