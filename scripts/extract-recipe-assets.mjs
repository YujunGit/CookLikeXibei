import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dryRun = process.argv.includes('--dry-run');
const skipBinaryCrop =
  process.env.SKIP_CROP === '1' || dryRun || process.platform !== 'darwin' || !existsSync('/usr/bin/sips');

/** 站点导航用分类（slug → 稳定 id + 中文标签） */
const CATEGORY_BY_SLUG = {
  'cao-yuan-nen-kao-yang-pai': { id: 'lamb-grill', label: '牛羊肉·烤' },
  'yang-rou-chuan-pei-xian-kao-nang': { id: 'lamb-grill', label: '牛羊肉·烤' },
  'yang-pai-yang-tui-yang-bang-zhu-zhi': { id: 'lamb-braise', label: '牛羊肉·煮制' },
  'cong-xiang-kao-yu': { id: 'seafood-grill', label: '水产·烤' },
  'nen-kao-dha-da-huang-yu': { id: 'seafood-grill', label: '水产·烤' },
  'xi-bei-mian-jin': { id: 'cold-starch', label: '凉菜·面点' },
  'cong-you-shu-cai': { id: 'veg-scallion', label: '蔬菜·葱油' },
  'niu-rou-tu-dou-tiao': { id: 'stew-noodle', label: '炖菜·主食' },
  'ji-tang-bai-yu-shan-yao-dun-dou-fu': { id: 'soup-stew', label: '汤羹·炖' },
  'hu-ma-you-chao-ji-dan': { id: 'egg', label: '蛋品' },
  'fan-qie-suan-tang-ye-mian-yu-yu-gua-mian': { id: 'noodle', label: '面食·酸汤' },
  'huang-mi-liang-gao': { id: 'dessert', label: '甜品·凉糕' },
  'xiao-chao-cao-yuan-niu-rou': { id: 'stir-fry', label: '小炒' },
  'hu-ma-you-tiao-huang-gua': { id: 'cold-veg', label: '凉菜·拌菜' },
};

/** 非菜品页：不计入「缺裁」告警 */
const INTENTIONAL_PAGE_SKIP = new Set(['P1-5:1', 'P41-42:42']);

function inferAssetKind(entry) {
  const t = `${entry.section}${entry.note}`;
  if (/成品|出品|品相|一代店|三代店|外卖成品/i.test(t)) {
    if (/流程|烫制|烤制|炒制|步骤|切配|解冻|改刀|投料|装模|熬制|压制|汆水|兑汤|拌制|储存/i.test(t)) {
      return 'mixed';
    }
    return 'product';
  }
  if (/流程|烫制|烤制|炒制|步骤|改刀|装盘|压制|汆水|兑汤|拌制|切配|解冻|熬制|储存|加热/i.test(t)) {
    return 'process';
  }
  return 'mixed';
}

function categoryForSlug(slug) {
  return CATEGORY_BY_SLUG[slug] ?? { id: 'uncategorized', label: '未分类' };
}

/** 去掉扩展名，作为 tiles 文件名前缀 */
function stemFromFilename(filename) {
  return filename.replace(/\.(jpe?g)$/i, '');
}

/**
 * 未写 `split` 时，按区块高度粗分格数（竖向流程图常见多图上下叠放）。
 * 可在单条 crop 上写 `split: { rows: 3, cols: 1 }` 精确覆盖。
 */
function defaultSplitForBoxHeight(boxHeight) {
  if (boxHeight < 320) return { rows: 1, cols: 1 };
  if (boxHeight < 450) return { rows: 2, cols: 1 };
  if (boxHeight < 600) return { rows: 3, cols: 1 };
  if (boxHeight < 760) return { rows: 4, cols: 1 };
  return { rows: 5, cols: 1 };
}

function resolveSplit(entry) {
  if (entry.split && typeof entry.split.rows === 'number') {
    const cols = Math.max(1, entry.split.cols ?? 1);
    return { rows: Math.max(1, entry.split.rows), cols };
  }
  return defaultSplitForBoxHeight(entry.box[3]);
}
const originalDir = join(root, 'Original');
const outputRoot = join(root, 'docs/public/images/recipes');

