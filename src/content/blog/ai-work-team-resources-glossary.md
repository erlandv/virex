---
title: "AI 常用名詞白話字典：Prompt、幻覺、上下文視窗與工作流一次看懂"
description: "用工作情境解釋 15 個 AI 入門名詞：Prompt、System Prompt、Context Window、Token、AI 幻覺、多模態、AI 員工、Agent、Human-in-the-loop 與影子運行等。"
publishedDate: 2026-11-24T00:00:00Z
author: "比利陳 Billy Chen"
tags: ["AI 工作流","AI 工作團隊"]
category: "工作方法與 AI"
featured: false
draft: false
schemaType: "Article"
series: "打造 AI 工作團隊"
seriesOrder: 13
pillar: ai-workflow
matrixRole: tool
crossPillars:
  - positioning
testedAt: "2026 年彙整大型語言模型官方技術文件與職場導入實務常見名詞"
testNotes: "對照 OpenAI、Anthropic 與 Google 官方術語定義，將 Prompt、幻覺、上下文視窗等概念轉譯為職場白話與實務影響。"
sources:
  - label: "Anthropic 官方文件：Claude 核心概念與詞彙說明"
    url: "https://docs.anthropic.com/"
  - label: "OpenAI 官方說明中心：ChatGPT 基礎概念與常見問題"
    url: "https://help.openai.com/"
---

15 個入門會遇到的名詞，按使用情境分成四組。先理解工作裡什麼時候會用到，再決定要不要往下查。

## 01｜對話與輸入

| 名詞 | 白話解釋 | 什麼時候會遇到 |
| --- | --- | --- |
| Prompt 提示詞 | 你對 AI 說的任務指令，通常包含角色、任務、限制與交付格式。 | 每次下指令都會用到；寫得越具體，成果越容易檢查。 |
| System Prompt 系統提示 | 在對話開始前設定角色與規則的指令，通常優先於一般對話。 | 建立 AI 員工、固定工作說明與回覆格式時。 |
| Context Window 上下文視窗 | AI 一次能處理的資訊容量。貼入太多文件或對話太長，前面的內容可能被忽略。 | 讓 AI 閱讀長報告，或連續處理大量資料時。 |
| Token 詞元 | 模型計算文字長度的單位，也常用來計算使用額度。 | 看到上下文上限、每月額度或「已超過長度」時。 |

## 02｜產出與判斷

| 名詞 | 白話解釋 | 什麼時候會遇到 |
| --- | --- | --- |
| AI 幻覺 Hallucination | AI 生成看起來合理但不正確的內容，或編造不存在的來源。 | 引用數字、來源、法規或人名時，一定要查證。 |
| AI 模型 Model | 產生回答的底層引擎；不同模型在搜尋、推理與寫作上的表現不同。 | 選工具或比較成果品質時。 |
| AI 工具 Tool | 你實際打開的產品或平台，例如聊天介面、搜尋工具或寫作工具。 | 同一個模型可能被不同工具包裝，選的是能力，不只是品牌。 |
| 多模態 Multimodal | 同一個 AI 可以處理文字、圖片、音訊或影片等不同形式的內容。 | 要它看圖、讀簡報截圖、整理圖片需求或比較視覺素材時。 |
| 圖像提示 Image Prompt | 描述主體、構圖、光線、風格與圖上文字的指令；和一般文字指令一樣需要具體。 | 用 AI 生成封面、插圖或社群配圖時；圖上文字仍要人工校正。 |

## 03｜角色與自動化

| 名詞 | 白話解釋 | 什麼時候會遇到 |
| --- | --- | --- |
| AI 員工 AI Employee | 有固定職責、工作流程與交付格式的 AI 角色，不是單次問答。 | 建立研究員、分析師、編輯或檢查員時。 |
| Agent 代理 | 會自行規劃步驟、呼叫工具的 AI；需要更清楚的邊界與檢查。 | 想讓 AI 自動完成多步驟工作時；入門不必先用。 |

## 04｜導入與治理

| 名詞 | 白話解釋 | 什麼時候會遇到 |
| --- | --- | --- |
| Human-in-the-loop 人類在循環中 | 在關鍵節點保留人類檢查、判斷或核准，不是把整個工作完全交給 AI。 | 對外送出、付款、簽約、公開發布，或成果會影響他人時。 |
| Approval gate 核准關卡 | 一個明確的停止點：AI 完成草稿後，必須先取得人類同意，才能進行下一個動作。 | 寄信、報價、退款、發文、修改客戶資料之前。 |
| Shadow mode 影子運行 | AI 照流程執行，但人類逐件檢查所有產出；用來建立基準、找出錯誤，不急著全自動。 | 新角色第一次上線，或同一個流程已經出過幾次錯時。 |
| Autonomy 自主權 | AI 可以自己做到什麼程度。常見順序是：只能讀取、只能寫草稿、核准後執行、有限自主。 | 想讓 AI 直接完成任務，或要決定是否降低人工檢查比例時。 |

進階名詞如 RAG、MCP、API、Fine-tuning、Temperature，等實際遇到相關需求時再查即可，不必一開始就全部讀完。

## 延伸閱讀

- [AI 工作流程與工具主題總覽](/topics/work-ai/)
- [職場 AI Prompt 指令範本庫：研究、寫作、會議與客服可直接複製](/blog/ai-work-team-resources-prompts/)
- [AI 工作流程模板大全：背景說明書、七欄位交接摘要與品質檢查表](/blog/ai-work-team-resources-templates/)
- [AI 產出怎麼檢查才不出包？交付四道關卡與資安 5 底線](/blog/ai-output-quality-check/)
