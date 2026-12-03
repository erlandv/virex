# AI 專案工作上下文（virex1）

> **跨對話交接守則**：
> 1. **每次新對話動工前**：同步 `origin/main` 後，**優先閱讀本檔**即可掌握全站架構與最新進度，無需重掃全站檔案。
> 2. **每次修改完成後**：**必須同步更新本檔**（更新「最後更新日期」「內容現況快照」「待辦清單狀態」與「最近修改紀錄」），確保不同 AI 對話之間進度 100% 一致。

- **最後更新**：2026-12-03（完成全站 92→70 篇文章重整、四大分類調整、301 轉址與 42 篇文章標題更新並合併 PR #80 上線）
- **專案倉庫**：`billy4select/virex1`
- **正式網站**：`https://www.billy4select.com`（比利陳｜行銷裡的路人甲）
- **技術棧**：Astro 5 + Tailwind CSS v4 + Cloudflare Pages（Wrangler）+ Pagefind 全文檢索 + Satori OG 圖產生器
- **設計規範書**：根目錄 `DESIGN.md`（風格 B：俐落工具書／現代知識庫＋Emil Kowalski 設計工程原則；凡前端畫面與元件修改前必讀）
- **主要作者**：比利陳｜行銷裡的路人甲（`src/config/site.ts`）

---

## 1. 常用指令與驗證方式

- **輕量文章檢查（首選，約 0.1 秒、零依賴）**：`node tools/check-content.mjs`
- 開發預覽：`npm run dev`
- 靜態檢查（Lint + Prettier + Astro Type Check，僅改程式碼時使用）：`npm run check`
- 正式建置（含 prebuild 轉址/OG 檢查 + Pagefind，正式部署由 Cloudflare Pages 負責）：`npm run build`
- 單獨補齊 OG 圖：`npm run og`

> **省算力鐵律**：凡「僅修改 Markdown 文章、圖片/SVG、內鏈或文件」的任務，一律**只執行 `node tools/check-content.mjs`** 驗證，**嚴禁無故執行 `npm install`、`npm ci`、`npm run check` 與 `npm run build`**；單次修改超過 3 個檔案一律寫臨時腳本批次處理並於執行後刪除。
> **上線鐵律**：未經使用者明確回覆「可以上線」，**禁止** `git push`、`npm run deploy`、`wrangler deploy`。
> **禁區檔案**：`astro.config.mjs`、`src/config/site.ts`（`url`）、`wrangler.jsonc`、`src/pages/robots.txt.ts`、`public/_redirects`、`tools/check-redirects.mjs`、`public/ads.txt`、`googlec0026ef1195a0d98.html`（含 `public/`）、`BaseLayout.astro` 的 GTM／廣告碼一律禁止更動。

---

## 2. 內容現況快照（截至 2026-12-03）

- **文章總數**：**70 篇**（`src/content/blog/*.md`，`draft: false`；由 92 篇整併 18 篇並下架 4 篇）
- **四大核心主題分布**（定義於 `src/lib/themes.ts`，既有 `/topics/<slug>/` 網址維持不變）：
  - `工作方法與 AI`（`work-ai`）：21 篇
  - `個人品牌與內容經營`（`marketing-brand`）：24 篇
  - `商業思考與自我經營`（`business-thinking`）：12 篇
  - `學習、職涯與個人成長`（`learning-thinking`）：13 篇
- **文章矩陣（Pillar × MatrixRole）**：70/70 篇已具備 `pillar` 與 `matrixRole`，`src/lib/topic-curation.ts` 提供 `articleOutcomes`（70/70）、`topics` 與 `getArticleTopicCluster()`，`src/lib/content-matrix.ts` 提供 `getMatrixNavigation()`。
- **E-E-A-T 實測證據**：45/70 篇已具備 `testedAt`（25 篇未填，含書籍導讀、觀念型與 AI 工作團隊系列）。
- **視覺與 OG 圖資產**：`public/og/` 已涵蓋全站 **70/70 篇（100%）**。
- **全站重整進度**：已依《全站 92 篇文章盤點與 Antigravity 執行清單》完成 18 篇內容整併與 301 轉址（並修正既有 20 條舊轉址避免 redirect chain）、4 篇下架移除索引、全站四大分類改名與文章歸類、首頁／開始這裡／知識地圖／導覽列／`llms.txt` 同步更新。

---

## 3. 全站盤點待辦清單

### P0｜緊急與高風險修正（已完成）
- [x] **Threads 沒流量重疊整併**：將低流量重疊文整併至 `threads-no-traffic-diagnosis` 或 `threads-not-pro`，並設定轉址與內鏈導流。
- [x] **補齊 6 篇缺 OG 圖的文章預覽圖**。
- [x] **補齊 2 張知識沉澱 SVG 插圖**。
- [x] **批次清理 84 篇文章共 116 條舊 `/topics/` 內鏈**。

