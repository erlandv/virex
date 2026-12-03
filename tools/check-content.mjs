#!/usr/bin/env node
/**
 * 0.1 秒輕量文章檢查腳本（零外部依賴）
 * 僅使用 Node.js 內建模組（node:fs、node:path、node:perf_hooks），掃描 src/content/blog/*.md
 *
 * 用法：
 *   node tools/check-content.mjs
 *
 * 致命錯誤（Exit Code 1）：
 *   1. 缺少必填 frontmatter（title, description, publishedDate, author, category, pillar, matrixRole）
 *   2. YAML 語法異常（成對引號未閉合、frontmatter 未閉合、publishedDate / updatedDate 無法解析為合法日期、pillar / matrixRole 非法值）
 *   3. category 不在四大核心主題內
 *   4. 全文出現已停用的 kit.com
 *   5. /images/... 圖片不存在於 public/，或 /blog/...、/topics/... 內部連結指向不存在頁面或舊版路徑
 *   6. 正文缺少連往 /topics/.../ 四大核心主題頁的內部連結（防孤島頁）
 *   7. NARRATIVE ENGINE 附近誤出現「免費」字樣
 *   8. 標題、description、內文標題行（#）或 src/lib/ 主題與矩陣設定檔出現全形數字（０–９）
 *   9. 內文殘留未渲染的 LaTeX 公式（$$ 或 \frac、\text、\mathbf、\times、\div、\sum、\sqrt 等指令）
 *
 * 一般提醒（Exit Code 0，不阻斷）：
 *   1. 尚未生成 public/og/<slug>.png
 *   2. 尚未補齊 testedAt
 */

import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const startTime = performance.now();

const ROOT_DIR = process.cwd();
const BLOG_DIR = path.join(ROOT_DIR, 'src', 'content', 'blog');
const LIB_DIR = path.join(ROOT_DIR, 'src', 'lib');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const OG_DIR = path.join(PUBLIC_DIR, 'og');
const FULLWIDTH_DIGIT_RE = /[０-９]/;
const LATEX_BLOCK_RE = /\$\$/;
const LATEX_CMD_RE = /\\(frac|text|mathbf|times|div|sum|sqrt)\b/;

const REQUIRED_FIELDS = [
  'title',
  'description',
  'publishedDate',
  'author',
  'category',
  'pillar',
  'matrixRole',
];

const VALID_CATEGORIES = new Set([
  '工作方法與 AI',
  '個人品牌與內容經營',
  '商業思考與自我經營',
  '學習、職涯與個人成長',
]);

const VALID_TOPIC_SLUGS = new Set([
  'work-ai',
  'marketing-brand',
  'business-thinking',
  'learning-thinking',
]);

const VALID_PILLARS = new Set([
  'positioning',
  'ai-workflow',
  'threads',
  'seo',
  'monetization',
]);

const VALID_MATRIX_ROLES = new Set(['hub', 'diagnosis', 'howto', 'tool']);

const SITE_ORIGIN_RE = /^https?:\/\/(?:www\.)?billy4select\.com/i;

/**
 * 檢查引號是否成對閉合，並回傳去引號後的值；若未閉合則回傳 error。
 */