const sources = {
  'P1-5': { file: 'P1-5.jpg', startPage: 1, pageCount: 5, height: 4878 },
  'P5-10': { file: 'P5-10.jpg', startPage: 6, pageCount: 5, height: 4878 },
  'P11-15': { file: 'P11-15.jpg', startPage: 11, pageCount: 5, height: 4876 },
  'P15-20': { file: 'P15-20.jpg', startPage: 16, pageCount: 5, height: 4876 },
  'P21-25': { file: 'P21-25.jpg', startPage: 21, pageCount: 5, height: 4878 },
  'P26-30': { file: 'P26-30.jpg', startPage: 26, pageCount: 5, height: 4876 },
  'P31-35': { file: 'P31-35.jpg', startPage: 31, pageCount: 5, height: 4878 },
  'P36-40': { file: 'P36-40.jpg', startPage: 36, pageCount: 5, height: 4878 },
  'P41-42': { file: 'P41-42.jpg', startPage: 41, pageCount: 2, height: 1952 },
};

const crops = [
  {
    source: 'P1-5',
    page: 2,
    recipe: '草原嫩烤羊排',
    slug: 'cao-yuan-nen-kao-yang-pai',
    section: '出品与切配',
    filename: '01-output-and-prep.jpg',
    box: [55, 430, 585, 390],
    note: '成品图、餐具说明、白洋葱条切配图。',
  },
  {
    source: 'P1-5',
    page: 3,
    recipe: '草原嫩烤羊排',
    slug: 'cao-yuan-nen-kao-yang-pai',
    section: '烤制出餐',
    filename: '02-cook-and-plate.jpg',
    box: [55, 470, 585, 350],
    note: '刷玉米糊、改刀装盘、铁板出餐流程图。',
  },
  {
    source: 'P1-5',
    page: 4,
    recipe: '葱香烤鱼',
    slug: 'cong-xiang-kao-yu',
    section: '出品解冻与切配',
    filename: '01-output-thaw-prep.jpg',
    box: [55, 165, 585, 650],
    note: '成品图、解冻示意、白洋葱圈切配、红油面糊表。',
  },
  {
    source: 'P1-5',
    page: 5,
    recipe: '葱香烤鱼',
    slug: 'cong-xiang-kao-yu',
    section: '辣版出餐',
    filename: '02-spicy-process.jpg',
    box: [55, 100, 585, 760],
    note: '辣版烤箱预热、擦水刷料、撒料、面糊、烤制和装盘流程。',
  },
  {
    source: 'P5-10',
    page: 6,
    recipe: '葱香烤鱼',
    slug: 'cong-xiang-kao-yu',
    section: '免辣版出餐',
    filename: '03-mild-process.jpg',
    box: [55, 105, 585, 750],
    note: '免辣版孜然椒盐、投料、刷油、调味、装盘流程。',
  },
  {
    source: 'P5-10',
    page: 7,
    recipe: '一把羊肉串配现烤馕',
    slug: 'yang-rou-chuan-pei-xian-kao-nang',
    section: '出品解冻与整理',
    filename: '01-output-thaw-prep.jpg',
    box: [55, 165, 585, 600],
    note: '成品图、解冻标准、整理羊肉串和烤炉设置。',
  },
  {
    source: 'P5-10',
    page: 8,
    recipe: '一把羊肉串配现烤馕',
    slug: 'yang-rou-chuan-pei-xian-kao-nang',
    section: '现烤馕流程',
    filename: '02-nang-process.jpg',
    box: [55, 95, 585, 740],
    note: '烤炉预热、撒面粉、拉伸馕坯、烤馕、刷羊油和储存。',
  },
  {
    source: 'P5-10',
    page: 9,
    recipe: '一把羊肉串配现烤馕',
    slug: 'yang-rou-chuan-pei-xian-kao-nang',
    section: '羊肉串烤制',
    filename: '03-skewer-process.jpg',
    box: [55, 130, 585, 700],
    note: '羊肉串烤炉预热、烤制、撒料、馕改刀和出餐流程。',
  },
  {
    source: 'P5-10',
    page: 10,
    recipe: '嫩烤 DHA 大黄鱼',
    slug: 'nen-kao-dha-da-huang-yu',
    section: '出品与烤制',
    filename: '01-output-and-process.jpg',
    box: [55, 170, 585, 690],
    note: '成品图、解冻、投料、空气炸锅烤制和浇汁出餐流程。',
  },
  {
    source: 'P11-15',
    page: 11,
    recipe: '西贝面筋',
    slug: 'xi-bei-mian-jin',
    section: '出品与小料',
    filename: '01-output-and-prep.jpg',
    box: [55, 160, 585, 660],
    note: '一代店、三代店、外卖成品图和小料切配图。',
  },
  {
    source: 'P11-15',
    page: 13,
    recipe: '西贝面筋',
    slug: 'xi-bei-mian-jin',
    section: '酸皮加热与储存',
    filename: '02-heating-storage.jpg',
    box: [55, 115, 585, 760],
    note: '速冻酸皮加热、冷鲜酸皮储存、一代店出餐表。',
  },
  {
    source: 'P11-15',
    page: 14,
    recipe: '西贝面筋',
    slug: 'xi-bei-mian-jin',
    section: '堂食出餐标准',
    filename: '03-dine-in-plating.jpg',
    box: [55, 95, 585, 780],
    note: '螺纹碗、螺纹圆碗出餐标准和三代店出餐图。',
  },
  {
    source: 'P11-15',
    page: 15,
    recipe: '西贝面筋',
    slug: 'xi-bei-mian-jin',
    section: '外卖与收市储存',
    filename: '04-takeout-storage.jpg',
    box: [55, 120, 585, 640],
    note: '外卖出餐、速冻酸皮应急加热、收市储存说明。',
  },
  {
    source: 'P15-20',
    page: 16,
    recipe: '葱油蔬菜系列',
    slug: 'cong-you-shu-cai',
    section: '出品与清洗',
    filename: '01-output-cleaning.jpg',
    box: [40, 135, 610, 760],
    note: '多种葱油蔬菜成品图和蔬菜清洗流程。',
  },
  {
    source: 'P15-20',
    page: 17,
    recipe: '葱油蔬菜系列',
    slug: 'cong-you-shu-cai',
    section: '改刀',
    filename: '02-cutting.jpg',
    box: [45, 165, 600, 720],
    note: '蔬菜改刀标准表和罗马生菜、奶白菜等改刀图。',
  },
  {
    source: 'P15-20',
    page: 19,
    recipe: '葱油蔬菜系列',
    slug: 'cong-you-shu-cai',
    section: '烫制出餐',
    filename: '03-blanching-plating.jpg',
    box: [55, 250, 585, 560],
    note: '烫制、装盘、浇汁出餐流程图。',
  },
  {
    source: 'P15-20',
    page: 20,
    recipe: '牛肉土豆条',
    slug: 'niu-rou-tu-dou-tiao',
    section: '出品切配与牛肉压制',
    filename: '01-output-prep-pressure.jpg',
    box: [50, 130, 595, 810],
    note: '成品图、葱蒜土豆切配、牛肉条回热压制和分份。',
  },
  {
    source: 'P21-25',
    page: 21,
    recipe: '牛肉土豆条',
    slug: 'niu-rou-tu-dou-tiao',
    section: '回热与出餐',
    filename: '02-reheat-cook-plate.jpg',
    box: [50, 130, 595, 760],
    note: '牛肉条回热、压制、收汁和出餐流程。',
  },
  {
    source: 'P21-25',
    page: 22,
    recipe: '鸡汤白玉山药炖豆腐',
    slug: 'ji-tang-bai-yu-shan-yao-dun-dou-fu',
    section: '出品与切配',
    filename: '01-output-prep.jpg',
    box: [50, 150, 595, 730],
    note: '成品图、冷笋、豆腐、蒜苗、山药切配图。',
  },
  {
    source: 'P21-25',
    page: 23,
    recipe: '鸡汤白玉山药炖豆腐',
    slug: 'ji-tang-bai-yu-shan-yao-dun-dou-fu',
    section: '半成品处理',
    filename: '02-prep-components.jpg',
    box: [50, 120, 595, 720],
    note: '蒸河虾粒、蒸山药块和鸡汤兑制流程。',
  },
  {
    source: 'P21-25',
    page: 24,
    recipe: '鸡汤白玉山药炖豆腐',
    slug: 'ji-tang-bai-yu-shan-yao-dun-dou-fu',
    section: '出餐',
    filename: '03-cook-plate.jpg',
    box: [55, 120, 585, 720],
    note: '投料、焖制和砂锅出餐流程。',
  },
  {
    source: 'P21-25',
    page: 25,
    recipe: '胡麻油炒鸡蛋',
    slug: 'hu-ma-you-chao-ji-dan',
    section: '出品与切配',
    filename: '01-output-prep.jpg',
    box: [55, 150, 585, 720],
    note: '成品图、料水、大葱花、香葱花切配图。',
  },
  {
    source: 'P26-30',
    page: 26,
    recipe: '胡麻油炒鸡蛋',
    slug: 'hu-ma-you-chao-ji-dan',
    section: '炒制出餐',
    filename: '02-cook-plate.jpg',
    box: [55, 100, 585, 740],
    note: '鸡蛋打散、升油温、炒制和出餐流程。',
  },
  {
    source: 'P26-30',
    page: 27,
    recipe: '番茄酸汤夜面鱼鱼 / 挂面',
    slug: 'fan-qie-suan-tang-ye-mian-yu-yu-gua-mian',
    section: '出品与番茄去皮',
    filename: '01-output-tomato-peel.jpg',
    box: [55, 150, 585, 700],
    note: '夜面鱼鱼、挂面成品图和番茄油炸去皮流程。',
  },
  {
    source: 'P26-30',
    page: 28,
    recipe: '番茄酸汤夜面鱼鱼 / 挂面',
    slug: 'fan-qie-suan-tang-ye-mian-yu-yu-gua-mian',
    section: '番茄处理与酸汤熬制',
    filename: '02-tomato-soup-process.jpg',
    box: [55, 130, 585, 740],
    note: '果蔬去皮、番茄改刀分份和酸汤熬制流程。',
  },
  {
    source: 'P26-30',
    page: 29,
    recipe: '番茄酸汤夜面鱼鱼 / 挂面',
    slug: 'fan-qie-suan-tang-ye-mian-yu-yu-gua-mian',
    section: '鱼鱼出餐',
    filename: '03-yu-yu-plating.jpg',
    box: [55, 245, 585, 620],
    note: '夜面鱼鱼回温、熬制和装入餐具出餐流程。',
  },
  {
    source: 'P26-30',
    page: 30,
    recipe: '番茄酸汤夜面鱼鱼 / 挂面',
    slug: 'fan-qie-suan-tang-ye-mian-yu-yu-gua-mian',
    section: '挂面出餐',
    filename: '04-noodle-plating.jpg',
    box: [55, 120, 585, 760],
    note: '荷包蛋蒸制、挂面煮制、酸汤加热和浇汤出餐流程。',
  },
  {
    source: 'P31-35',
    page: 31,
    recipe: '黄米凉糕',
    slug: 'huang-mi-liang-gao',
    section: '出品与原料预处理',
    filename: '01-output-prep.jpg',
    box: [55, 140, 585, 730],
    note: '成品图、葡萄干回软、蔓越莓改刀、蜂蜜水和金瓜泥回热。',
  },
  {
    source: 'P31-35',
    page: 32,
    recipe: '黄米凉糕',
    slug: 'huang-mi-liang-gao',
    section: '蒸制与糯米装模',
    filename: '02-steam-form-rice.jpg',
    box: [55, 140, 585, 730],
    note: '泡米、蒸制、调色调味和糯米装模成型流程。',
  },
  {
    source: 'P31-35',
    page: 33,
    recipe: '黄米凉糕',
    slug: 'huang-mi-liang-gao',
    section: '黄米装模与分份',
    filename: '03-form-cut.jpg',
    box: [55, 140, 585, 730],
    note: '黄米翻拌、成型、储存、刻痕、分份和加盖备用。',
  },
  {
    source: 'P31-35',
    page: 34,
    recipe: '黄米凉糕',
    slug: 'huang-mi-liang-gao',
    section: '出餐与保存',
    filename: '04-plating-storage.jpg',
    box: [55, 120, 585, 730],
    note: '凉糕切割、整型出餐和赏味期表。',
  },
  {
    source: 'P31-35',
    page: 35,
    recipe: '小炒草原牛肉',
    slug: 'xiao-chao-cao-yuan-niu-rou',
    section: '出品切配与分份',
    filename: '01-output-prep-portion.jpg',
    box: [55, 150, 585, 730],
    note: '成品图、小黄姜、拍蒜、红尖椒、香芹切配和牛肉片分份。',
  },
  {
    source: 'P36-40',
    page: 36,
    recipe: '小炒草原牛肉',
    slug: 'xiao-chao-cao-yuan-niu-rou',
    section: '炒制出餐',
    filename: '02-cook-plate.jpg',
    box: [55, 90, 585, 780],
    note: '炒制小料、炒牛肉片和出餐流程。',
  },
  {
    source: 'P36-40',
    page: 37,
    recipe: '胡麻油调黄瓜',
    slug: 'hu-ma-you-tiao-huang-gua',
    section: '出品切配与花生',
    filename: '01-output-prep-peanuts.jpg',
    box: [55, 160, 585, 720],
    note: '成品图、黄瓜返鲜、切配和炸花生米流程。',
  },
  {
    source: 'P36-40',
    page: 38,
    recipe: '胡麻油调黄瓜',
    slug: 'hu-ma-you-tiao-huang-gua',
    section: '堂食与外卖出餐',
    filename: '02-dine-in-takeout.jpg',
    box: [55, 150, 585, 660],
    note: '堂食拌制出餐和外卖分装图。',
  },
  {
    source: 'P36-40',
    page: 39,
    recipe: '羊排羊腿羊棒煮制',
    slug: 'yang-pai-yang-tui-yang-bang-zhu-zhi',
    section: '解冻与蔬菜组合',
    filename: '01-thaw-vegetables.jpg',
    box: [55, 170, 585, 670],
    note: '羊排、羊前腿、羊前棒解冻和蔬菜组合说明。',
  },
  {
    source: 'P36-40',
    page: 40,
    recipe: '羊排羊腿羊棒煮制',
    slug: 'yang-pai-yang-tui-yang-bang-zhu-zhi',
    section: '改刀预烤与汆水',
    filename: '02-prep-roast-blanch.jpg',
    box: [55, 140, 585, 730],
    note: '羊腿改刀、羊排羊腿预烤和羊前棒改刀汆水流程。',
  },
  {
    source: 'P41-42',
    page: 41,
    recipe: '羊排羊腿羊棒煮制',
    slug: 'yang-pai-yang-tui-yang-bang-zhu-zhi',
    section: '兑汤煮制与分份',
    filename: '03-soup-cook-portion.jpg',
    box: [55, 90, 585, 730],
    note: '兑汤、熬制、羊排分份、隔夜储存和应急出餐流程。',
  },
];

