# 菜谱图片流水线说明

本文说明如何把 `Original/` 分页扫图变成**可按站使用的、带分类元数据的图片资产**，并与 `RECIPE.md` 母稿对齐。

---

## 1. 目标与当前实现

| 目标 | 实现方式 |
|------|-----------|
| 从扫图中裁**小图**（不要整页拼图） | 先在 `box` 内圈出「只含该小节」的矩形，再按 `split` **均分网格**切成多张 JPG，输出到 `docs/public/images/recipes/<slug>/tiles/<stem>-NN.jpg`。 |
| 默认分格 | 未写 `split` 时，按 `box` 高度自动选 `rows`（约 1～5 行、`cols` 多为 1）；与真实照片行数不符时，请在该条 crop 上写 `split: { rows: N, cols: M }`。 |
| 按菜归类、便于建站 | 清单：`docs/public/images/recipes/assets.json`（**每条为一格小图**，含 `tileIndex`、`group`、`split` 等）。 |
| 成品 vs 流程 | `assetKind`：`product` / `process` / `mixed`（由 `section` + `note` 推断，整组共用）。 |
| 站点导航分类 | `categoryId` / `categoryLabel`（`CATEGORY_BY_SLUG`）。 |
| 核对是否漏页 | `docs/reference/image-coverage.md`。 |

---

## 2. 目录约定

```text
Original/                          # 本地分页 JPG，不入库（.gitignore）
docs/public/images/recipes/
  <slug>/tiles/<stem>-01.jpg      # 均分后的小图（唯一产物；旧版根目录单张大拼图已废弃）
  assets.json                      # 每张小图一条记录
docs/reference/
  image-assets.md                  # 人类可读索引（表格列出每组 tiles）
  image-coverage.md                # 分页覆盖缺口（自动生成）
  image-pipeline.md                # 本说明
scripts/extract-recipe-assets.mjs
```

---

## 3. 本地出图命令

在 **macOS** 上、已放入 `Original/*.jpg` 时：

```bash
cd /path/to/CookLikeXibei
node scripts/extract-recipe-assets.mjs
```

仅想更新 JSON/Markdown、**不写 JPG**（例如 CI 或无扫图环境）：

```bash
SKIP_CROP=1 node scripts/extract-recipe-assets.mjs
```

只打印将要执行的裁切、不写文件：

```bash
node scripts/extract-recipe-assets.mjs --dry-run
```

---

## 4. 如何新增或调整一条裁切

1. 在 `scripts/extract-recipe-assets.mjs` 的 `crops` 数组中追加对象，字段含义：  
   - `source` / `page`：扫图键与**逻辑页码**。  
   - `recipe` / `slug` / `section` / `filename`：展示名、目录名、小节标题、**组图 stem**（如 `01-output-and-prep.jpg` 会生成 `tiles/01-output-and-prep-01.jpg` …）。  
   - `box`：`[x, y, width, height]`，像素；`y` 相对**该页竖条顶端**。  
   - `split`（可选）：`{ rows: 4, cols: 1 }` 强制均分格数；不写则用 `defaultSplitForBoxHeight`。  
   - `note`：人类备注；参与 `assetKind`。  
2. 新 `slug` 时补 `CATEGORY_BY_SLUG`。  
3. 跑脚本后检查 `image-assets.md` 表格：若一格内仍有两张图，**改小 `box`** 或 **增大 `rows`**，必要时拆成两条 `crops`。  
4. 用预览确认未切到邻页。

---

## 5. 已知缺口与母稿对齐（审阅结论）

- **分页缺口**：`image-coverage.md` 当前列出未配置裁切的页（例如 `P11-15` 第 12 页、`P15-20` 第 18 页）。若该页仅为表格/文字、无独立流程图，可在脚本 `INTENTIONAL_PAGE_SKIP` 中加入 `P11-15:12` 等并注明原因；否则应补 `crops` 条目。  
- **菜名与母稿**：`RECIPE.md` 使用「西贝凉皮」「燕麦凉糕」「小炒黄牛肉」等，裁切脚本中部分展示名为「西贝面筋」「黄米凉糕」「小炒草原牛肉」——以扫图标题为准统一一次，并同步改 `slug` / 目录名 / 未来 VitePress 路由。  
- **母稿有、裁切尚无**：`RECIPE.md` 中的 **北京葱油海鲂鱼**、**兴和野山椒鸡** 等若在扫图中有整页流程图，需新增 `crops` + 分类映射；若与现有条目共页，考虑拆成第二条 crop（更小 `box`）避免一张图混多菜。  
- **非菜品页**：第 1 页信函、第 42 页企业说明已排除在覆盖缺口之外；若要做「关于本站」素材，可单独手工导出到 `docs/public/images/meta/`，不要混入 `recipes/`。

---

## 6. 后续建站建议

- 列表页：按 `categoryId` 分组；封面可取 `tileIndex === 1` 或 `group` 以 `01-` 开头且 `tileIndex === 1` 的图。  
- 详情页：按 `slug` + `group` + `tileIndex` 排序展示 `tiles`；`tileBoxOnSource` 便于以后重做切图。  
- 大图体积：可对小图再跑 `cwebp` / Sharp；**不要**丢本地 `Original/` 工作稿。

---

## 7. 与 `TODO.md` 的关系

图片相关待办以 `TODO.md` 中「图素 / 覆盖 / 对齐」小节为准；本文件描述操作细节与决策依据。
