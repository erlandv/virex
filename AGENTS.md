# 專案協作規則（AGENTS.md）

本專案（`billy4select/virex1`）的所有修改與維護，無論任務大小，一律必須遵守以下核心規則：

## 1. 動工前，一定要先同步 GitHub 最新版本並優先閱讀 `AI_CONTEXT.md`

- 開始修改任何檔案之前，必須先執行 `git fetch origin` 確認遠端狀態，並將本地分支同步到 `origin/main` 最新版本（例如 `git pull --ff-only origin main`）。
- 若本地已有未提交修改，或與遠端發生衝突，必須先告知使用者並確認處理方式，不可私自丟棄或強制覆蓋（禁止 `git reset --hard`、`git push --force`）。
- **同步完成後，第一步必須優先閱讀根目錄的 `AI_CONTEXT.md`**，以快速掌握全站架構、文章數量、待辦清單與最近進度，避免每次對話都重掃整份程式碼庫；若任務涉及前端畫面、版面或元件修改，**亦須同步完整閱讀根目錄的 `DESIGN.md`**。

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

- **內容／文件類任務一律只跑輕量檢查**：凡是「僅修改 Markdown 文章、圖片/SVG、內鏈或文件（如 `AGENTS.md`、`AI_CONTEXT.md`、`DESIGN.md`、`public/llms.txt`）」的任務，一律**只執行 `node tools/check-content.mjs`** 驗證，**嚴禁無故執行 `npm install`、`npm ci`、`npm run check` 與 `npm run build`**。
- **修改超過 3 個檔案一律寫臨時腳本批次處理**：凡單次任務需修改超過 3 個檔案（例如批次補齊 frontmatter、批次替換內鏈），一律撰寫臨時 Node.js 腳本一次完成批次處理，並於驗證後**立即刪除臨時腳本**，禁止逐檔反覆編輯。

## 7. UI & Layout Guardrails（前端改版邊界與 `DESIGN.md` 必讀規則）

所有前端頁面、版面、樣式與共用元件的新增、修改或重構，一律以根目錄 **[`DESIGN.md`](./DESIGN.md)** 為唯一設計規範來源：

- **動手前必讀 `DESIGN.md`**：凡涉及 `.astro`、`.css`、版面調整或互動動效的任務，開始修改前**必須先完整讀取 `DESIGN.md`**，嚴格遵守其版面骨架（外殼 `max-w-7xl` + `#site-header` `h-16`、內容層 `max-w-4xl`）、表面與語意色票、字體與重複語彙、Emil Kowalski 動效工程原則，以及行動端原生與 Break-UI 防護。
- **結構與無障礙底線**：
  - 保留 `data-pagefind-ignore`、`#site-header`、`#main-content` 與每頁單一 `<h1>` 結構。
  - 保留 `@media (hover: hover)` / `@media (hover: none)` 懸停隔離與 `prefers-reduced-motion` 相容性。
- **設計偏好演進紀律**：若使用者在審查畫面時提出新的視覺或互動偏好（例如不喜歡的框線、陰影或排法），除了修正程式碼外，須同步將該結論與原因（Why）收錄進 `DESIGN.md`，並附上日期與原話註解（如 `<!-- YYYY-MM-DD: "使用者原話" -->`），讓後續對話持續遵守。