function pageTop(source, page) {
  const pageHeight = source.height / source.pageCount;
  return Math.round((page - source.startPage) * pageHeight);
}

/** 每次全量生成前：清掉旧版「整拼图」jpg 与 tiles，避免混用 */
function resetOutputsForSlug(slug) {
  const slugDir = join(outputRoot, slug);
  if (!existsSync(slugDir)) return;
  const tilesDir = join(slugDir, 'tiles');
  if (existsSync(tilesDir)) {
    rmSync(tilesDir, { recursive: true, force: true });
  }
  for (const c of crops) {
    if (c.slug !== slug) continue;
    const legacy = join(slugDir, c.filename);
    if (existsSync(legacy)) {
      try {
        unlinkSync(legacy);
      } catch {
        /* ignore */
      }
    }
  }
}

/**
 * 将 `box` 均分为 rows×cols 格，每格单独导出为 `tiles/<stem>-NN.jpg`。
 * 返回该 crop 产生的多条 manifest（每格一条）。
 */
function cropTiles(entry) {
  const source = sources[entry.source];
  if (!source) throw new Error(`Unknown source: ${entry.source}`);

  const [x, y, width, height] = entry.box;
  const input = join(originalDir, source.file);
  const absY0 = pageTop(source, entry.page) + y;
  const split = resolveSplit(entry);
  const stem = stemFromFilename(entry.filename);
  const tilesDir = join(outputRoot, entry.slug, 'tiles');
  mkdirSync(tilesDir, { recursive: true });

  const cat = categoryForSlug(entry.slug);
  const assetKind = inferAssetKind(entry);
  const tileW = Math.floor(width / split.cols);
  const tileH = Math.floor(height / split.rows);
  const tileCountTotal = split.rows * split.cols;

  const tiles = [];
  let tileIndex = 0;
  for (let r = 0; r < split.rows; r += 1) {
    for (let c = 0; c < split.cols; c += 1) {
      tileIndex += 1;
      const tx = x + c * tileW;
      const ty = absY0 + r * tileH;
      const outName = `${stem}-${String(tileIndex).padStart(2, '0')}.jpg`;
      const output = join(tilesDir, outName);
      const relPath = `/images/recipes/${entry.slug}/tiles/${outName}`;

      let cropped = false;
      if (!existsSync(input)) {
        console.warn(`[skip] missing source file: ${input}`);
      } else if (skipBinaryCrop) {
        if (dryRun) {
          console.log(`[dry-run] tile ${relPath} (${split.rows}×${split.cols} #${tileIndex})`);
        }
      } else {
        execFileSync(
          '/usr/bin/sips',
          ['-c', String(tileH), String(tileW), '--cropOffset', String(ty), String(tx), input, '--out', output],
          { stdio: 'ignore' },
        );
        cropped = true;
      }

      tiles.push({
        recipe: entry.recipe,
        slug: entry.slug,
        section: entry.section,
        note: entry.note,
        categoryId: cat.id,
        categoryLabel: cat.label,
        assetKind,
        group: stem,
        groupFilename: entry.filename,
        split: { rows: split.rows, cols: split.cols },
        tileRow: r + 1,
        tileCol: c + 1,
        tileIndex,
        tileCount: tileCountTotal,
        source_ref: `Original/${source.file}`,
        source_page: entry.page,
        regionBox: { x, y, width, height },
        tileBoxOnSource: { x: tx, y: ty, width: tileW, height: tileH },
        path: relPath,
        cropped,
      });
    }
  }
  return tiles;
}