### P1｜結構與體驗優化（已完成）
- [x] **統一全站四大主題敘事與 `llms.txt`**。
- [x] **清理並補齊 `topic-curation.ts`（90/90）與 `pillar` 欄位（90/90）**。
- [x] **釐清 5 組中度重疊文章角色分工與雙向導流**。
- [x] **重構 `/start-here/` 為 5 條學習路徑（15 個已驗證起點）與底部快捷入口**（`9b23a3a`）。

### P2｜長期優化：分批深化與收尾
- [x] **批次 A（E-E-A-T 實測證據補齊）**：為 19 篇工具／工作流／平台／數據診斷文章補齊 `testedAt`、`testNotes` 與官方 `sources`（`838ac43`）。
- [x] **批次 B（行銷/SEO 薄內容 4 篇深化）**：深化 `free-seo-tools`、`ig-insights-report-guide`、`website-speed-seo-checks`、`ad-fatigue-frequency-creative-rotation`（`69acd1b`）。
- [x] **批次 C（商業/知識管理薄內容 3 篇深化）**：深化 `sales-forecast-4-methods`、`analyze-company-strategy-public-info`、`personal-knowledge-system-minimal`（`7ff80da`）。
- [x] **批次 D（SaaS 模板殘留清理）**：已完成第 1–3 類無效／孤兒檔與 Virex 原生 SaaS 模板殘留清理（共 116 個檔案，並移除 `src/content.config.ts` 未使用的 `changelog` 集合）。

### P3｜成長與轉換優化
- [x] **P3-0（收尾同步）**：在 `src/lib/topic-curation.ts` 補齊 `pricing-strategy-value-based-guide` 與 `mvp-validation-and-break-even-guide` 的 `articleOutcomes` 摘要，並同步 `AI_CONTEXT.md` 全站 92 篇／商業與經營思考 9 篇數據。
- [x] **P3-1（自動化防呆）**：擴充 `tools/check-content.mjs` 自動檢查「文章內文至少包含 1 條 `/topics/.../` 主題頁連結（防孤島頁）」與「`NARRATIVE ENGINE` 附近是否誤寫免費」。
- [ ] **P3-2（轉換動線 CTA 優化）**：盤點 4 篇 `*-start-guide.md` 與高意向文章，將文末／文中 CTA 改為貼合該篇痛點的導流鉤子（連往 `/resources/` 模板或 Substack 電子報）。
- [ ] **P3-3（商業與經營思考進階擴充）**：在「商業與經營思考」分類（目前 9 篇）補寫 3 篇高搜尋意圖長文（一人公司最小財報、免費與付費內容邊界、以終為始／離錢最近專案取捨）。
- [ ] **P3-4（長尾流量互動工具）**：新增 1 支輕量前端互動計算機（如損益兩平 ROAS／定價試算器），計算結果導向對應教學與電子報。
- [x] **P3-5（盤點異常批次修復）**：已完成前 5 項優先清單與高確定性結構修復（24＋1 篇分類／主題連結、6 篇書評日期倒置、`themes.ts` 與 `start-here.astro` 脫鉤標題／摘要同步、`topic-curation.ts` 4 處舊 `series.href` 與 3 筆極短摘要、零入站孤島歸零、2 篇低出站補內鏈）。
- [ ] **P3-6（分項評估與執行）**：四項工作分開追蹤，不以其中一項完成代表整體結案：
  - [ ] ① **8 篇短篇薄內容深化**（內文少於 1,000 字）：尚未執行，需先逐篇判斷搜尋意圖、文章任務與是否有值得補充的實際內容，不以字數作為唯一擴寫理由。
  - [x] ② **6 組重疊文章定位檢查與調整（第一輪完成）**：共檢查 22 篇文章，修改 11 篇正文，另 11 篇檢查後保留原文；第一輪修訂稿已套用，詳見 2026-12-03 最近修改紀錄。後續若實際閱讀或網站數據發現仍有重複，再針對問題處理，不預設需要第二輪。
  - [ ] ③ **14 篇時效文章季度覆核與 35 篇 `testedAt` 補齊**：尚未執行。覆核時確認資訊是否仍有效；只有確實有親自測試或可核實的測試紀錄才填寫 `testedAt`，不得為了補齊欄位而虛構測試日期。
  - [ ] ④ **`topic-curation.ts`／`themes.ts` 短摘要檢查**：尚未評估是否需要將其餘短摘要延長至 35–55 字；先檢查摘要是否足以說明文章內容與讀者收穫，再決定是否修改，不以字數達標為目的。
  
  已完成的其他收尾：`author` 全站統一為「比利陳｜行銷裡的路人甲」、7 處跨頁按鈕微文案對齊「全部 {N} 篇」。

