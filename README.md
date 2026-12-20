# Quick Chinese Translate

**Translate an entire Markdown note into Chinese in Obsidian.** Read the opening paragraphs while the rest translate. Right-click a passage to compare it with the original.

**一鍵將整篇筆記翻譯成中文。** 長文邊譯邊讀，右鍵對照原文，保留 Markdown 格式、雙鏈、程式碼塊和公式。

[在 Obsidian 中安裝 · Install](https://community.obsidian.md/plugins/quick-zh) · [中文使用指南](#中文說明) · [Translation providers](#translation-providers)

![Clip a paper with Obsidian Web Clipper and translate the Markdown note · 從論文剪藏到中文筆記，保留標題、斜體和公式](https://raw.githubusercontent.com/sany2ng0226-boop/quick-zh/main/docs/media/quick-zh.gif)

**Try it with a paper.** Select a passage in your browser, save it as Markdown with [Obsidian Web Clipper](https://obsidian.md/clipper), then click **譯** in Obsidian. Compare the heading, italic *k* and LaTeX equation in the final frame. The Chinese text has been proofread.

**用論文試一試。** 在網頁上選取一段論文，用 Obsidian Web Clipper 剪藏為 Markdown 筆記，再點 **譯**。最後一幕高亮了小節標題、斜體變數 *k* 和公式。中文經過校對，公式原始碼保持不變。

[Albert Einstein, *On the Electrodynamics of Moving Bodies*, § 5 · English translation by Meghnad Saha, 1920, via Wikisource](https://en.wikisource.org/wiki/On_the_Electrodynamics_of_Moving_Bodies_%281920_edition%29)

## Start with one note

Open an article saved with Web Clipper, a research note or a technical guide. Click **譯**, review where the text will be sent and choose **開始翻譯**. Google Translate is the default and needs no API key. Translation requires a network connection. Saved notes are available offline.

| What you want to do | How it works |
| --- | --- |
| Read a long article | Follow the live preview. The saved, editable note opens in the same tab. |
| Check a phrase | Right-click a paragraph and select **檢視對應原文** for a bilingual comparison. |
| Revisit the source | Follow **譯自** in the translated note’s properties. |
| Translate a revised note | Choose **更新譯文** to replace the translation or **另存一份** to keep your edits. |

[View full-size screenshots](docs/screenshots.md)

## Translation providers

| Provider | Setup | Notes |
| --- | --- | --- |
| Google | None | Free default for quick, convenient translation |
| DeepL | Your DeepL API key | Supports DeepL Free and Pro endpoints |
| DeepSeek | Your DeepSeek API key | Official endpoint, model presets, non-thinking translation, and retry handling |
| ChatGPT subscription (macOS) | Codex CLI signed in with ChatGPT | Prioritizes the opening, then groups up to 32 fragments or 12,000 characters per batch. Up to two batches run at once using Codex plan limits. |
| OpenAI | Your OpenAI API key | Official endpoint and model presets |
| Claude | Your Anthropic API key | Official Claude Messages API and model presets |

Google translates up to 3 chunks per note concurrently by default (adjustable from 1 to 4). Identical body fragments share one request within a note.

DeepSeek, OpenAI, and Claude support 1–6 concurrent translation chunks for long notes. The default is 2. Temporary rate-limit and server failures use bounded exponential backoff, while authentication errors fail immediately.

Every provider that requires an API key uses the current user's own key. The plugin does not include a shared key, proxy requests through the plugin author, or pay provider charges on the user's behalf.

Choose an API provider and enter its key under **Settings → Quick Chinese Translate**. Google is selected by default and requires no configuration.

## Usage

1. Open the note you want to translate.
2. Click the **譯** ribbon icon, or run **翻譯目前筆記 → 中文** from the command palette.
3. Review the destination, provider and usage terms the first time you use each engine. Choose **開始翻譯** to send the note.
4. Pause, resume or cancel from the progress notice. Reopen it with **管理正在進行的翻譯**. Requests already sent may still complete and incur charges.
5. All providers preview completed paragraphs in order. The saved note replaces the preview in the same tab. If you switch away, use **檢視譯文** in the notification or run **開啟最近的譯文**.

New translations go beside the source by default. Set **譯文資料夾** to a vault folder or use `/` for the root. The **譯自** link identifies translations after sync. You can reopen, update in place or save another copy. An update stops if the file changes while the translation runs.

Right-click a paragraph in reading or editing mode and choose **檢視對應原文**. Links, images and Shift + right-click keep the usual reading menu. On mobile, select text and run **檢視對應原文** from the command palette. Local paragraph fingerprints let unchanged paragraphs keep their matches after edits. Notes translated before 0.8 lack the source link, so the plugin cannot identify them automatically.

## Optional local Codex on macOS

New installations default to Google. Upgrades retain your provider. To try Codex for one note, open the command palette, search for **Codex** and choose **僅本次用本機 Codex 翻譯（檢查 ChatGPT 登入）**. Review the note name and choose **僅翻譯這篇** or cancel. To keep using Codex, select **ChatGPT 訂閱（Codex）** in settings and click **檢查登入**.

This option requires the [Codex CLI](https://developers.openai.com/codex/cli/) signed in with ChatGPT. A desktop app alone does not establish CLI availability. The login check runs `codex login status` without note text. It cannot verify remaining usage. Translation sends text to OpenAI and uses the user's Codex allowance. The plugin does not install the CLI, copy its credentials or switch to another provider after a failure.

The progress notice counts completed fragments. If Codex reports a temporary rate limit, the notice counts down, then the plugin retries the affected batch once and runs the remaining queue one batch at a time. Waiting does not use the three-minute translation timeout. To resume, open the same source and choose the one-note Codex command again. The **譯** button always uses the saved provider. Completed batches survive an Obsidian restart. Changing the translatable input starts a fresh translation.

Completed batches are stored on this Mac under `~/Library/Application Support/obsidian/quick-zh/checkpoints/`. Checkpoints contain source and translated text. Saving clears the current checkpoint. After cancellation you can resume or remove it. Use **清理本儲存庫翻譯斷點** to review the count and confirm removal for this vault.

## Installation

### Obsidian Community Plugins

1. Open **Settings → Community plugins → Browse** in Obsidian.
2. Search for **Quick Chinese Translate**.
3. Select **Install**, then **Enable**.

You can also [open the plugin listing in Obsidian](obsidian://show-plugin?id=quick-zh).

### Manual installation

Copy `main.js` and `manifest.json` into your vault's `.obsidian/plugins/quick-zh/` directory, then enable **Quick Chinese Translate** under **Settings → Community plugins**.

### BRAT

Add `sany2ng0226-boop/quick-zh` to [BRAT](https://github.com/TfTHacker/obsidian42-brat).

## Privacy and API keys

- Translation text goes to the selected provider. Subscription mode passes the selected note’s translatable fragments to the local Codex CLI over stdin for processing by OpenAI.
- API keys belong to each user and are never bundled with the plugin or published in the repository.
- When available, Obsidian SecretStorage holds API keys. On older versions without SecretStorage, keys may be saved in the plugin’s data.json. Exclude this file from sharing or sync if it contains credentials.
- The plugin does not collect analytics or relay translation content through its own server.
- Avoid sending sensitive notes to third-party translation services unless their privacy terms meet your needs.

---

## 中文說明

**在 Obsidian 裡翻譯整篇 Markdown 筆記，原文和中文譯文各自保留。** 開啟用 Web Clipper 剪藏的外文文章、論文筆記或技術文件，點左側的 **譯**，首次確認服務商後就能開始。預設使用 Google 翻譯，無需 API Key。翻譯需要聯網，儲存後可以離線閱讀。

| 閱讀時想做什麼 | 操作 |
| --- | --- |
| 不等長文全部譯完就開始讀 | 譯文按段出現，完成後直接在同一標籤頁編輯。 |
| 核對術語和句意 | 右鍵譯文段落，選擇 **檢視對應原文**，進行雙語對照。 |
| 回到來源筆記 | 點譯文屬性中的 **譯自** 連結。 |
| 原文有了新內容 | 選擇 **更新譯文**。想保留手改的譯文，可以 **另存一份**。 |

譯文保留 Markdown 標題、雙鏈目標、嵌入、圍欄程式碼塊和 LaTeX 公式。新建譯文遇到重名時會自動編號。

[檢視高畫質功能截圖](docs/screenshots.md)

## 翻譯服務商

| 服務商 | 配置 | 說明 |
| --- | --- | --- |
| Google | 無需配置 | 預設免費模式，開箱即用 |
| DeepL | 使用者自己的 DeepL API Key | 支援 Free 和 Pro 介面 |
| DeepSeek | 使用者自己的 DeepSeek API Key | 官方介面、模型預設、非思考翻譯和自動重試 |
| ChatGPT 訂閱（macOS） | 本機 Codex CLI 使用 ChatGPT 登入 | 開頭用小批次優先翻譯，後續每批最多 32 個片段、12,000 個字元。最多兩批並行，使用 Codex 額度。 |
| OpenAI | 使用者自己的 OpenAI API Key | 官方介面和模型預設 |
| Claude | 使用者自己的 Anthropic API Key | 官方 Messages API 和模型預設 |

Google 預設每篇筆記並行翻譯 3 個分段，可調為 1–4。同一篇內文裡完全相同的片段只請求一次。

DeepSeek、OpenAI 和 Claude 支援 1–6 個長文分段並行，預設並行數為 2。遇到速率限制或臨時伺服器錯誤時會進行有限次數的指數退避重試；Key 錯誤等認證問題不會反覆請求。

所有需要 API 的服務商都使用目前使用者自己的 Key。外掛不提供共享 Key，不透過作者的伺服器轉發請求，也不承擔使用者的 API 費用。

使用 API 引擎時，在 **設定 → Quick Chinese Translate** 中選擇服務商並填寫對應 Key。預設使用 Google，無需配置。

## 使用方法

1. 開啟需要翻譯的筆記。
2. 點選左側欄的 **譯** 圖示，或在命令面板執行 **翻譯目前筆記 → 中文**。
3. 首次使用每個引擎時，先確認內容會傳送給誰、如何計費和譯文儲存位置，再點 **開始翻譯**。
4. 在進度提示裡暫停、繼續或取消。點選文字不會關閉提示，點 **收起** 後可用命令 **管理正在進行的翻譯** 找回。已發出的請求仍可能完成併產生費用。
5. 所有引擎都能按段預覽，開頭譯好就能開始閱讀，儲存後預覽會在原標籤頁切換為可編輯的譯文。如果已經切到別處，點通知裡的 **檢視譯文** 或執行 **開啟最近的譯文** 即可。

新譯文預設放在原文旁邊。可以在 **譯文資料夾** 填寫儲存庫內路徑，例如 `譯文/閱讀`，或用 `/` 指定根目錄。更新會保留原位置，翻譯期間手動改過的檔案不會被覆蓋。

譯文的屬性裡會記下 `譯自: [[原筆記]]`，點一下就能回到原文；換裝置或同步後也能認出譯文。再次翻譯同一篇筆記時，可以開啟已有譯文、用新原文更新這份譯文，或另存一份；譯文改過時會先提醒。在編輯或閱讀檢視右鍵點選譯文段落，選擇 **檢視對應原文**。右鍵連結或圖片、或按住 Shift 右鍵，仍是原選單。手機上選取文字後，在命令面板執行 **檢視對應原文**。改動某一段隻影響這一段的對照；增刪段落後，新加的段落沒有對應原文。0.7 及更早版本產生的譯文沒有 `譯自` 屬性，不會被自動辨識。

## 可選的本機 Codex（macOS）

升級保留原來的引擎設定。開啟筆記，在命令面板搜 **Codex**，選擇 **僅本次用本機 Codex 翻譯（檢查 ChatGPT 登入）**。核對筆記名後點 **僅翻譯這篇**，下次仍用原來的引擎。要長期使用，可在外掛設定裡選擇 **ChatGPT 訂閱（Codex）**，再點 **檢查登入**。

需要安裝 [Codex CLI](https://developers.openai.com/codex/cli/) 並使用 ChatGPT 登入。只安裝桌面應用不一定能找到 CLI。檢查只執行 `codex login status`，不傳送筆記，也不能驗證剩餘額度。翻譯時會將待譯內容傳送給 OpenAI 並使用本人的 Codex 額度。外掛不會自動安裝 CLI、複製登入憑據或在失敗後換用其他服務。

進度提示顯示已譯片段數。遇到臨時限流會顯示倒計時，到期後自動重試受影響的批次一次，後續改為一次翻一批。等待時間單獨計時，每次翻譯仍有三分鐘。如果中斷，重開同一篇原文，在命令面板搜尋 Codex，選擇「僅本次用本機 Codex 翻譯」即可續翻。側欄的「譯」始終使用已儲存的引擎。重啟 Obsidian 後仍可續翻；修改待譯內容會開始一輪新翻譯。

已完成批次暫存在本機 `~/Library/Application Support/obsidian/quick-zh/checkpoints/`，斷點含原文和譯文片段，儲存成功後自動清理本次斷點。取消後如已有斷點，可繼續翻譯或點 **清除此斷點**。命令 **清理本儲存庫翻譯斷點** 會先確認數量，無法辨識所屬庫的舊斷點會保留。

## 安裝

### Obsidian 社群外掛市場

1. 開啟 Obsidian 的 **設定 → 第三方外掛 → 瀏覽**。
2. 搜尋 **Quick Chinese Translate**。
3. 點選 **安裝**，然後 **啟用**。

也可以[在 Obsidian 中開啟外掛頁面](obsidian://show-plugin?id=quick-zh)。

### 手動安裝

將 `main.js` 和 `manifest.json` 放入庫目錄下的 `.obsidian/plugins/quick-zh/`，然後前往 **設定 → 第三方外掛** 啟用 **Quick Chinese Translate**。

### BRAT

在 [BRAT](https://github.com/TfTHacker/obsidian42-brat) 中新增倉庫 `sany2ng0226-boop/quick-zh`。

## 隱私與 API Key

- 待翻譯文字傳送給所選服務商。訂閱模式透過標準輸入把目前筆記需要翻譯的片段交給本機 Codex CLI，由 OpenAI 處理。
- API Key 屬於各個使用者，不會內建在外掛中，也不會上傳到公開倉庫。
- 優先使用 Obsidian 的 SecretStorage 儲存金鑰。舊版缺少這項功能時，金鑰可能儲存在外掛的 data.json 中。請勿分享或同步含有金鑰的檔案。
- 外掛不收集分析資料，也不會透過自己的伺服器中轉翻譯內容。
- 如果筆記包含敏感資訊，請先確認所選服務商的隱私條款符合你的需求。

## Technical reference · 技術參考

[Command IDs and behavior · 命令與行為](docs/commands.md)

## License

MIT
