# 專案協作規則（AGENTS.md）

本專案（`billy4select/virex1`）的所有修改與維護，無論任務大小，一律必須遵守以下核心規則：

## 1. 動工前，一定要先同步 GitHub 最新版本並優先閱讀 `AI_CONTEXT.md`

- 開始修改任何檔案之前，必須先執行 `git fetch origin` 確認遠端狀態，並將本地分支同步到 `origin/main` 最新版本（例如 `git pull --ff-only origin main`）。
- 若本地已有未提交修改，或與遠端發生衝突，必須先告知使用者並確認處理方式，不可私自丟棄或強制覆蓋（禁止 `git reset --hard`、`git push --force`）。
- **同步完成後，第一步必須優先閱讀根目錄的 `AI_CONTEXT.md`**，以快速掌握全站架構、文章數量、待辦清單與最近進度，避免每次對話都重掃整份程式碼庫。

## 2. 改完先更新 `AI_CONTEXT.md` 並確認沒有報錯；等使用者說「可以上線」再推送

- **每次完成任何程式碼、架構或文章修改後，必須同步更新根目錄的 `AI_CONTEXT.md`**（包含「最後更新日期／基準 commit」「內容現況快照」「待辦清單勾選或增減」以及「最近修改紀錄」），確保下一位接手的 AI 看到的是最新一致的進度。
- 每次修改完成後，必須先進行檢查與驗證（**僅修改文章／圖片／SVG／內鏈／文件時一律只執行 `node tools/check-content.mjs`**；僅於修改 `.astro` / `.ts` / `.css` 等程式碼時才視需要執行 `npm run check` 或 `npm run build`），確認沒有報錯。
- **未獲得明確同意前，禁止執行 `git push`、`npm run deploy`、`wrangler deploy` 或任何會覆蓋正式網站的操作。**
- 驗證完成後，先用**白話**向使用者說明：
  1. 這次改了什麼功能或畫面、影響哪些頁面（含 `AI_CONTEXT.md` 已同步更新的內容）。
  2. 檢查與測試的結果（若有發現其他既有的報錯也要順便提醒）。
- 務必等到使用者明確回覆 **「可以上線」** 之後，才執行提交與推送到 GitHub。

## 3. 絕對不要亂動網域設定、轉址規則和廣告設定檔

除非使用者明確點名要求調整，以下與網域、轉址、廣告驗證相關的檔案與設定**一律禁止修改或刪除**：

- **網域與部署設定**
  - `astro.config.mjs`（尤其是 `site`、`trailingSlash`、`build.format` 與 sitemap 規則）
  - `src/config/site.ts` 中的 `url`（正式網域）
  - `wrangler.jsonc`
  - `src/pages/robots.txt.ts`
  - 網站所有權驗證檔：`public/googlec0026ef1195a0d98.html`、`googlec0026ef1195a0d98.html`
- **轉址規則**
  - `public/_redirects`
  - `tools/check-redirects.mjs`
- **廣告與追蹤設定檔**
  - `public/ads.txt`
  - `src/layouts/BaseLayout.astro` 內的既有 GTM / 廣告追蹤碼設定

## 4. 新文章上架與 SEO 品質檢查清單

未來新增或大幅更新 `src/content/blog/*.md` 文章時，一律順手檢查以下五點：

- **實測證據與官方來源（工具／平台／廣告／SEO 類文章必補）**：在 frontmatter 補上 `testedAt`、`testNotes` 與官方 `sources`（`label` + `url`），讓文章頁自動顯示「實測條件與參考來源」證據卡。
- **搜尋意圖與 3 秒速查表**：凡屬「比較（A vs B）」「怎麼選」「指標差異」「流程步驟」類文章，開頭或第一個小節優先放上**結論先行**或 **Markdown 速查表**，直接完成搜尋者的任務。
- **Pillar / Cluster 內鏈收錄**：文章內文至少連回 1 個對應的 `/topics/.../` 主題頁，並將文章 slug 登記到 `src/lib/topic-curation.ts` 與對應主題支柱頁（避免孤島頁）。
- **品牌與轉換連結規範**：
  - 統一品牌稱呼為 **「比利陳｜行銷裡的路人甲」**。
  - 電子報連結一律使用 **Substack**（`https://billy4select.substack.com/`），**禁止使用已停用的 `kit.com`**。
  - **NARRATIVE ENGINE**（`/narrative-engine/`）為付費工具，不可標示為免費。
- **推送方式**：若直接推送 `main` 受分支保護阻擋，請開 feature branch 推送並使用 `gh pr create` 建立 Pull Request 交給使用者合併。