function buildCoverage() {
  const used = new Set(crops.map((c) => `${c.source}:${c.page}`));
  const missing = [];
  for (const [sourceKey, meta] of Object.entries(sources)) {
    const end = meta.startPage + meta.pageCount - 1;
    for (let page = meta.startPage; page <= end; page += 1) {
      const key = `${sourceKey}:${page}`;
      if (INTENTIONAL_PAGE_SKIP.has(key)) continue;
      if (!used.has(key)) missing.push({ sourceKey, page, sourceFile: meta.file });
    }
  }
  return missing;
}

mkdirSync(outputRoot, { recursive: true });
/** 仅在实际写 JPG 前清空，避免 `SKIP_CROP=1` 误删已生成的小图 */
if (!skipBinaryCrop) {
  for (const slug of [...new Set(crops.map((c) => c.slug))]) {
    resetOutputsForSlug(slug);
  }
}

const manifest = crops.flatMap(cropTiles);
writeFileSync(join(outputRoot, 'assets.json'), `${JSON.stringify(manifest, null, 2)}\n`);

const byCategory = new Map();
for (const item of manifest) {
  const label = item.categoryLabel;
  if (!byCategory.has(label)) byCategory.set(label, []);
  byCategory.get(label).push(item);
}
for (const arr of byCategory.values()) {
  arr.sort((a, b) => {
    if (a.slug !== b.slug) return a.slug.localeCompare(b.slug);
    if (a.group !== b.group) return a.group.localeCompare(b.group);
    return a.tileIndex - b.tileIndex;
  });
}

