# 🧭 個人技術筆記與工作流程手冊 (Handbook)

這份手冊整理了我日常開發時遵循的習慣、Git 規範與專案檢查清單，作為自己快速啟動新專案與維持一致品質的參考基準。

---

## 1. 常用開發環境與工具鏈

- **程式語言與框架**：TypeScript / React / Vite / Tailwind CSS / Node.js / Python
- **套件與環境管理**：`npm` / `pnpm`、`nvm`、Python `venv` / `uv`
- **容器與自動化**：Docker、GitHub Actions
- **終端與日常工具**：`git`、`gh` CLI、`rg` (ripgrep)、`jq`、`tmux`

---

## 2. Git 與 Commit 規範

為了讓每個專案的歷史紀錄一目了然，採用 **Conventional Commits** 慣例：

| 前綴 | 用途 | 範例 |
| :--- | :--- | :--- |
| `feat:` | 新增功能 | `feat: add dark mode toggle` |
| `fix:` | 修復錯誤 | `fix: resolve mobile navbar overflow` |
| `docs:` | 文件更新 | `docs: update resume and portfolio` |
| `style:` | 格式與樣式調整（不影響邏輯） | `style: format CSS tokens` |
| `refactor:` | 重構程式碼 | `refactor: extract api client helper` |
| `chore:` | 建置工具、套件或雜項維護 | `chore: bump vite to v8` |

### 分支策略（個人專案）
- `main`：隨時保持可部署、可建置的穩定狀態。
- `feat/<name>` / `fix/<name>`：較大的功能或實驗先開分支，驗證通過後再合併回 `main`。

---

## 3. 新專案啟動檢查清單 (New Project Checklist)

每次開一個新專案時，依序確認以下項目：

- [ ] **明確目標**：用一句話寫清楚這個專案要解決什麼問題（寫在 `README.md` 第一段）。
- [ ] **型別與 Lint**：設定 TypeScript 嚴格模式與 Linter（`oxlint` / `eslint`），從第一天就保持乾淨。
- [ ] **環境可重現**：確保有 `.gitignore`、lockfile（`package-lock.json` / `pnpm-lock.yaml`）與 `.env.example`（不提交任何真實密鑰）。
- [ ] **自動化驗證**：加上基本的 `lint` 與 `build` 指令，必要時配置 GitHub Actions CI。
- [ ] **文件同步**：完成一個里程碑後，順手更新 `README.md` 截圖或使用說明。

---

## 4. AI 輔助開發原則

在使用 AI 工具協助寫程式與規劃架構時，遵循以下原則：

1. **先定義邊界與驗收條件**：先講清楚需求、技術棧限制與預期結果，再開始生成程式碼。
2. **小步驗證**：每完成一個模組就執行 `lint`、`build` 或測試，不累積大量未驗證的改動。
3. **保留人工審查**：關鍵邏輯、權限控管與安全性設定（例如 API Key、CORS、Auth）必須親自檢查過才提交。
