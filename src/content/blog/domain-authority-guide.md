---
title: "網站權重（DA／DR）是什麼？別把第三方分數當 Google 評分"
description: >-
  很多人做 SEO 天天盯著 DA、DR 等網站權重分數焦慮。這篇用白話講清楚網站權重其實是第三方工具估算值，以及比起追分數，你真正該先看懂的 GSC 與內容指標。
publishedDate: 2023-03-27T01:00:00Z
updatedDate: 2026-11-27T00:00:00+08:00
author: 比利陳 Billy Chen
tags:
  - SEO
  - 網站權重
  - 內容品質
  - 品牌
category: "行銷與個人品牌"
featured: false
boost: false
draft: false
schemaType: Article
faq:
  - q: Google 官方真的有「網站權重（DA / DR）」這個排名分數嗎？
    a: 沒有。Google 官方多次明確表示不使用 DA（Moz）或 DR（Ahrefs）這類第三方工具算出的分數作為排名依據。它們只是外部軟體用來粗略推估「你網站外部連結多不多」的參考指標。
  - q: 權重很低的新網站，有可能在搜尋結果贏過大媒體嗎？
    a: 有可能，但別去硬碰大字。只要鎖定具體長尾問題、把搜尋意圖對準、寫出大媒體沒有的第一手實戰經驗，新網站一樣能在特定問題上排到首頁。
  - q: 比起盯著網站權重分數，平常應該看什麼數字？
    a: 直接看 Google Search Console 的曝光與點擊趨勢，搭配 GA4 看進站後的使用者反應（跳出率、停留時間與轉換），這才是真實的成長證據。
testedAt: 2026 年依 Google 搜尋官方文件與 Moz / Ahrefs 指標定義整理
testNotes: 核對 Google Search Central 排名系統說明與第三方工具（DA / DR）計算口徑，區分站內權重結構與外部評分。
sources:
  - label: Google Search Central：Google 搜尋排名系統指南
    url: https://developers.google.com/search/docs/appearance/ranking-systems-guide?hl=zh-tw
  - label: Moz 官方說明：What Is Domain Authority?
    url: https://moz.com/learn/seo/domain-authority
  - label: Ahrefs 官方說明：Domain Rating (DR)
    url: https://ahrefs.com/website-authority-checker
pillar: seo
matrixRole: diagnosis
crossPillars:
  - threads
  - monetization
---

剛開始經營網站的人，常會被一個名詞嚇到：「你的網站權重（DA 或 DR）只有 10，根本不可能排到 Google 首頁！」

於是很多人開始焦慮，甚至去買一堆來路不明的垃圾外鏈，只想把那個數字拉高。

先講一個很重要的事實：**Google 官方根本沒有採用 DA 或 DR 這些分數。**

## 網站權重分數是誰發明的？

你在網路上常看到的 DA（Domain Authority）是 Moz 算出來的，DR（Domain Rating）是 Ahrefs 算出來的，AS（Authority Score）則是 Semrush 的算法。

| 權重指標 | 推出工具 | 主要計算依據 | 免費查詢入口 | Google 官方是否採用 |
| :--- | :--- | :--- | :--- | :--- |
| **DA（Domain Authority）** | Moz | 外部連結網域數、連結品質與歷史資料 | Moz Free Domain SEO Analysis | 否（僅為第三方預估） |
| **DR（Domain Rating）** | Ahrefs | 外部連結網域的數量與對方的 DR 強度 | Ahrefs Website Authority Checker | 否（僅為第三方預估） |
| **AS（Authority Score）** | Semrush | 反向連結、自然流量估算與垃圾連結訊號 | Semrush Domain Overview（每日限額） | 否（僅為第三方預估） |

這些都是第三方 SEO 工具為了方便行銷人快速估算「這個網站大概被多少外部網站連結推薦」所設計的指標，滿分 100。

它頂多拿來當作「看競爭對手大不大隻」的粗略參考，絕對不等於 Google 眼中的網站好壞。

## 為什麼盯著分數反而容易做錯事

![過度迷信第三方 DA/DR 權重分數容易導致的三種 SEO 錯誤動作圖](/images/blog/da-dr-score-traps.svg)

因為第三方分數幾乎是照「外部連結數量」在算的，所以市面上出現很多專門幫人洗高分數的垃圾外鏈服務。

你花錢洗完，工具上的 DA 可能真的從 10 跳到 35，但打開 Google Search Console 跟 GA4 一看——自然流量一動也不動，甚至因為被 Google 判定異常外鏈而掉排名。

## 小網站真正該累積的「隱形權重」

![第三方 DA／DR 網站權重分數與小站真正該累積的三項隱形權重對照圖](/images/blog/domain-authority-real-signals.svg)

雖然不用迷信第三方分數，但「讓 Google 信任你的網站」這件事確實存在。對中小網站跟個人品牌來說，最穩的累積方式有三件：

1. **在同一個領域持續寫深**：別今天寫美食、明天寫投資，把你的核心主題（像 AI 工具或行銷實戰）寫成完整的[主題集群與內部連結](/blog/seo-internal-links/)，Google 才看得懂你是這個領域的專家。
2. **寫出別人願意轉貼的真實經驗**：當你的教學、比較表或工具真的幫人解決了問題，大家自然會在社群、簡報或文章裡提到你，這才是 Google 真正看重的自然推薦。
3. **盯緊 GSC 跟 GA4 的真實數據**：確認你的曝光有沒有逐月增加、進站使用者的反應好不好，比看任何第三方估算分數都實際得多。

想把必用的免費追蹤工具一次設好，可以看[免費 SEO 工具怎麼選](/blog/free-seo-tools/)，或是對照[SEO 文章有寫卻沒流量？先檢查這五個環節](/blog/gsc-crawled-not-indexed-fix/)。

## 延伸閱讀

- [SEO 與內容策略主題總覽](/topics/marketing/seo-from-zero/)
- [SEO 自學怎麼開始？別先急著調版型，照這四步把流量跑起來](/blog/seo-self-study-guide/)
- [SEO 從零開始｜第 5 章：內部連結與主題集群規劃](/blog/seo-internal-links/)