const kindLabel = { product: '成品/品相为主', process: '流程/操作为主', mixed: '混合（品相+流程）' };

function markdownForTileGroup(tileItems) {
  const head = tileItems[0];
  const { split } = head;
  return [
    `### ${head.recipe} · ${head.section}`,
    '',
    `- **组图拆分**：\`${split.rows}×${split.cols}\` 均分（区块 \`${head.group}\`，原文件名 \`${head.groupFilename}\`）`,
    `- **assetKind**：\`${head.assetKind}\`（${kindLabel[head.assetKind] ?? head.assetKind}）`,
    `- **来源**：\`${head.source_ref}\` 第 ${head.source_page} 页`,
    `- **备注**：${head.note}`,
    '',
    '| # | 小图 |',
    '|:-:|:-----|',
    ...tileItems.map(
      (t) =>
        `| ${t.tileIndex} | ![${head.recipe} ${head.section} #${t.tileIndex}](${t.path}) |`,
    ),
    '',
  ].join('\n');
}

const markdown = [
  '# 菜谱图片素材索引（小图 / tiles）',
  '',
  '本索引由 `scripts/extract-recipe-assets.mjs` 生成。每个 `crops` 区块在 `box` 内按 **行×列均分** 切成多张独立 JPG，路径形如 `…/tiles/<stem>-01.jpg`。',
  '',
  '若某一格仍横跨两张流程照片，请在 `scripts/extract-recipe-assets.mjs` 为该条增加更细的 `box`，或写 `split: { rows: N, cols: M }` 覆盖默认分格。',
  '',
  '---',
  '',
  ...[...byCategory.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'zh-Hans-CN'))
    .flatMap(([label, items]) => {
      const groups = new Map();
      for (const it of items) {
        const k = `${it.slug}|||${it.section}|||${it.group}`;
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(it);
      }
      const blocks = [...groups.values()].map((g) => g.sort((a, b) => a.tileIndex - b.tileIndex));
      blocks.sort((a, b) => {
        if (a[0].slug !== b[0].slug) return a[0].slug.localeCompare(b[0].slug);
        return a[0].group.localeCompare(b[0].group);
      });
      return [`## ${label}`, '', ...blocks.flatMap((g) => [markdownForTileGroup(g), ''])];
    }),
].join('\n');

