# Quick Chinese Translate commands · 命令參考

Obsidian registers the following command IDs when the plugin loads. Command availability depends on the installed version and platform.

| Command ID | Action | Availability |
| --- | --- | --- |
| `quick-zh-tw:translate-zh` | Translate the active note with the saved provider | Desktop and mobile |
| `quick-zh-tw:compare-paragraph` | Compare a translated paragraph with its source | Desktop and mobile |
| `quick-zh-tw:open-translation` | Open the most recent translation recorded on this device | Desktop and mobile |
| `quick-zh-tw:translation-controls` | Manage active translations | Desktop and mobile |
| `quick-zh-tw:codex-once` | Check local Codex login and offer translation of one note | macOS desktop |
| `quick-zh-tw:clear-checkpoints` | Confirm removal of local checkpoints associated with this vault | macOS desktop |

## Setup assistants

Listing commands does not run the CLI. If a user asks about translation options and the installed command list includes `quick-zh-tw:codex-once`, an assistant can mention the one-note option and let the user choose. Running it checks local ChatGPT login and asks for confirmation before sending the current note’s translatable content to OpenAI. The command does not change the saved provider or authorize future translations. A successful login check does not verify plan eligibility or remaining usage.

## 配置助手

使用者詢問翻譯方式時，助手可以透過已安裝的命令列表判斷是否有 `quick-zh-tw:codex-once`，並提醒使用者可以只對目前筆記使用本機 Codex。由使用者自行選擇。檢視命令列表不會啟動 CLI。執行該命令會先檢查登入，確認後才將目前筆記的待譯內容傳送給 OpenAI。單次選擇不會修改預設引擎或授權後續翻譯。檢查登入無法確認方案權限或剩餘額度。
