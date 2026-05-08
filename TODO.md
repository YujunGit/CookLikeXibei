# CookLikeXibei 开发指引与待办清单

本文档作为后续开发的**流程说明**与**可勾选待办**，随项目推进自行更新勾选状态与条目。

---

## 阶段一：仓库与工程骨架

- [ ] 初始化 `package.json`（`type: "module"`，脚本含 `docs:dev` / `docs:build` / `build`）
- [ ] 安装 VitePress 为开发依赖，确认 Node 版本（建议 ≥ 18）
- [ ] 确定文档根目录方案（推荐：`recipes/` 为 Markdown 根，`.vitepress` 在仓库根；或整站置于子目录，二选一后写进本文档「结构约定」）
- [ ] 添加 `.gitignore`（`node_modules`、构建产物、本地环境文件等）
- [ ] 撰写根目录 `README.md`：项目简介、非官方声明、资料来源说明、本地运行命令、贡献方式

---

## 阶段二：内容与目录约定

- [ ] 在 `recipes/`（或选定根）下创建 `index.md` 首页与 `about.md`（免责声明、贡献指南摘要）
- [ ] 按西贝公开菜谱的实际结构划分分类目录（例如 `recipes/categories/面食/` 等，名称以扫图为准再迭代）
- [ ] 定稿**单篇菜谱模板**（frontmatter 字段：`title`、`source`、`source_ref`（对应 `Original/` 文件名）、`category`、`tags`、`updated` 等）
- [ ] 从 `Original/P1-5.jpg` 起逐张核对，将菜品转写为 Markdown（先完成少量篇目以验证模板）
- [ ] 约定配图存放位置（如 `public/images/`）及在正文中的引用路径

---

## 阶段三：VitePress 配置与主题

- [ ] 配置 `.vitepress/config.ts`：`lang: 'zh-CN'`、`title`、`description`、`srcDir`（若使用子目录）、`cleanUrls`（按需）
- [ ] 配置 `themeConfig`：导航、侧栏（初期可手写；菜品增多后再考虑生成脚本）
- [ ] 开启本地搜索 `search.provider: 'local'`（按需）
- [ ] 在 `.vitepress/theme/custom.css` 中完成**独立**视觉规范（色板、字体、间距），与参考项目无关联命名
- [ ] （可选）`theme/index.ts` 注册自定义组件或布局

---

## 阶段四：原始素材与仓库策略

- [ ] 决定 `Original/` 策略：**公开仓库包含扫图** / **仅本地或 LFS** / **不入库仅个人备份**（三选一，并在 README 中说明）
- [ ] 若扫图体积大：评估 Git LFS 或仅上传压缩图至 `public/`
- [ ] 在 `about.md` 或 README 中说明公开资料的合理使用与勘误渠道（Issue 等）

---

## 阶段五：构建与 Vercel 部署

- [ ] 本地执行 `npm run build`，确认 VitePress **实际输出目录**（常见为 `.vitepress/dist` 或 `recipes/.vitepress/dist`，以构建日志为准）
- [ ] 在仓库根添加 `vercel.json`：`buildCommand`、`outputDirectory`、`installCommand` 与上一步一致
- [ ] 将仓库推送到 GitHub（或 Vercel 支持的 Git 托管）
- [ ] 在 Vercel 新建项目并导入仓库；Framework 选 Other / Vite，以 `vercel.json` 为准
- [ ] 验证生产域名：首页、内链、静态图、搜索（若启用）
- [ ] （可选）配置自定义域名与 HTTPS

---

## 阶段六：维护与扩展

- [ ] 菜品数量增加后：评估用脚本生成侧栏/索引（保持与当前 `config` 结构兼容）
- [ ] 建立简单贡献规范：如何新增菜谱、如何标注 `source_ref`
- [ ] 定期对照 `Original/` 扫图修订正文错误（在 frontmatter 更新 `updated`）

---

## 结构约定（填完后作为单一事实来源）

> 在阶段一、二完成后，把最终路径写在这里，避免多人或日后自己混淆。

| 项目 | 路径或说明 |
|------|------------|
| Markdown 文档根 | _待填：例如 `recipes/`_ |
| VitePress 配置目录 | _待填：例如 仓库根 `.vitepress/`_ |
| 构建输出目录 | _待填：以 `npm run build` 日志为准_ |
| 原始扫图目录 | `Original/`（已存在分页 JPG） |
| 站点配图目录 | _待填：例如 `public/images/`_ |

---

## 快速命令备忘（骨架就绪后替换为实际脚本名）

```bash
npm install
npm run docs:dev    # 本地预览，端口以终端提示为准
npm run docs:build  # 或 npm run build，与 package.json 保持一致
```

---

*最后更新：可在每次大改动后改日期，便于协作者了解文档新鲜度。*
