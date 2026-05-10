# CookLikeXibei 开发指引与待办清单

本文档是项目推进的单一待办来源。当前项目意图：把菜谱扫图核对成可信 Markdown 母稿，再拆分为可检索、可部署的开源菜谱分享站。

---

## 分支说明

- **`feature/recipe-image-tiles`**：包含从 `Original/` 裁切小图的全部产物（`docs/public/images/recipes/**/tiles/*.jpg`）、`assets.json`，以及 `scripts/extract-recipe-assets.mjs` 与 `docs/reference/image-*.md` 等说明文档。迭代切图逻辑请在该分支进行。
- **`cursor/recipe-md-and-todo-updates`（本分支）**：主线文档与母稿，不跟踪上述切图脚本与二进制图。

---

## 当前事实

- [x] `Original/` 已存在本地分页 JPG 扫图。
- [x] `Original/` 已在 `.gitignore` 中声明不入库，仅作本地核对来源。
- [x] `RECIPE.md` 已按 `Original/*.jpg` 核对为全册转写母稿。
- [x] 站点文档根固定为 `docs/`（本分支含首页、说明、菜谱索引与参考资料入口）。
- [ ] VitePress 工程骨架尚未初始化。
- [ ] `RECIPE.md` 尚未拆分为独立菜谱页面。

---

## 阶段一：工程骨架

- [ ] 初始化 `package.json`，使用 `type: "module"`。
- [ ] 添加脚本：`docs:dev`、`docs:build`、`build`（`build` 可代理到 `docs:build`）。
- [ ] 安装 VitePress 为开发依赖，确认 Node 版本建议为 18 以上。
- [x] 补强 `.gitignore`，覆盖 `node_modules`、构建产物、本地环境文件、Vercel 本地目录等。
- [ ] 撰写根目录 `README.md`：项目简介、非官方声明、资料来源说明、本地运行命令、贡献方式。

---

## 阶段二：内容迁移与目录约定

- [x] 保留根目录 `RECIPE.md` 作为核对母稿，不直接作为最终站点内容结构。
- [x] 建立 `docs/index.md`、`docs/about.md`、`docs/recipes/index.md`、`docs/reference/index.md` 骨架。
- [ ] 定稿单篇菜谱 frontmatter：
  - `title`
  - `slug`
  - `category`
  - `tags`
  - `source_ref`（如 `Original/P1-5.jpg`，仅文本引用）
  - `source_pages`（如 `1-5`）
  - `updated`
  - `confidence`（如 `checked` / `needs-review`）
- [ ] 从 `RECIPE.md` 拆分 2-3 篇菜谱试运行模板，优先选择内容完整且短的篇目。
- [ ] 根据试运行结果确定菜谱页固定章节顺序：出品、解冻/预处理、切配、调料/半成品、出餐、保存/禁忌。
- [ ] 批量拆分剩余菜谱到 `docs/recipes/`。
- [ ] 在 `docs/recipes/index.md` 维护菜品索引；后续可改为脚本生成。

### 切图与配图（在 `feature/recipe-image-tiles` 分支）

- [ ] 对照 `feature/recipe-image-tiles` 分支内 `docs/reference/image-coverage.md`：为缺页补 `crops` 或写入 `INTENTIONAL_PAGE_SKIP`。
- [ ] 统一母稿 `RECIPE.md`、裁切 `slug`/菜名、未来 VitePress 路由三处命名。
- [ ] 本地在该分支执行 `node scripts/extract-recipe-assets.mjs` 生成或更新 JPG。

---

## 阶段三：内容质量门槛

- [ ] 每篇菜谱必须保留 `source_ref` 和 `source_pages`。
- [ ] 每篇菜谱必须标注“非官方整理，以原扫图为准”。
- [ ] 对明显门店/商用设备参数保留原文语境，不改写成家庭版建议。
- [ ] 对不确定字词使用 `confidence: needs-review`，并在正文标注“待复核”。
- [ ] 拆分后对照 `RECIPE.md` 做一次标题、克数、温度、时间的抽样复核。
- [ ] 避免站点正文直接引用 `Original/` 图片路径，因为该目录不入库。

---

## 阶段四：VitePress 配置与主题

- [ ] 配置 `.vitepress/config.ts`：`lang: 'zh-CN'`、`title`、`description`、`srcDir: 'docs'`。
- [ ] 配置 `themeConfig`：导航、侧栏、社交链接（如有）。
- [ ] 开启本地搜索：`search.provider: 'local'`。
- [ ] 在 `.vitepress/theme/custom.css` 中完成独立视觉规范，避免与参考项目共享命名。
- [ ] 初期侧栏可手写；菜品数量稳定后再评估自动生成脚本。

---

## 阶段五：原始素材与公开策略

- [x] `Original/` 策略：仅本地保留，不入公开仓库。
- [ ] 在 `README.md` 和 `docs/about.md` 说明：公开站不托管原始扫图，只保留来源文件名和页码引用。
- [ ] 若未来需要展示图片，使用 `feature/recipe-image-tiles` 分支产出或另建可公开的压缩图目录，不要直接暴露 `Original/`。
- [ ] 建立勘误渠道说明：Issue / PR 需注明菜品名、`source_ref`、`source_pages`、建议修改。

---

## 阶段六：构建与 Vercel 部署

- [ ] 本地执行 `npm run build`，确认实际输出目录。
- [ ] 添加 `vercel.json`，使 `buildCommand`、`outputDirectory`、`installCommand` 与实际脚本一致。
- [ ] 推送到 GitHub 或 Vercel 支持的 Git 托管。
- [ ] 在 Vercel 新建项目并导入仓库；Framework 可选 Other / Vite，以 `vercel.json` 为准。
- [ ] 验证生产域名：首页、内链、静态图、搜索。
- [ ] 可选：配置自定义域名与 HTTPS。

---

## 阶段七：维护与扩展

- [ ] 菜品数量稳定后，评估脚本生成侧栏和索引。
- [ ] 建立贡献规范：如何新增菜谱、如何标注 `source_ref`、如何处理不确定字词。
- [ ] 定期对照本地 `Original/` 修订正文错误，并更新 frontmatter 的 `updated`。
- [ ] 保持 `RECIPE.md` 与拆分页面的关系清晰：母稿用于核对，站点页面用于发布。

---

## 结构约定

| 项目 | 路径或说明 |
|---|---|
| 核对母稿 | `RECIPE.md` |
| VitePress 文档根 | `docs/` |
| VitePress 配置目录 | 仓库根 `.vitepress/` |
| 构建输出目录 | 待 `npm run build` 后确认，预期为 `.vitepress/dist` |
| 原始扫图目录 | `Original/`，仅本地保留，不入库 |
| 菜谱页面目录 | `docs/recipes/` |
| 说明/参考页面目录 | `docs/reference/` |
| 切图脚本与公开配图 | 见分支 `feature/recipe-image-tiles` |

---

## 快速命令备忘

骨架就绪后以实际 `package.json` 为准：

```bash
npm install
npm run docs:dev
npm run docs:build
```

---

最后更新：2026-05-10