function parseQuotedScalar(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return { value: '', error: null };

  const firstChar = trimmed[0];
  if (firstChar === '"') {
    let closed = false;
    let endIdx = -1;
    for (let i = 1; i < trimmed.length; i++) {
      if (trimmed[i] === '\\') {
        i++; // 跳過跳脫字元
        continue;
      }
      if (trimmed[i] === '"') {
        closed = true;
        endIdx = i;
        break;
      }
    }
    if (!closed) {
      return { value: null, error: '雙引號未閉合' };
    }
    const trailing = trimmed.slice(endIdx + 1).trim();
    if (trailing && !trailing.startsWith('#')) {
      return { value: null, error: `雙引號後有多餘字元：${trailing}` };
    }
    const inner = trimmed
      .slice(1, endIdx)
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, '\\');
    return { value: inner, error: null };
  }

  if (firstChar === "'") {
    let closed = false;
    let endIdx = -1;
    for (let i = 1; i < trimmed.length; i++) {
      if (trimmed[i] === "'") {
        if (trimmed[i + 1] === "'") {
          i++; // YAML 單引號跳脫 ''
          continue;
        }
        closed = true;
        endIdx = i;
        break;
      }
    }
    if (!closed) {
      return { value: null, error: '單引號未閉合' };
    }
    const trailing = trimmed.slice(endIdx + 1).trim();
    if (trailing && !trailing.startsWith('#')) {
      return { value: null, error: `單引號後有多餘字元：${trailing}` };
    }
    const inner = trimmed.slice(1, endIdx).replace(/''/g, "'");
    return { value: inner, error: null };
  }

  // 行內陣列 [...] 簡易檢查括號與引號閉合
  if (firstChar === '[') {
    let inSingle = false;
    let inDouble = false;
    let depth = 0;
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i];
      if (inDouble) {
        if (ch === '\\') {
          i++;
        } else if (ch === '"') {
          inDouble = false;
        }
      } else if (inSingle) {
        if (ch === "'") {
          if (trimmed[i + 1] === "'") i++;
          else inSingle = false;
        }
      } else {
        if (ch === '"') inDouble = true;
        else if (ch === "'") inSingle = true;
        else if (ch === '[') depth++;
        else if (ch === ']') depth--;
      }
    }
    if (inDouble) return { value: null, error: '陣列內雙引號未閉合' };
    if (inSingle) return { value: null, error: '陣列內單引號未閉合' };
    if (depth !== 0) return { value: null, error: '陣列中括號未閉合' };
    return { value: trimmed, error: null };
  }

  // 去除未加引號值的行尾註解（須有空白在 # 之前）
  const commentIdx = trimmed.search(/\s+#/);
  const cleaned = commentIdx === -1 ? trimmed : trimmed.slice(0, commentIdx).trim();
  return { value: cleaned, error: null };
}

/**
 * 輕量 YAML Frontmatter 解析器（支援純量、多行區塊與縮排子項語法檢查）
 */
function parseFrontmatter(content) {
  const errors = [];
  if (!content.startsWith('---\n') && !content.startsWith('---\r\n')) {
    return {
      data: {},
      body: content,
      errors: ['檔案開頭缺少 YAML frontmatter 分隔線 (---)'],
    };
  }

  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    return {
      data: {},
      body: '',
      errors: ['YAML frontmatter 未正確以 --- 閉合'],
    };
  }

  const rawYaml = match[1];
  const body = content.slice(match[0].length);
  const lines = rawYaml.split(/\r?\n/);
  const data = {};

  let currentBlockKey = null;
  let blockIndent = null;
  let blockLines = [];

  function flushBlock() {
    if (currentBlockKey !== null) {
      data[currentBlockKey] = blockLines.join('\n').trim();
      currentBlockKey = null;
      blockIndent = null;
      blockLines = [];
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 2; // 第 1 行是開頭 ---
    const line = lines[i];

    // 多行區塊文字模式（| 或 >）
    if (currentBlockKey !== null) {
      if (line.trim() === '') {
        blockLines.push('');
        continue;
      }
      const indentMatch = line.match(/^(\s+)/);
      const indentLen = indentMatch ? indentMatch[1].length : 0;
      if (indentLen > 0 && (blockIndent === null || indentLen >= blockIndent)) {
        if (blockIndent === null) blockIndent = indentLen;
        blockLines.push(line.slice(blockIndent));
        continue;
      }
      flushBlock();
    }

    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    // 縮排行（陣列元素或巢狀物件欄位）
    if (/^\s+/.test(line)) {
      const subMatch = trimmed.match(/^(?:-\s+)?(?:([A-Za-z0-9_-]+)\s*:\s*)?(.*)$/);
      if (subMatch) {
        const subVal = subMatch[2] ?? '';
        if (subVal.startsWith('"') || subVal.startsWith("'")) {
          const { error } = parseQuotedScalar(subVal);
          if (error) {
            errors.push(`YAML 第 ${lineNo} 行語法異常：${error}`);
          }
        }
      }
      continue;
    }

    // 頂層 key: value
    const topMatch = line.match(/^([A-Za-z0-9_-]+)\s*:(.*)$/);
    if (!topMatch) {
      errors.push(`YAML 第 ${lineNo} 行無法解析：「${trimmed}」`);
      continue;
    }

    const key = topMatch[1];
    const rest = topMatch[2].trim();

    if (rest === '|' || rest === '>' || rest === '|-' || rest === '>-') {
      currentBlockKey = key;
      blockIndent = null;
      blockLines = [];
      continue;
    }

    if (rest === '') {
      // 可能是下一行開始的陣列或物件
      data[key] = '__NESTED__';
      continue;
    }

    const { value, error } = parseQuotedScalar(rest);
    if (error) {
      errors.push(`YAML 第 ${lineNo} 行（${key}）語法異常：${error}`);
      data[key] = null;
    } else {
      data[key] = value;
    }
  }

  flushBlock();

  return { data, body, errors };
}

