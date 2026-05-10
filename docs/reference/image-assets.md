# 菜谱图片素材索引（小图 / tiles）

本索引由 `scripts/extract-recipe-assets.mjs` 生成。每个 `crops` 区块在 `box` 内按 **行×列均分** 切成多张独立 JPG，路径形如 `…/tiles/<stem>-01.jpg`。

若某一格仍横跨两张流程照片，请在 `scripts/extract-recipe-assets.mjs` 为该条增加更细的 `box`，或写 `split: { rows: N, cols: M }` 覆盖默认分格。

---

## 蛋品

### 胡麻油炒鸡蛋 · 出品与切配

- **组图拆分**：`4×1` 均分（区块 `01-output-prep`，原文件名 `01-output-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P21-25.jpg` 第 25 页
- **备注**：成品图、料水、大葱花、香葱花切配图。

| # | 小图 |
|:-:|:-----|
| 1 | ![胡麻油炒鸡蛋 出品与切配 #1](/images/recipes/hu-ma-you-chao-ji-dan/tiles/01-output-prep-01.jpg) |
| 2 | ![胡麻油炒鸡蛋 出品与切配 #2](/images/recipes/hu-ma-you-chao-ji-dan/tiles/01-output-prep-02.jpg) |
| 3 | ![胡麻油炒鸡蛋 出品与切配 #3](/images/recipes/hu-ma-you-chao-ji-dan/tiles/01-output-prep-03.jpg) |
| 4 | ![胡麻油炒鸡蛋 出品与切配 #4](/images/recipes/hu-ma-you-chao-ji-dan/tiles/01-output-prep-04.jpg) |


### 胡麻油炒鸡蛋 · 炒制出餐

- **组图拆分**：`4×1` 均分（区块 `02-cook-plate`，原文件名 `02-cook-plate.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P26-30.jpg` 第 26 页
- **备注**：鸡蛋打散、升油温、炒制和出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![胡麻油炒鸡蛋 炒制出餐 #1](/images/recipes/hu-ma-you-chao-ji-dan/tiles/02-cook-plate-01.jpg) |
| 2 | ![胡麻油炒鸡蛋 炒制出餐 #2](/images/recipes/hu-ma-you-chao-ji-dan/tiles/02-cook-plate-02.jpg) |
| 3 | ![胡麻油炒鸡蛋 炒制出餐 #3](/images/recipes/hu-ma-you-chao-ji-dan/tiles/02-cook-plate-03.jpg) |
| 4 | ![胡麻油炒鸡蛋 炒制出餐 #4](/images/recipes/hu-ma-you-chao-ji-dan/tiles/02-cook-plate-04.jpg) |


## 炖菜·主食

### 牛肉土豆条 · 出品切配与牛肉压制

- **组图拆分**：`5×1` 均分（区块 `01-output-prep-pressure`，原文件名 `01-output-prep-pressure.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P15-20.jpg` 第 20 页
- **备注**：成品图、葱蒜土豆切配、牛肉条回热压制和分份。

| # | 小图 |
|:-:|:-----|
| 1 | ![牛肉土豆条 出品切配与牛肉压制 #1](/images/recipes/niu-rou-tu-dou-tiao/tiles/01-output-prep-pressure-01.jpg) |
| 2 | ![牛肉土豆条 出品切配与牛肉压制 #2](/images/recipes/niu-rou-tu-dou-tiao/tiles/01-output-prep-pressure-02.jpg) |
| 3 | ![牛肉土豆条 出品切配与牛肉压制 #3](/images/recipes/niu-rou-tu-dou-tiao/tiles/01-output-prep-pressure-03.jpg) |
| 4 | ![牛肉土豆条 出品切配与牛肉压制 #4](/images/recipes/niu-rou-tu-dou-tiao/tiles/01-output-prep-pressure-04.jpg) |
| 5 | ![牛肉土豆条 出品切配与牛肉压制 #5](/images/recipes/niu-rou-tu-dou-tiao/tiles/01-output-prep-pressure-05.jpg) |


### 牛肉土豆条 · 回热与出餐

- **组图拆分**：`5×1` 均分（区块 `02-reheat-cook-plate`，原文件名 `02-reheat-cook-plate.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P21-25.jpg` 第 21 页
- **备注**：牛肉条回热、压制、收汁和出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![牛肉土豆条 回热与出餐 #1](/images/recipes/niu-rou-tu-dou-tiao/tiles/02-reheat-cook-plate-01.jpg) |
| 2 | ![牛肉土豆条 回热与出餐 #2](/images/recipes/niu-rou-tu-dou-tiao/tiles/02-reheat-cook-plate-02.jpg) |
| 3 | ![牛肉土豆条 回热与出餐 #3](/images/recipes/niu-rou-tu-dou-tiao/tiles/02-reheat-cook-plate-03.jpg) |
| 4 | ![牛肉土豆条 回热与出餐 #4](/images/recipes/niu-rou-tu-dou-tiao/tiles/02-reheat-cook-plate-04.jpg) |
| 5 | ![牛肉土豆条 回热与出餐 #5](/images/recipes/niu-rou-tu-dou-tiao/tiles/02-reheat-cook-plate-05.jpg) |


## 凉菜·拌菜

### 胡麻油调黄瓜 · 出品切配与花生

- **组图拆分**：`4×1` 均分（区块 `01-output-prep-peanuts`，原文件名 `01-output-prep-peanuts.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P36-40.jpg` 第 37 页
- **备注**：成品图、黄瓜返鲜、切配和炸花生米流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![胡麻油调黄瓜 出品切配与花生 #1](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/01-output-prep-peanuts-01.jpg) |
| 2 | ![胡麻油调黄瓜 出品切配与花生 #2](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/01-output-prep-peanuts-02.jpg) |
| 3 | ![胡麻油调黄瓜 出品切配与花生 #3](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/01-output-prep-peanuts-03.jpg) |
| 4 | ![胡麻油调黄瓜 出品切配与花生 #4](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/01-output-prep-peanuts-04.jpg) |


### 胡麻油调黄瓜 · 堂食与外卖出餐

- **组图拆分**：`4×1` 均分（区块 `02-dine-in-takeout`，原文件名 `02-dine-in-takeout.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P36-40.jpg` 第 38 页
- **备注**：堂食拌制出餐和外卖分装图。

| # | 小图 |
|:-:|:-----|
| 1 | ![胡麻油调黄瓜 堂食与外卖出餐 #1](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/02-dine-in-takeout-01.jpg) |
| 2 | ![胡麻油调黄瓜 堂食与外卖出餐 #2](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/02-dine-in-takeout-02.jpg) |
| 3 | ![胡麻油调黄瓜 堂食与外卖出餐 #3](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/02-dine-in-takeout-03.jpg) |
| 4 | ![胡麻油调黄瓜 堂食与外卖出餐 #4](/images/recipes/hu-ma-you-tiao-huang-gua/tiles/02-dine-in-takeout-04.jpg) |


## 凉菜·面点

### 西贝面筋 · 出品与小料

- **组图拆分**：`4×1` 均分（区块 `01-output-and-prep`，原文件名 `01-output-and-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P11-15.jpg` 第 11 页
- **备注**：一代店、三代店、外卖成品图和小料切配图。

| # | 小图 |
|:-:|:-----|
| 1 | ![西贝面筋 出品与小料 #1](/images/recipes/xi-bei-mian-jin/tiles/01-output-and-prep-01.jpg) |
| 2 | ![西贝面筋 出品与小料 #2](/images/recipes/xi-bei-mian-jin/tiles/01-output-and-prep-02.jpg) |
| 3 | ![西贝面筋 出品与小料 #3](/images/recipes/xi-bei-mian-jin/tiles/01-output-and-prep-03.jpg) |
| 4 | ![西贝面筋 出品与小料 #4](/images/recipes/xi-bei-mian-jin/tiles/01-output-and-prep-04.jpg) |


### 西贝面筋 · 酸皮加热与储存

- **组图拆分**：`5×1` 均分（区块 `02-heating-storage`，原文件名 `02-heating-storage.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P11-15.jpg` 第 13 页
- **备注**：速冻酸皮加热、冷鲜酸皮储存、一代店出餐表。

| # | 小图 |
|:-:|:-----|
| 1 | ![西贝面筋 酸皮加热与储存 #1](/images/recipes/xi-bei-mian-jin/tiles/02-heating-storage-01.jpg) |
| 2 | ![西贝面筋 酸皮加热与储存 #2](/images/recipes/xi-bei-mian-jin/tiles/02-heating-storage-02.jpg) |
| 3 | ![西贝面筋 酸皮加热与储存 #3](/images/recipes/xi-bei-mian-jin/tiles/02-heating-storage-03.jpg) |
| 4 | ![西贝面筋 酸皮加热与储存 #4](/images/recipes/xi-bei-mian-jin/tiles/02-heating-storage-04.jpg) |
| 5 | ![西贝面筋 酸皮加热与储存 #5](/images/recipes/xi-bei-mian-jin/tiles/02-heating-storage-05.jpg) |


### 西贝面筋 · 堂食出餐标准

- **组图拆分**：`5×1` 均分（区块 `03-dine-in-plating`，原文件名 `03-dine-in-plating.jpg`）
- **assetKind**：`product`（成品/品相为主）
- **来源**：`Original/P11-15.jpg` 第 14 页
- **备注**：螺纹碗、螺纹圆碗出餐标准和三代店出餐图。

| # | 小图 |
|:-:|:-----|
| 1 | ![西贝面筋 堂食出餐标准 #1](/images/recipes/xi-bei-mian-jin/tiles/03-dine-in-plating-01.jpg) |
| 2 | ![西贝面筋 堂食出餐标准 #2](/images/recipes/xi-bei-mian-jin/tiles/03-dine-in-plating-02.jpg) |
| 3 | ![西贝面筋 堂食出餐标准 #3](/images/recipes/xi-bei-mian-jin/tiles/03-dine-in-plating-03.jpg) |
| 4 | ![西贝面筋 堂食出餐标准 #4](/images/recipes/xi-bei-mian-jin/tiles/03-dine-in-plating-04.jpg) |
| 5 | ![西贝面筋 堂食出餐标准 #5](/images/recipes/xi-bei-mian-jin/tiles/03-dine-in-plating-05.jpg) |


### 西贝面筋 · 外卖与收市储存

- **组图拆分**：`4×1` 均分（区块 `04-takeout-storage`，原文件名 `04-takeout-storage.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P11-15.jpg` 第 15 页
- **备注**：外卖出餐、速冻酸皮应急加热、收市储存说明。

| # | 小图 |
|:-:|:-----|
| 1 | ![西贝面筋 外卖与收市储存 #1](/images/recipes/xi-bei-mian-jin/tiles/04-takeout-storage-01.jpg) |
| 2 | ![西贝面筋 外卖与收市储存 #2](/images/recipes/xi-bei-mian-jin/tiles/04-takeout-storage-02.jpg) |
| 3 | ![西贝面筋 外卖与收市储存 #3](/images/recipes/xi-bei-mian-jin/tiles/04-takeout-storage-03.jpg) |
| 4 | ![西贝面筋 外卖与收市储存 #4](/images/recipes/xi-bei-mian-jin/tiles/04-takeout-storage-04.jpg) |


## 面食·酸汤

### 番茄酸汤夜面鱼鱼 / 挂面 · 出品与番茄去皮

- **组图拆分**：`4×1` 均分（区块 `01-output-tomato-peel`，原文件名 `01-output-tomato-peel.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P26-30.jpg` 第 27 页
- **备注**：夜面鱼鱼、挂面成品图和番茄油炸去皮流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![番茄酸汤夜面鱼鱼 / 挂面 出品与番茄去皮 #1](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/01-output-tomato-peel-01.jpg) |
| 2 | ![番茄酸汤夜面鱼鱼 / 挂面 出品与番茄去皮 #2](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/01-output-tomato-peel-02.jpg) |
| 3 | ![番茄酸汤夜面鱼鱼 / 挂面 出品与番茄去皮 #3](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/01-output-tomato-peel-03.jpg) |
| 4 | ![番茄酸汤夜面鱼鱼 / 挂面 出品与番茄去皮 #4](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/01-output-tomato-peel-04.jpg) |


### 番茄酸汤夜面鱼鱼 / 挂面 · 番茄处理与酸汤熬制

- **组图拆分**：`4×1` 均分（区块 `02-tomato-soup-process`，原文件名 `02-tomato-soup-process.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P26-30.jpg` 第 28 页
- **备注**：果蔬去皮、番茄改刀分份和酸汤熬制流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![番茄酸汤夜面鱼鱼 / 挂面 番茄处理与酸汤熬制 #1](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/02-tomato-soup-process-01.jpg) |
| 2 | ![番茄酸汤夜面鱼鱼 / 挂面 番茄处理与酸汤熬制 #2](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/02-tomato-soup-process-02.jpg) |
| 3 | ![番茄酸汤夜面鱼鱼 / 挂面 番茄处理与酸汤熬制 #3](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/02-tomato-soup-process-03.jpg) |
| 4 | ![番茄酸汤夜面鱼鱼 / 挂面 番茄处理与酸汤熬制 #4](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/02-tomato-soup-process-04.jpg) |


### 番茄酸汤夜面鱼鱼 / 挂面 · 鱼鱼出餐

- **组图拆分**：`4×1` 均分（区块 `03-yu-yu-plating`，原文件名 `03-yu-yu-plating.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P26-30.jpg` 第 29 页
- **备注**：夜面鱼鱼回温、熬制和装入餐具出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![番茄酸汤夜面鱼鱼 / 挂面 鱼鱼出餐 #1](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/03-yu-yu-plating-01.jpg) |
| 2 | ![番茄酸汤夜面鱼鱼 / 挂面 鱼鱼出餐 #2](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/03-yu-yu-plating-02.jpg) |
| 3 | ![番茄酸汤夜面鱼鱼 / 挂面 鱼鱼出餐 #3](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/03-yu-yu-plating-03.jpg) |
| 4 | ![番茄酸汤夜面鱼鱼 / 挂面 鱼鱼出餐 #4](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/03-yu-yu-plating-04.jpg) |


### 番茄酸汤夜面鱼鱼 / 挂面 · 挂面出餐

- **组图拆分**：`5×1` 均分（区块 `04-noodle-plating`，原文件名 `04-noodle-plating.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P26-30.jpg` 第 30 页
- **备注**：荷包蛋蒸制、挂面煮制、酸汤加热和浇汤出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![番茄酸汤夜面鱼鱼 / 挂面 挂面出餐 #1](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/04-noodle-plating-01.jpg) |
| 2 | ![番茄酸汤夜面鱼鱼 / 挂面 挂面出餐 #2](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/04-noodle-plating-02.jpg) |
| 3 | ![番茄酸汤夜面鱼鱼 / 挂面 挂面出餐 #3](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/04-noodle-plating-03.jpg) |
| 4 | ![番茄酸汤夜面鱼鱼 / 挂面 挂面出餐 #4](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/04-noodle-plating-04.jpg) |
| 5 | ![番茄酸汤夜面鱼鱼 / 挂面 挂面出餐 #5](/images/recipes/fan-qie-suan-tang-ye-mian-yu-yu-gua-mian/tiles/04-noodle-plating-05.jpg) |


## 牛羊肉·烤

### 草原嫩烤羊排 · 出品与切配

- **组图拆分**：`2×1` 均分（区块 `01-output-and-prep`，原文件名 `01-output-and-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P1-5.jpg` 第 2 页
- **备注**：成品图、餐具说明、白洋葱条切配图。

| # | 小图 |
|:-:|:-----|
| 1 | ![草原嫩烤羊排 出品与切配 #1](/images/recipes/cao-yuan-nen-kao-yang-pai/tiles/01-output-and-prep-01.jpg) |
| 2 | ![草原嫩烤羊排 出品与切配 #2](/images/recipes/cao-yuan-nen-kao-yang-pai/tiles/01-output-and-prep-02.jpg) |


### 草原嫩烤羊排 · 烤制出餐

- **组图拆分**：`2×1` 均分（区块 `02-cook-and-plate`，原文件名 `02-cook-and-plate.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P1-5.jpg` 第 3 页
- **备注**：刷玉米糊、改刀装盘、铁板出餐流程图。

| # | 小图 |
|:-:|:-----|
| 1 | ![草原嫩烤羊排 烤制出餐 #1](/images/recipes/cao-yuan-nen-kao-yang-pai/tiles/02-cook-and-plate-01.jpg) |
| 2 | ![草原嫩烤羊排 烤制出餐 #2](/images/recipes/cao-yuan-nen-kao-yang-pai/tiles/02-cook-and-plate-02.jpg) |


### 一把羊肉串配现烤馕 · 出品解冻与整理

- **组图拆分**：`4×1` 均分（区块 `01-output-thaw-prep`，原文件名 `01-output-thaw-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P5-10.jpg` 第 7 页
- **备注**：成品图、解冻标准、整理羊肉串和烤炉设置。

| # | 小图 |
|:-:|:-----|
| 1 | ![一把羊肉串配现烤馕 出品解冻与整理 #1](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/01-output-thaw-prep-01.jpg) |
| 2 | ![一把羊肉串配现烤馕 出品解冻与整理 #2](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/01-output-thaw-prep-02.jpg) |
| 3 | ![一把羊肉串配现烤馕 出品解冻与整理 #3](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/01-output-thaw-prep-03.jpg) |
| 4 | ![一把羊肉串配现烤馕 出品解冻与整理 #4](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/01-output-thaw-prep-04.jpg) |


### 一把羊肉串配现烤馕 · 现烤馕流程

- **组图拆分**：`4×1` 均分（区块 `02-nang-process`，原文件名 `02-nang-process.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P5-10.jpg` 第 8 页
- **备注**：烤炉预热、撒面粉、拉伸馕坯、烤馕、刷羊油和储存。

| # | 小图 |
|:-:|:-----|
| 1 | ![一把羊肉串配现烤馕 现烤馕流程 #1](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/02-nang-process-01.jpg) |
| 2 | ![一把羊肉串配现烤馕 现烤馕流程 #2](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/02-nang-process-02.jpg) |
| 3 | ![一把羊肉串配现烤馕 现烤馕流程 #3](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/02-nang-process-03.jpg) |
| 4 | ![一把羊肉串配现烤馕 现烤馕流程 #4](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/02-nang-process-04.jpg) |


### 一把羊肉串配现烤馕 · 羊肉串烤制

- **组图拆分**：`4×1` 均分（区块 `03-skewer-process`，原文件名 `03-skewer-process.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P5-10.jpg` 第 9 页
- **备注**：羊肉串烤炉预热、烤制、撒料、馕改刀和出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![一把羊肉串配现烤馕 羊肉串烤制 #1](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/03-skewer-process-01.jpg) |
| 2 | ![一把羊肉串配现烤馕 羊肉串烤制 #2](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/03-skewer-process-02.jpg) |
| 3 | ![一把羊肉串配现烤馕 羊肉串烤制 #3](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/03-skewer-process-03.jpg) |
| 4 | ![一把羊肉串配现烤馕 羊肉串烤制 #4](/images/recipes/yang-rou-chuan-pei-xian-kao-nang/tiles/03-skewer-process-04.jpg) |


## 牛羊肉·煮制

### 羊排羊腿羊棒煮制 · 解冻与蔬菜组合

- **组图拆分**：`4×1` 均分（区块 `01-thaw-vegetables`，原文件名 `01-thaw-vegetables.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P36-40.jpg` 第 39 页
- **备注**：羊排、羊前腿、羊前棒解冻和蔬菜组合说明。

| # | 小图 |
|:-:|:-----|
| 1 | ![羊排羊腿羊棒煮制 解冻与蔬菜组合 #1](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/01-thaw-vegetables-01.jpg) |
| 2 | ![羊排羊腿羊棒煮制 解冻与蔬菜组合 #2](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/01-thaw-vegetables-02.jpg) |
| 3 | ![羊排羊腿羊棒煮制 解冻与蔬菜组合 #3](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/01-thaw-vegetables-03.jpg) |
| 4 | ![羊排羊腿羊棒煮制 解冻与蔬菜组合 #4](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/01-thaw-vegetables-04.jpg) |


### 羊排羊腿羊棒煮制 · 改刀预烤与汆水

- **组图拆分**：`4×1` 均分（区块 `02-prep-roast-blanch`，原文件名 `02-prep-roast-blanch.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P36-40.jpg` 第 40 页
- **备注**：羊腿改刀、羊排羊腿预烤和羊前棒改刀汆水流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![羊排羊腿羊棒煮制 改刀预烤与汆水 #1](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/02-prep-roast-blanch-01.jpg) |
| 2 | ![羊排羊腿羊棒煮制 改刀预烤与汆水 #2](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/02-prep-roast-blanch-02.jpg) |
| 3 | ![羊排羊腿羊棒煮制 改刀预烤与汆水 #3](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/02-prep-roast-blanch-03.jpg) |
| 4 | ![羊排羊腿羊棒煮制 改刀预烤与汆水 #4](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/02-prep-roast-blanch-04.jpg) |


### 羊排羊腿羊棒煮制 · 兑汤煮制与分份

- **组图拆分**：`4×1` 均分（区块 `03-soup-cook-portion`，原文件名 `03-soup-cook-portion.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P41-42.jpg` 第 41 页
- **备注**：兑汤、熬制、羊排分份、隔夜储存和应急出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![羊排羊腿羊棒煮制 兑汤煮制与分份 #1](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/03-soup-cook-portion-01.jpg) |
| 2 | ![羊排羊腿羊棒煮制 兑汤煮制与分份 #2](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/03-soup-cook-portion-02.jpg) |
| 3 | ![羊排羊腿羊棒煮制 兑汤煮制与分份 #3](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/03-soup-cook-portion-03.jpg) |
| 4 | ![羊排羊腿羊棒煮制 兑汤煮制与分份 #4](/images/recipes/yang-pai-yang-tui-yang-bang-zhu-zhi/tiles/03-soup-cook-portion-04.jpg) |


## 蔬菜·葱油

### 葱油蔬菜系列 · 出品与清洗

- **组图拆分**：`5×1` 均分（区块 `01-output-cleaning`，原文件名 `01-output-cleaning.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P15-20.jpg` 第 16 页
- **备注**：多种葱油蔬菜成品图和蔬菜清洗流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![葱油蔬菜系列 出品与清洗 #1](/images/recipes/cong-you-shu-cai/tiles/01-output-cleaning-01.jpg) |
| 2 | ![葱油蔬菜系列 出品与清洗 #2](/images/recipes/cong-you-shu-cai/tiles/01-output-cleaning-02.jpg) |
| 3 | ![葱油蔬菜系列 出品与清洗 #3](/images/recipes/cong-you-shu-cai/tiles/01-output-cleaning-03.jpg) |
| 4 | ![葱油蔬菜系列 出品与清洗 #4](/images/recipes/cong-you-shu-cai/tiles/01-output-cleaning-04.jpg) |
| 5 | ![葱油蔬菜系列 出品与清洗 #5](/images/recipes/cong-you-shu-cai/tiles/01-output-cleaning-05.jpg) |


### 葱油蔬菜系列 · 改刀

- **组图拆分**：`4×1` 均分（区块 `02-cutting`，原文件名 `02-cutting.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P15-20.jpg` 第 17 页
- **备注**：蔬菜改刀标准表和罗马生菜、奶白菜等改刀图。

| # | 小图 |
|:-:|:-----|
| 1 | ![葱油蔬菜系列 改刀 #1](/images/recipes/cong-you-shu-cai/tiles/02-cutting-01.jpg) |
| 2 | ![葱油蔬菜系列 改刀 #2](/images/recipes/cong-you-shu-cai/tiles/02-cutting-02.jpg) |
| 3 | ![葱油蔬菜系列 改刀 #3](/images/recipes/cong-you-shu-cai/tiles/02-cutting-03.jpg) |
| 4 | ![葱油蔬菜系列 改刀 #4](/images/recipes/cong-you-shu-cai/tiles/02-cutting-04.jpg) |


### 葱油蔬菜系列 · 烫制出餐

- **组图拆分**：`3×1` 均分（区块 `03-blanching-plating`，原文件名 `03-blanching-plating.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P15-20.jpg` 第 19 页
- **备注**：烫制、装盘、浇汁出餐流程图。

| # | 小图 |
|:-:|:-----|
| 1 | ![葱油蔬菜系列 烫制出餐 #1](/images/recipes/cong-you-shu-cai/tiles/03-blanching-plating-01.jpg) |
| 2 | ![葱油蔬菜系列 烫制出餐 #2](/images/recipes/cong-you-shu-cai/tiles/03-blanching-plating-02.jpg) |
| 3 | ![葱油蔬菜系列 烫制出餐 #3](/images/recipes/cong-you-shu-cai/tiles/03-blanching-plating-03.jpg) |


## 水产·烤

### 葱香烤鱼 · 出品解冻与切配

- **组图拆分**：`4×1` 均分（区块 `01-output-thaw-prep`，原文件名 `01-output-thaw-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P1-5.jpg` 第 4 页
- **备注**：成品图、解冻示意、白洋葱圈切配、红油面糊表。

| # | 小图 |
|:-:|:-----|
| 1 | ![葱香烤鱼 出品解冻与切配 #1](/images/recipes/cong-xiang-kao-yu/tiles/01-output-thaw-prep-01.jpg) |
| 2 | ![葱香烤鱼 出品解冻与切配 #2](/images/recipes/cong-xiang-kao-yu/tiles/01-output-thaw-prep-02.jpg) |
| 3 | ![葱香烤鱼 出品解冻与切配 #3](/images/recipes/cong-xiang-kao-yu/tiles/01-output-thaw-prep-03.jpg) |
| 4 | ![葱香烤鱼 出品解冻与切配 #4](/images/recipes/cong-xiang-kao-yu/tiles/01-output-thaw-prep-04.jpg) |


### 葱香烤鱼 · 辣版出餐

- **组图拆分**：`5×1` 均分（区块 `02-spicy-process`，原文件名 `02-spicy-process.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P1-5.jpg` 第 5 页
- **备注**：辣版烤箱预热、擦水刷料、撒料、面糊、烤制和装盘流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![葱香烤鱼 辣版出餐 #1](/images/recipes/cong-xiang-kao-yu/tiles/02-spicy-process-01.jpg) |
| 2 | ![葱香烤鱼 辣版出餐 #2](/images/recipes/cong-xiang-kao-yu/tiles/02-spicy-process-02.jpg) |
| 3 | ![葱香烤鱼 辣版出餐 #3](/images/recipes/cong-xiang-kao-yu/tiles/02-spicy-process-03.jpg) |
| 4 | ![葱香烤鱼 辣版出餐 #4](/images/recipes/cong-xiang-kao-yu/tiles/02-spicy-process-04.jpg) |
| 5 | ![葱香烤鱼 辣版出餐 #5](/images/recipes/cong-xiang-kao-yu/tiles/02-spicy-process-05.jpg) |


### 葱香烤鱼 · 免辣版出餐

- **组图拆分**：`4×1` 均分（区块 `03-mild-process`，原文件名 `03-mild-process.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P5-10.jpg` 第 6 页
- **备注**：免辣版孜然椒盐、投料、刷油、调味、装盘流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![葱香烤鱼 免辣版出餐 #1](/images/recipes/cong-xiang-kao-yu/tiles/03-mild-process-01.jpg) |
| 2 | ![葱香烤鱼 免辣版出餐 #2](/images/recipes/cong-xiang-kao-yu/tiles/03-mild-process-02.jpg) |
| 3 | ![葱香烤鱼 免辣版出餐 #3](/images/recipes/cong-xiang-kao-yu/tiles/03-mild-process-03.jpg) |
| 4 | ![葱香烤鱼 免辣版出餐 #4](/images/recipes/cong-xiang-kao-yu/tiles/03-mild-process-04.jpg) |


### 嫩烤 DHA 大黄鱼 · 出品与烤制

- **组图拆分**：`4×1` 均分（区块 `01-output-and-process`，原文件名 `01-output-and-process.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P5-10.jpg` 第 10 页
- **备注**：成品图、解冻、投料、空气炸锅烤制和浇汁出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![嫩烤 DHA 大黄鱼 出品与烤制 #1](/images/recipes/nen-kao-dha-da-huang-yu/tiles/01-output-and-process-01.jpg) |
| 2 | ![嫩烤 DHA 大黄鱼 出品与烤制 #2](/images/recipes/nen-kao-dha-da-huang-yu/tiles/01-output-and-process-02.jpg) |
| 3 | ![嫩烤 DHA 大黄鱼 出品与烤制 #3](/images/recipes/nen-kao-dha-da-huang-yu/tiles/01-output-and-process-03.jpg) |
| 4 | ![嫩烤 DHA 大黄鱼 出品与烤制 #4](/images/recipes/nen-kao-dha-da-huang-yu/tiles/01-output-and-process-04.jpg) |


## 汤羹·炖

### 鸡汤白玉山药炖豆腐 · 出品与切配

- **组图拆分**：`4×1` 均分（区块 `01-output-prep`，原文件名 `01-output-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P21-25.jpg` 第 22 页
- **备注**：成品图、冷笋、豆腐、蒜苗、山药切配图。

| # | 小图 |
|:-:|:-----|
| 1 | ![鸡汤白玉山药炖豆腐 出品与切配 #1](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/01-output-prep-01.jpg) |
| 2 | ![鸡汤白玉山药炖豆腐 出品与切配 #2](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/01-output-prep-02.jpg) |
| 3 | ![鸡汤白玉山药炖豆腐 出品与切配 #3](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/01-output-prep-03.jpg) |
| 4 | ![鸡汤白玉山药炖豆腐 出品与切配 #4](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/01-output-prep-04.jpg) |


### 鸡汤白玉山药炖豆腐 · 半成品处理

- **组图拆分**：`4×1` 均分（区块 `02-prep-components`，原文件名 `02-prep-components.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P21-25.jpg` 第 23 页
- **备注**：蒸河虾粒、蒸山药块和鸡汤兑制流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![鸡汤白玉山药炖豆腐 半成品处理 #1](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/02-prep-components-01.jpg) |
| 2 | ![鸡汤白玉山药炖豆腐 半成品处理 #2](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/02-prep-components-02.jpg) |
| 3 | ![鸡汤白玉山药炖豆腐 半成品处理 #3](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/02-prep-components-03.jpg) |
| 4 | ![鸡汤白玉山药炖豆腐 半成品处理 #4](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/02-prep-components-04.jpg) |


### 鸡汤白玉山药炖豆腐 · 出餐

- **组图拆分**：`4×1` 均分（区块 `03-cook-plate`，原文件名 `03-cook-plate.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P21-25.jpg` 第 24 页
- **备注**：投料、焖制和砂锅出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![鸡汤白玉山药炖豆腐 出餐 #1](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/03-cook-plate-01.jpg) |
| 2 | ![鸡汤白玉山药炖豆腐 出餐 #2](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/03-cook-plate-02.jpg) |
| 3 | ![鸡汤白玉山药炖豆腐 出餐 #3](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/03-cook-plate-03.jpg) |
| 4 | ![鸡汤白玉山药炖豆腐 出餐 #4](/images/recipes/ji-tang-bai-yu-shan-yao-dun-dou-fu/tiles/03-cook-plate-04.jpg) |


## 甜品·凉糕

### 黄米凉糕 · 出品与原料预处理

- **组图拆分**：`4×1` 均分（区块 `01-output-prep`，原文件名 `01-output-prep.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P31-35.jpg` 第 31 页
- **备注**：成品图、葡萄干回软、蔓越莓改刀、蜂蜜水和金瓜泥回热。

| # | 小图 |
|:-:|:-----|
| 1 | ![黄米凉糕 出品与原料预处理 #1](/images/recipes/huang-mi-liang-gao/tiles/01-output-prep-01.jpg) |
| 2 | ![黄米凉糕 出品与原料预处理 #2](/images/recipes/huang-mi-liang-gao/tiles/01-output-prep-02.jpg) |
| 3 | ![黄米凉糕 出品与原料预处理 #3](/images/recipes/huang-mi-liang-gao/tiles/01-output-prep-03.jpg) |
| 4 | ![黄米凉糕 出品与原料预处理 #4](/images/recipes/huang-mi-liang-gao/tiles/01-output-prep-04.jpg) |


### 黄米凉糕 · 蒸制与糯米装模

- **组图拆分**：`4×1` 均分（区块 `02-steam-form-rice`，原文件名 `02-steam-form-rice.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P31-35.jpg` 第 32 页
- **备注**：泡米、蒸制、调色调味和糯米装模成型流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![黄米凉糕 蒸制与糯米装模 #1](/images/recipes/huang-mi-liang-gao/tiles/02-steam-form-rice-01.jpg) |
| 2 | ![黄米凉糕 蒸制与糯米装模 #2](/images/recipes/huang-mi-liang-gao/tiles/02-steam-form-rice-02.jpg) |
| 3 | ![黄米凉糕 蒸制与糯米装模 #3](/images/recipes/huang-mi-liang-gao/tiles/02-steam-form-rice-03.jpg) |
| 4 | ![黄米凉糕 蒸制与糯米装模 #4](/images/recipes/huang-mi-liang-gao/tiles/02-steam-form-rice-04.jpg) |


### 黄米凉糕 · 黄米装模与分份

- **组图拆分**：`4×1` 均分（区块 `03-form-cut`，原文件名 `03-form-cut.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P31-35.jpg` 第 33 页
- **备注**：黄米翻拌、成型、储存、刻痕、分份和加盖备用。

| # | 小图 |
|:-:|:-----|
| 1 | ![黄米凉糕 黄米装模与分份 #1](/images/recipes/huang-mi-liang-gao/tiles/03-form-cut-01.jpg) |
| 2 | ![黄米凉糕 黄米装模与分份 #2](/images/recipes/huang-mi-liang-gao/tiles/03-form-cut-02.jpg) |
| 3 | ![黄米凉糕 黄米装模与分份 #3](/images/recipes/huang-mi-liang-gao/tiles/03-form-cut-03.jpg) |
| 4 | ![黄米凉糕 黄米装模与分份 #4](/images/recipes/huang-mi-liang-gao/tiles/03-form-cut-04.jpg) |


### 黄米凉糕 · 出餐与保存

- **组图拆分**：`4×1` 均分（区块 `04-plating-storage`，原文件名 `04-plating-storage.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P31-35.jpg` 第 34 页
- **备注**：凉糕切割、整型出餐和赏味期表。

| # | 小图 |
|:-:|:-----|
| 1 | ![黄米凉糕 出餐与保存 #1](/images/recipes/huang-mi-liang-gao/tiles/04-plating-storage-01.jpg) |
| 2 | ![黄米凉糕 出餐与保存 #2](/images/recipes/huang-mi-liang-gao/tiles/04-plating-storage-02.jpg) |
| 3 | ![黄米凉糕 出餐与保存 #3](/images/recipes/huang-mi-liang-gao/tiles/04-plating-storage-03.jpg) |
| 4 | ![黄米凉糕 出餐与保存 #4](/images/recipes/huang-mi-liang-gao/tiles/04-plating-storage-04.jpg) |


## 小炒

### 小炒草原牛肉 · 出品切配与分份

- **组图拆分**：`4×1` 均分（区块 `01-output-prep-portion`，原文件名 `01-output-prep-portion.jpg`）
- **assetKind**：`mixed`（混合（品相+流程））
- **来源**：`Original/P31-35.jpg` 第 35 页
- **备注**：成品图、小黄姜、拍蒜、红尖椒、香芹切配和牛肉片分份。

| # | 小图 |
|:-:|:-----|
| 1 | ![小炒草原牛肉 出品切配与分份 #1](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/01-output-prep-portion-01.jpg) |
| 2 | ![小炒草原牛肉 出品切配与分份 #2](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/01-output-prep-portion-02.jpg) |
| 3 | ![小炒草原牛肉 出品切配与分份 #3](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/01-output-prep-portion-03.jpg) |
| 4 | ![小炒草原牛肉 出品切配与分份 #4](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/01-output-prep-portion-04.jpg) |


### 小炒草原牛肉 · 炒制出餐

- **组图拆分**：`5×1` 均分（区块 `02-cook-plate`，原文件名 `02-cook-plate.jpg`）
- **assetKind**：`process`（流程/操作为主）
- **来源**：`Original/P36-40.jpg` 第 36 页
- **备注**：炒制小料、炒牛肉片和出餐流程。

| # | 小图 |
|:-:|:-----|
| 1 | ![小炒草原牛肉 炒制出餐 #1](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/02-cook-plate-01.jpg) |
| 2 | ![小炒草原牛肉 炒制出餐 #2](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/02-cook-plate-02.jpg) |
| 3 | ![小炒草原牛肉 炒制出餐 #3](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/02-cook-plate-03.jpg) |
| 4 | ![小炒草原牛肉 炒制出餐 #4](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/02-cook-plate-04.jpg) |
| 5 | ![小炒草原牛肉 炒制出餐 #5](/images/recipes/xiao-chao-cao-yuan-niu-rou/tiles/02-cook-plate-05.jpg) |

