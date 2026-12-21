# 舆图纪年 · 中国与世界历史朝代地图

一款以**中国历代王朝演变为核心主轴**、兼具同期世界帝国横向对照的交互式历史地图 Web 应用（基于 Vite + React + TypeScript + Tailwind CSS + MapLibre GL JS）。

## 核心特性

- **18 个中国经典历史节点**：覆盖西周、春秋、战国、西汉初、西汉盛世、东汉三国、西晋、南北朝、隋、大唐、唐末五代、北宋与辽、南宋与金、元、明、明清鼎革、盛清、晚清。
- **无现代国界的复古羊皮纸底图**：基于 Natural Earth 自然海陆、河流与湖泊自绘，支持 **2D 平面 / 3D 地球**一键切换。
- **多图层时空联动**：
  - 全球政权疆域（含中文映射与固定配色体系）
  - 历代一级政区标注（汉十三州 / 唐十道 / 宋路 / 元行省 / 明两京十三省 / 清十八省与边疆辖区）
  - 随朝代演变的古名城重镇（悬停显示古今地名对照）
  - 65+ 条重大战役、政治制度、文化科技、古都与关隘事件
  - 9 条经典历史路线（万里长城、陆上/海上丝绸之路、大运河、唐蕃古道、茶马古道、郑和下西洋、玄奘西行、遣唐使航线）
- **交互与分享**：底部自动演进时间轴、全局搜索定位、URL 分享直达（`?year=800&event=...`）、史料出处展示与纠错反馈、移动端底部抽屉适配。

## 本地开发

```bash
npm install
npm run dev
```

## 数据处理与 CHGIS 权威数据接入

```bash
# 压缩优化 public/data 下的 GeoJSON 体积
npm run optimize:data

# 使用 CHGIS v6 权威中国政区 GeoJSON 替换指定年份的中国疆域
npm run import:chgis -- data-raw/chgis/v6_1820_prov.geojson public/data/borders/world_1783.geojson "Qing Empire"

# 转换 CHGIS v6 县级古地名点位
node scripts/import-chgis-points.mjs data-raw/chgis/v6_time_series_pts.geojson public/data/chgis_places.geojson
```

## 数据参考与声明

- 自然底图：[Natural Earth](https://www.naturalearthdata.com/)
- 历史疆域切片：[historical-basemaps](https://github.com/aourednik/historical-basemaps)（支持通过脚本替换为 [CHGIS v6](https://dataverse.harvard.edu/dataverse/chgis_v6)）
- 历史政权疆域仅作历史研究与科普展示示意，不代表现代国界。