writeFileSync(join(root, 'docs/reference/image-assets.md'), markdown);

const missing = buildCoverage();
const coverageMd = [
  '# 扫图裁切覆盖报告',
  '',
  '本文件由 `scripts/extract-recipe-assets.mjs` 自动生成，用于核对「分页 JPG 中哪些页尚未配置裁切框」。',
  '',
  '**说明**：`P1-5` 第 1 页为致顾客信；`P41-42` 第 42 页为企业说明，均不计入缺裁。',
  '',
  missing.length === 0
    ? '当前配置下，除有意跳过的页面外，**无未覆盖页**（以 `crops` 数组为准）。'
    : `以下 **${missing.length}** 个分页尚未在 \`crops\` 中配置裁切（若该页仅为表格/文字无流程图，可标记为 intentional skip 或补框）：`,
  '',
  ...(missing.length
    ? ['| 扫图文件 | 页码 |', '| --- | ---: |', ...missing.map((m) => `| \`${m.sourceFile}\` | ${m.page} |`), '']
    : []),
  '',
  '---',
  '',
  '## 与 `RECIPE.md` 对齐提示',
  '',
  '- 母稿中的部分菜名与裁切目录中的「展示用菜名」可能不一致（例如凉皮 vs 面筋、黄米凉糕 vs 燕麦凉糕），以你最终核对扫图标题为准，并同步修改 `crops` 里的 `recipe` / `slug`。',
  '- `RECIPE.md` 中已写、但尚未建立 `slug` 目录的菜品（例如 **北京葱油海鲂鱼**）：若扫图在 `P5-10` 等文件中，请新增 `crops` 条目与对应 `CATEGORY_BY_SLUG`。',
  '',
];

writeFileSync(join(root, 'docs/reference/image-coverage.md'), coverageMd.join('\n'));

console.log(
  `${dryRun ? '[dry-run] ' : ''}Wrote manifest (${manifest.length} tiles), reference markdown, coverage (${missing.length} gaps).`,
);
if (skipBinaryCrop && !dryRun) {
  console.warn(
    '[extract] 未执行 sips 裁图（SKIP_CROP=1、非 macOS 或无 /usr/bin/sips）。仅更新了 assets.json 与 Markdown；本地出图请在本机执行：unset SKIP_CROP && node scripts/extract-recipe-assets.mjs',
  );
}