/**
 * 驗證日期字串是否為合法日期（支援 YYYY-MM-DD 與 ISO 8601，並防範 2026-02-30 溢位）
 */
function isValidDateString(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return false;
  const s = raw.trim();

  // YYYY-MM-DD（或附帶時間 T...）
  const isoDateMatch = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/);
  if (isoDateMatch) {
    const year = Number(isoDateMatch[1]);
    const month = Number(isoDateMatch[2]);
    const day = Number(isoDateMatch[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return false;
    const probe = new Date(Date.UTC(year, month - 1, day));
    if (
      probe.getUTCFullYear() !== year ||
      probe.getUTCMonth() !== month - 1 ||
      probe.getUTCDate() !== day
    ) {
      return false;
    }
    const parsed = new Date(s);
    return !Number.isNaN(parsed.getTime());
  }

  // 其他可被 Date.parse 解析的日期格式（例如 YYYY/MM/DD）
  const parsed = new Date(s);
  return !Number.isNaN(parsed.getTime());
}

/**
 * 移除 Markdown 中的 fenced code blocks（``` 或 ~~~），避免程式碼範例造成誤報
 */
function stripCodeBlocks(markdown) {
  return markdown.replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, '');
}

/**
 * 擷取文章內所有連結與圖片路徑
 */