---

## 4. 最近修改紀錄（每次修改完必填，保留最近 10 筆）

| 日期 | 任務摘要 | 改動檔案 | 狀態 |
| --- | --- | --- | --- |
| 2026-12-03 | 批次更新 42 篇保留文章 frontmatter `title`（同步更新頁面 H1 與 SEO `<title>`，未更動正文、slug、description 與分類），並將 PR #80（`content-restructure-third-choice`）合併至 `main` 上線（`check-content.mjs` 0 致命錯誤） | `src/content/blog/*.md` (42 篇), `AI_CONTEXT.md` | 已上線 (PR #80) |
| 2026-12-03 | 依《全站 92 篇文章盤點與 Antigravity 執行清單》於分支 `content-restructure-third-choice` 執行全站內容重整（92→70 篇）：18 篇內容整併至 11 篇目標文並新增 36 條 301 轉址（同步修正 20 條既有舊轉址避免 redirect chain、移除 2 條失效舊轉址）、下架 4 篇（`ig-insights-report-guide` 僅吸收通用觀念，其餘 3 篇直接移除索引）；更新四大分類為「工作方法與 AI / 個人品牌與內容經營 / 商業思考與自我經營 / 學習、職涯與個人成長」，並同步更新 `themes.ts`、`topic-curation.ts`、`content-matrix.ts`、`navigation.ts`、`index.astro`、`start-here.astro`、`topics/index.astro`、`llms.txt`、`check-content.mjs` 與全站 70 篇內鏈 | `src/content/blog/*.md` (刪除 22 篇、更新 61 篇), `src/lib/themes.ts`, `src/lib/topic-curation.ts`, `src/lib/content-matrix.ts`, `src/config/navigation.ts`, `src/pages/index.astro`, `src/pages/start-here.astro`, `src/pages/topics/index.astro`, `public/_redirects`, `public/llms.txt`, `tools/check-content.mjs`, `AI_CONTEXT.md` | 已上線 (PR #80) |
| 2026-12-03 | 套用 `virex1-article-revisions-2026-12-03.zip` 第一輪六組文章正文修訂稿，覆蓋對應的 11 篇 `src/content/blog/*.md` 文章，並將其中 8 篇 `author` 同步統一回 `"比利陳｜行銷裡的路人甲"`（`check-content.mjs` 0 致命錯誤） | `src/content/blog/*.md` (11 篇), `AI_CONTEXT.md` | 已上線 |
| 2026-12-02 | 統一全站 92 篇文章 `author` frontmatter（批次更新 76 篇 `比利陳 Billy Chen` → `比利陳｜行銷裡的路人甲`，保留原有 16 篇不變）與站點作者預設值（`site.ts`、`SEO.astro`、`Header.astro`、`sync-series-chrome.mjs`）；並將 `index.astro`、`start-here.astro`、`topics/[topic].astro`、`Header.astro` 共 7 處跨頁導引按鈕微文案對齊 `DESIGN.md` 第 6 節「全部 {N} 篇」與 `tabular-nums` | `src/content/blog/*.md` (76 篇), `src/config/site.ts`, `src/components/common/SEO.astro`, `src/components/layout/Header.astro`, `src/pages/index.astro`, `src/pages/start-here.astro`, `src/pages/topics/[topic].astro`, `tools/sync-series-chrome.mjs`, `AI_CONTEXT.md` | 已上線 (`9c9e589`) |
| 2026-12-02 | 完成盤點優先清單收尾與所有高確定性結構修復：修正 `content-channel-trust-growth.md` 非標準分類；同步 `start-here.astro` 6 處脫鉤標題與 `themes.ts` 起點摘要；補齊 `threads-what-to-post`、`ai-work-start-guide`、`lesson-01/02`、`audience-broad-or-focused`、`how-ai-changes-cost-and-competition` 內鏈（零入站孤島與低出站雙雙歸零）；修正 `topic-curation.ts` 4 處舊版 `series.href` 與 3 筆極短摘要（`check-content.mjs` 0 致命錯誤） | `src/pages/start-here.astro`, `src/lib/themes.ts`, `src/lib/topic-curation.ts`, `src/content/blog/*.md` (7 篇), `AI_CONTEXT.md` | 已上線 (`64e4455`) |
| 2026-12-02 | 完成全站 92 篇文章盤點報告（`reports/articles-audit.md`）並批次修復盤點異常：補齊／修正 24 篇文章 `category` 與四大主題頁連結（4 處舊 `/topics/` 替換、16 篇文末補主題頁內鏈）、修正 6 篇書籍導讀 `updatedDate < publishedDate` 倒置、同步 `src/lib/themes.ts` 13 處脫鉤標題與 3 處學習成果摘要（`check-content.mjs` 0 致命錯誤） | `reports/articles-audit.md`, `src/content/blog/*.md` (30 篇), `src/lib/themes.ts`, `AI_CONTEXT.md` | 已上線 (`c15d57f`) |
| 2026-12-02 | 改寫全站殘留未渲染 LaTeX 公式（`mvp-validation-and-break-even-guide.md` 共 3 處）為符合風格 B 的半形純文字與語意 HTML 算式區塊（`tabular-nums`、`border-border`、`bg-surface`），並在 `tools/check-content.mjs` 新增未渲染 LaTeX 公式防呆檢查（偵測 `$$` 與 `\frac`/`\text`/`\mathbf`/`\times`/`\div`/`\sum`/`\sqrt`，自動排除程式碼區塊與行內反引號） | `src/content/blog/mvp-validation-and-break-even-guide.md`, `tools/check-content.mjs`, `AI_CONTEXT.md` | 已上線 |
| 2026-12-02 | 調整長文閱讀頁文末四大區塊順序為「分享 → 延伸閱讀 → 作者 → 精簡版電子報與電子書」，並統一間距（`mt-8`）與資訊密度：`ShareCard` 收斂為單列細線工具列、`SeriesNav`/`MatrixNavFooter` 維持延伸閱讀主體、`ArticleAuthor` 精簡為頭像＋核心定位＋更多介紹、`ArticleNewsletter` 濃縮為單列低干擾提示條 | `src/layouts/BlogLayout.astro`, `src/components/common/ShareCard.astro`, `src/components/blog/SeriesNav.astro`, `src/components/blog/MatrixNavFooter.astro`, `src/components/blog/ArticleAuthor.astro`, `src/components/blog/ArticleNewsletter.astro`, `AI_CONTEXT.md` | 已上線 |
| 2026-12-02 | 完成「風格 B 文案規範防呆」與「邊角區塊／功能頁收尾」：在 `DESIGN.md` 新增第 6 節文案語彙與半形編號規範；於 `tools/check-content.mjs` 擴充全形數字（`０`–`９`）自動檢查（涵蓋文章 `title`/`description`/內文標題與 `src/lib/` 設定檔）；統一 `/topics/[topic]/` 步驟前綴為中文「步驟 01」；完成底部 `CTA`、聯絡頁與表單（`>=16px` 防 iOS 放大）、`404` 錯誤頁（`100dvh` 與等寬錯誤碼）風格 B 改造並正式上線 | `DESIGN.md`, `tools/check-content.mjs`, `src/pages/topics/[topic].astro`, `src/components/sections/marketing/CTA.astro`, `src/pages/contact.astro`, `src/components/forms/ContactForm.astro`, `src/layouts/ErrorLayout.astro`, `src/components/error/ErrorPage.astro`, `AI_CONTEXT.md` | 已上線 |
| 2026-12-02 | 完成「風格 B：俐落工具書／現代知識庫」全站改版（Wave 1 + Wave 2）並正式上線：補齊全域 `@media (hover: none)` 觸控保護與 `:root --ease-out`；移除長文閱讀頁所有橘色外框／橘色粗左線／橘色漸層（`.prose blockquote` 改純上下 `1px` 細線、`BlogLayout`／`ArticleNewsletter`／`MatrixNavFooter`／`positioning-guide` 改安靜 `1px` 細框線與 `bg-surface`）；統一全站標準內頁（首頁、`/topics/`、`/about/`、`/faq/`、`/start-here/`、`/resources/`、`/testimonials/`、`/site-map/`、`/topics/[topic]/`、`/positioning-guide/`）對齊 `max-w-4xl` 左緣基準線、半形 `01`–`04` 等寬編號與 `150ms` 克制微互動 | `src/styles/global.css`, `src/layouts/BlogLayout.astro`, `src/components/blog/*` (8 檔), `src/components/ui/PostCard.astro`, `src/components/home/*` (4 檔), `src/components/sections/marketing/Hero.astro`, `src/components/sections/content/FAQSection.astro`, `src/components/series/PillarMatrixSection.astro`, `src/pages/index.astro`, `src/pages/topics/index.astro`, `src/pages/topics/[topic].astro`, `src/pages/about.astro`, `src/pages/faq.astro`, `src/pages/start-here.astro`, `src/pages/resources.astro`, `src/pages/testimonials.astro`, `src/pages/site-map.astro`, `src/pages/positioning-guide.astro`, `public/js/blog-index.js`, `AI_CONTEXT.md` | 已上線 |