## 5. `AI_CONTEXT.md` 維護紀律（跨對話進度同步）

為確保每一位 AI 協作者都能用最短時間掌握現況、且進度完全一致：

- **必讀**：每次新對話或切換任務時，在同步完 Git 之後，優先讀取 `AI_CONTEXT.md`。
- **必改**：任何修改（包含文章新增／整併／刪除、架構調整、待辦完成）在交付驗收前，**一律必須更新 `AI_CONTEXT.md`**。
- **保持精簡**：`AI_CONTEXT.md` 是「速查總表」，不要貼入大量程式碼或長篇全文；「最近修改紀錄」僅保留最近 **10 筆**，較舊紀錄直接交給 `git log` 保存。

## 6. 省算力與輕量驗證鐵律（嚴格遵守）

為避免重複安裝套件與重度編譯浪費時間與算力（正式建置由 Cloudflare Pages 負責）：

- **內容／文件類任務一律只跑輕量檢查**：凡是「僅修改 Markdown 文章、圖片/SVG、內鏈或文件（如 `AGENTS.md`、`AI_CONTEXT.md`、`public/llms.txt`）」的任務，一律**只執行 `node tools/check-content.mjs`** 驗證，**嚴禁無故執行 `npm install`、`npm ci`、`npm run check` 與 `npm run build`**。
- **修改超過 3 個檔案一律寫臨時腳本批次處理**：凡單次任務需修改超過 3 個檔案（例如批次補齊 frontmatter、批次替換內鏈），一律撰寫臨時 Node.js 腳本一次完成批次處理，並於驗證後**立即刪除臨時腳本**，禁止逐檔反覆編輯。

## 7. UI & Layout Guardrails（前端改版邊界與對齊鎖定規則）

所有前端頁面、版面與共用元件的修改，一律遵守以下設計系統基準線，不可破壞既有對齊與無障礙／深色模式相容性：

- **雙層對齊基準線（鎖定不可破壞）**：
  - **全站外殼層**（`Header`、`Footer`、`AnnouncementBar`）固定為 `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`，且 **Header 高度固定 `h-16`（64px）**，確保與 `public/series-assets/series-shell.css` 像素對齊。
  - **標準內容與索引層**（`Breadcrumbs`、`.page-band` 頁首帶、內頁區塊）統一對齊 **`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8`**（長文閱讀頁 `BlogLayout` 維持雙欄 `220px + 760px`）。
- **強制使用語意色票（`src/styles/global.css`）**：
  - 全面使用 `bg-background`、`bg-surface`、`text-text`、`text-text-muted`、`text-primary`、`text-on-primary`、`border-border` 與狀態色（`success` / `warning` / `error` / `info` 及對應 `-bg`）。
  - 嚴禁寫死 `bg-white`、`text-white`、`text-gray-*` 或 `red-*` / `green-*` 等 Tailwind 固定色階，確保 `.dark` 深色模式對比正常。
- **結構與動態底線**：
  - 保留 `data-pagefind-ignore`、`#site-header`、`#main-content` 與每頁單一 `<h1>` 結構。
  - 數字與計數一律加上 `tabular-nums`；禁用 `transition-all`，僅允許明確屬性的 `transition-[...]`（或 `transition-colors` / `transition-transform` 等單一屬性）；保留 `@media (hover: none)` 與 `prefers-reduced-motion` 相容性。

### 視覺設計語言規範（風格 B：俐落工具書／現代知識庫）

1. **對比（Contrast）**：全站維持「90% 黑白灰表面 + 10% 品牌橘強調」的克制比例（`--color-primary` 僅用於眉標、主要按鈕與選中狀態）；標題字重加粗並收緊負字距，數據與日期縮小降灰；卡片靠 `1px` 細線邊框（`border-border`）與微幅明度差區隔，禁用厚重陰影。
2. **對齊（Alignment）**：內容區（`max-w-4xl`）所有元素切齊同一條左垂直基準線；列表與索引卡片內部統一「標題與摘要靠左、數據與箭頭靠右」的兩端對齊掃描軸。
3. **重複（Repetition）**：重點分類與步驟模組統一使用等寬兩位數編號（`01`、`02`、`03`）；全站圓角階層統一（大卡片 `rounded-2xl`、內嵌框與按鈕 `rounded-xl`、篩選標籤 `rounded-full`）；統一懸停邊框微亮與箭頭右移微互動。
4. **親密性（Proximity）**：組內元素緊湊（`8px–12px`）、獨立區塊拉開呼吸感（`32px–48px`）；卡片內部優先用垂直留白與 `1px` 細分隔線分組，減少層層套框。