function extractLinksAndImages(body) {
  const cleaned = stripCodeBlocks(body);
  const imageRefs = new Set();
  const internalLinks = new Set();

  // 1. Markdown 圖片與連結 ![alt](url) / [text](url)（含巢狀圖片連結）
  const mdLinkRe = /\]\(\s*([^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g;
  for (const match of cleaned.matchAll(mdLinkRe)) {
    const rawUrl = match[1].replace(/^<|>$/g, '');
    const normalized = rawUrl.replace(SITE_ORIGIN_RE, '');

    if (normalized.startsWith('/images/')) {
      imageRefs.add(normalized);
    } else if (
      normalized.startsWith('/blog') ||
      normalized.startsWith('/topics')
    ) {
      internalLinks.add(normalized);
    }
  }

  // 2. HTML src="..." / href="..."
  const htmlAttrRe = /\b(src|href)=["']([^"']+)["']/gi;
  for (const match of cleaned.matchAll(htmlAttrRe)) {
    const rawUrl = match[2].trim();
    const normalized = rawUrl.replace(SITE_ORIGIN_RE, '');

    if (normalized.startsWith('/images/')) {
      imageRefs.add(normalized);
    } else if (
      normalized.startsWith('/blog') ||
      normalized.startsWith('/topics')
    ) {
      internalLinks.add(normalized);
    }
  }

  return { imageRefs: [...imageRefs], internalLinks: [...internalLinks] };
}

function checkImageExists(imageUrl) {
  const withoutQueryHash = imageUrl.split(/[?#]/)[0];
  let decoded;
  try {
    decoded = decodeURIComponent(withoutQueryHash);
  } catch {
    decoded = withoutQueryHash;
  }
  const relPath = decoded.replace(/^\/+/, '');
  const fullPath = path.join(PUBLIC_DIR, relPath);
  return fs.existsSync(fullPath);
}

/**
 * 檢查 NARRATIVE ENGINE 同行附近（前後約 60 字元）是否誤出現「免費」字樣
 */
function hasNarrativeEngineFreeWarning(cleanedBody) {
  const re = /NARRATIVE\s*ENGINE/gi;
  for (const line of cleanedBody.split('\n')) {
    for (const match of line.matchAll(re)) {
      const idx = match.index ?? 0;
      const start = Math.max(0, idx - 60);
      const end = Math.min(line.length, idx + match[0].length + 60);
      const windowText = line.slice(start, end);
      if (/免費/.test(windowText)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * 檢查文章 frontmatter（title / description）與內文標題行（# 開頭）是否出現全形數字（０–９）
 */
function findFullwidthDigitsInBlog(content, relPath) {
  const hits = [];
  const lines = content.split(/\r?\n/);

  let inFrontmatter = false;
  let frontmatterClosed = false;
  let currentTopKey = null;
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
        currentTopKey = null;
        continue;
      }

      if (!/^\s+/.test(line)) {
        const keyMatch = line.match(/^([A-Za-z0-9_-]+)\s*:/);
        currentTopKey = keyMatch ? keyMatch[1] : null;
      }

      if (
        (currentTopKey === 'title' || currentTopKey === 'description') &&
        FULLWIDTH_DIGIT_RE.test(line)
      ) {
        hits.push(
          `${relPath}:${lineNo} frontmatter ${currentTopKey} 出現全形數字（請改為半形 0-9）：「${line.trim()}」`
        );
      }
      continue;
    }

    // 內文區段（略過 fenced code blocks）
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

      if (!inCodeFence && /^\s*#{1,6}\s/.test(line) && FULLWIDTH_DIGIT_RE.test(line)) {
        hits.push(
          `${relPath}:${lineNo} 內文標題出現全形數字（請改為半形 0-9）：「${line.trim()}」`
        );
      }
    }
  }

  return hits;
}

/**
 * 移除行內反引號程式碼（`...` 或 ``...``），避免程式碼片段造成誤報
 */
function stripInlineCode(line) {
  return line.replace(/(`+)[^`]*?\1/g, '');
}

/**
 * 檢查文章內文是否殘留未渲染的 LaTeX 公式（$$ 或 \frac、\text 等數學指令）
 * 自動跳過 YAML frontmatter、fenced code blocks（``` / ~~~）與行內反引號程式碼
 */
function findUnrenderedLatexInBlog(content, relPath) {
  const hits = [];
  const lines = content.split(/\r?\n/);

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

      const cleanedLine = stripInlineCode(line);
      const hasBlockMath = LATEX_BLOCK_RE.test(cleanedLine);
      const cmdMatch = cleanedLine.match(LATEX_CMD_RE);

      if (hasBlockMath || cmdMatch) {
        const reason = hasBlockMath
          ? '殘留未渲染的區塊公式標記（$$）'
          : `殘留未渲染的 LaTeX 數學指令（${cmdMatch[0]}）`;
        hits.push(
          `${relPath}:${lineNo} 內文${reason}（請改寫為純文字或語意 HTML 算式）：「${line.trim()}」`
        );
      }
    }
  }

  return hits;
}

/**
 * 檢查 src/lib/ 下的主題與矩陣設定檔是否出現全形數字（０–９）
 */
function scanLibFullwidthDigits() {
  const results = [];
  if (!fs.existsSync(LIB_DIR)) return results;

  const libFiles = fs
    .readdirSync(LIB_DIR)
    .filter((f) => f.endsWith('.ts') || f.endsWith('.js') || f.endsWith('.mjs'))
    .sort();

  for (const filename of libFiles) {
    const fullPath = path.join(LIB_DIR, filename);
    const relPath = path.posix.join('src', 'lib', filename);
    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split(/\r?\n/);
    const messages = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (FULLWIDTH_DIGIT_RE.test(line)) {
        messages.push(
          `${relPath}:${i + 1} 設定檔出現全形數字（請改為半形 0-9）：「${line.trim()}」`
        );
      }
    }

    if (messages.length > 0) {
      results.push({ file: relPath, messages });
    }
  }

  return results;
}

function main() {
  if (!fs.existsSync(BLOG_DIR)) {
    console.error(`❌ 找不到文章目錄：${BLOG_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .sort();

  const validBlogSlugs = new Set(
    files.map((f) => f.replace(/\.(md|mdx)$/i, ''))
  );

  const fatalErrors = []; // { file, messages: string[] }
  const missingOg = [];
  const missingTestedAt = [];

  for (const filename of files) {
    const slug = filename.replace(/\.(md|mdx)$/i, '');
    const fullPath = path.join(BLOG_DIR, filename);
    const relPath = path.posix.join('src', 'content', 'blog', filename);
    const content = fs.readFileSync(fullPath, 'utf8');
    const fileErrors = [];

    // 1. 解析 Frontmatter 與 YAML 語法
    const { data, body, errors: yamlErrors } = parseFrontmatter(content);
    for (const err of yamlErrors) {
      fileErrors.push(err);
    }

    // 2. 必填欄位檢查
    for (const field of REQUIRED_FIELDS) {
      const val = data[field];
      if (
        val === undefined ||
        val === null ||
        val === '' ||
        val === '__NESTED__'
      ) {
        fileErrors.push(`缺少必填 frontmatter 欄位：${field}`);
      }
    }

    // 3. 日期欄位合法性
    if (
      data.publishedDate &&
      data.publishedDate !== '__NESTED__' &&
      !isValidDateString(data.publishedDate)
    ) {
      fileErrors.push(
        `publishedDate 無法解析為合法日期：「${data.publishedDate}」`
      );
    }
    if (
      data.updatedDate &&
      data.updatedDate !== '__NESTED__' &&
      !isValidDateString(data.updatedDate)
    ) {
      fileErrors.push(
        `updatedDate 無法解析為合法日期：「${data.updatedDate}」`
      );
    }

    // 4. category 必須屬於四大核心主題
    if (
      data.category &&
      data.category !== '__NESTED__' &&
      !VALID_CATEGORIES.has(data.category)
    ) {
      fileErrors.push(
        `category 不在四大核心主題內：「${data.category}」（允許值：${[...VALID_CATEGORIES].join(' / ')}）`
      );
    }

    // 5. pillar / matrixRole 枚舉值驗證
    if (
      data.pillar &&
      data.pillar !== '__NESTED__' &&
      !VALID_PILLARS.has(data.pillar)
    ) {
      fileErrors.push(`pillar 值無效：「${data.pillar}」`);
    }
    if (
      data.matrixRole &&
      data.matrixRole !== '__NESTED__' &&
      !VALID_MATRIX_ROLES.has(data.matrixRole)
    ) {
      fileErrors.push(`matrixRole 值無效：「${data.matrixRole}」`);
    }

    // 6. 禁用已停用的 kit.com
    if (/kit\.com/i.test(content)) {
      fileErrors.push('文內出現已停用的 kit.com 連結或網域（請改用 Substack）');
    }

    // 7. Frontmatter image 欄位檢查
    if (
      typeof data.image === 'string' &&
      data.image.startsWith('/images/') &&
      !checkImageExists(data.image)
    ) {
      fileErrors.push(`frontmatter image 圖片不存在：${data.image}`);
    }

    // 8. 文內圖片、內部連結、孤島頁與品牌規範檢查
    const { imageRefs, internalLinks } = extractLinksAndImages(body);
    let hasTopicHubLink = false;

    for (const imgUrl of imageRefs) {
      if (!checkImageExists(imgUrl)) {
        fileErrors.push(`文內圖片不存在於 public/：${imgUrl}`);
      }
    }

    for (const linkUrl of internalLinks) {
      const cleanPath = linkUrl.split(/[?#]/)[0];

      if (cleanPath === '/blog' || cleanPath === '/blog/') {
        continue;
      }
      if (cleanPath.startsWith('/blog/')) {
        const rest = cleanPath.slice('/blog/'.length).replace(/\/+$/, '');
        if (!rest || rest.includes('/') || !validBlogSlugs.has(rest)) {
          fileErrors.push(`無效的 /blog/ 內部連結：${linkUrl}`);
        }
        continue;
      }

      if (cleanPath === '/topics' || cleanPath === '/topics/') {
        hasTopicHubLink = true;
        continue;
      }
      if (cleanPath.startsWith('/topics/')) {
        const rest = cleanPath.slice('/topics/'.length).replace(/\/+$/, '');
        if (!VALID_TOPIC_SLUGS.has(rest)) {
          fileErrors.push(
            `無效或舊版的 /topics/ 內部連結：${linkUrl}（僅允許 work-ai / marketing-brand / business-thinking / learning-thinking）`
          );
        } else {
          hasTopicHubLink = true;
        }
      }
    }

    if (!hasTopicHubLink) {
      fileErrors.push(
        '正文缺少連往 /topics/.../ 四大核心主題頁的內部連結（防孤島頁）'
      );
    }

    const cleanedBody = stripCodeBlocks(body);
    if (hasNarrativeEngineFreeWarning(cleanedBody)) {
      fileErrors.push(
        'NARRATIVE ENGINE 附近出現「免費」字樣，請確認是否違反品牌定位規範'
      );
    }

    // 9. 全形數字檢查（frontmatter title / description 與內文標題行）
    const fullwidthHits = findFullwidthDigitsInBlog(content, relPath);
    for (const hit of fullwidthHits) {
      fileErrors.push(hit);
    }

    // 10. 未渲染 LaTeX 公式檢查（排除 fenced code blocks 與行內反引號）
    const latexHits = findUnrenderedLatexInBlog(content, relPath);
    for (const hit of latexHits) {
      fileErrors.push(hit);
    }

    if (fileErrors.length > 0) {
      fatalErrors.push({ file: relPath, messages: fileErrors });
    }

    // 一般提醒（不阻斷）
    const ogPath = path.join(OG_DIR, `${slug}.png`);
    if (!fs.existsSync(ogPath)) {
      missingOg.push(slug);
    }
    if (!data.testedAt || data.testedAt === '__NESTED__') {
      missingTestedAt.push(slug);
    }
  }

  // 10. 檢查 src/lib/ 主題與矩陣設定檔全形數字
  const libFullwidthErrors = scanLibFullwidthDigits();
  for (const item of libFullwidthErrors) {
    fatalErrors.push(item);
  }

  const elapsedMs = (performance.now() - startTime).toFixed(1);

  console.log(
    `🔍 輕量文章檢查完成：共掃描 ${files.length} 篇文章與 src/lib/ 設定檔（耗時 ${elapsedMs} ms）`
  );

  // 輸出一般提醒
  if (missingOg.length > 0 || missingTestedAt.length > 0) {
    console.log('\n⚠️  一般提醒（不阻斷，Exit Code 0）：');
    if (missingOg.length > 0) {
      console.log(
        `  - 尚未生成 OG 預覽圖（${missingOg.length} 篇）：${missingOg.join(', ')}`
      );
    }
    if (missingTestedAt.length > 0) {
      console.log(
        `  - 尚未補齊 testedAt（${missingTestedAt.length} 篇）：${missingTestedAt.slice(0, 10).join(', ')}${missingTestedAt.length > 10 ? ` ...等共 ${missingTestedAt.length} 篇` : ''}`
      );
    }
  }

  // 輸出致命錯誤
  if (fatalErrors.length > 0) {
    const totalErrorCount = fatalErrors.reduce(
      (sum, item) => sum + item.messages.length,
      0
    );
    console.error(
      `\n❌ 發現 ${totalErrorCount} 個致命錯誤（分佈於 ${fatalErrors.length} 個檔案）：`
    );
    for (const item of fatalErrors) {
      console.error(`\n  📄 ${item.file}`);
      for (const msg of item.messages) {
        console.error(`     - ${msg}`);
      }
    }
    process.exit(1);
  }

  console.log('\n✅ 全站文章檢查通過，0 個致命錯誤！');
  process.exit(0);
}

main();
