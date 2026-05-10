# 分支 `feature/recipe-image-tiles` 说明

本分支集中存放**与扫图裁切、小图 tiles、配图清单**相关的全部内容，便于单独评审与迭代，而不混入主线文档提交。

包含但不限于：

- `scripts/extract-recipe-assets.mjs`
- `docs/public/images/recipes/**`（`assets.json` 与各 `slug/tiles/*.jpg`）
- `docs/reference/image-pipeline.md`、`image-assets.md`、`image-coverage.md`

主线（如 `cursor/recipe-md-and-todo-updates`）仅保留文字母稿与站点骨架，通过 `docs/reference/index.md` 指向本分支。
