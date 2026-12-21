<div align="center">

# 🗺️ ChronoAtlas · 舆图纪年

### Interactive historical atlas of Chinese dynasties and world civilizations.

面向全球视野的历代王朝与文明演变交互式历史地图，无现代国界的复古羊皮纸底图，支持 2D 平面与 3D 地球一键切换。

[![CI/CD](https://github.com/catwenlabs/ChronoAtlas/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/catwenlabs/ChronoAtlas/actions/workflows/ci-cd.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![MapLibre GL](https://img.shields.io/badge/MapLibre_GL-5-396CB2?logo=maplibre&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

🌐 **在线体验**：[chronoatlas.nasa.org.cn](https://chronoatlas.nasa.org.cn) · [GitHub Pages](https://catwenlabs.github.io/ChronoAtlas/)

</div>

---

ChronoAtlas（舆图纪年）是一款以历代王朝与文明演变为核心主轴的交互式世界历史地图 Web 应用。它基于 Natural Earth 自然地理底图自绘复古羊皮纸风格，剥离现代国界干扰，将全球政权疆域、中国历代一级政区、古名城重镇、重大历史事件与经典路线联动在同一条可演进的时间轴上。

## Why ChronoAtlas?

- 📜 **复古羊皮纸底图** — 基于 Natural Earth 自然海陆、河流与湖泊自绘，摒弃现代国界干扰，还原历史地理感。
- 🌍 **2D / 3D 无缝切换** — 基于 MapLibre GL JS，一键在平面舆图与 3D 地球投影之间切换。
- 🏛️ **多图层时空联动** — 疆域、一级政区、古名城、重大事件与历史路线随年份同步演进。
- 🧭 **全球同屏视野** — 覆盖 18 个中国经典历史节点，同时呈现同一时期世界各地政权版图。
- 🔗 **即点即分享** — 支持全局检索定位与 URL 参数直达（`?year=800&event=...`），桌面与移动端自适应。

## Features

- **18 个中国经典历史节点**：覆盖西周、春秋、战国、西汉初、西汉盛世、东汉三国、西晋、南北朝、隋、大唐、唐末五代、北宋与辽、南宋与金、元、明、明清鼎革、盛清、晚清。
- **全球政权疆域**：内置中文政权名称映射与固定配色体系，跨朝代浏览保持视觉连贯。
- **历代一级政区标注**：涵盖汉十三州、唐十道、宋路、元行省、明两京十三省、清十八省与边疆辖区。
- **古名城重镇**：随朝代动态演变，悬停即显示古今地名对照。
- **65+ 条重大历史事件**：涵盖战役、政治制度、文化科技、古都与关隘，附带史料出处展示与纠错反馈。
- **9 条经典历史路线**：万里长城、陆上/海上丝绸之路、大运河、唐蕃古道、茶马古道、郑和下西洋、玄奘西行、遣唐使航线。
- **交互与适配**：底部自动演进时间轴、全局搜索定位、URL 分享直达、移动端底部抽屉交互。

## Quick Start

```sh
git clone https://github.com/catwenlabs/ChronoAtlas.git
cd ChronoAtlas
npm install
npm run dev
```

打开终端输出的地址（默认 `http://localhost:5173`）即可开始浏览；生产构建使用 `npm run build` 与 `npm run preview`。

## How It Works

```mermaid
flowchart LR
    Raw["Natural Earth · historical-basemaps · CHGIS v6"] --> Scripts["GeoJSON 优化与导入脚本"]
    Scripts --> Data["public/data 静态时空切片"]
    Data --> Map["MapLibre GL JS 多图层渲染<br/>(2D 平面 / 3D 地球)"]
    Map --> UI["时间轴 · 全局搜索 · 详情抽屉 · URL 分享"]
```

## Data Pipeline & CHGIS

项目内置数据处理脚本，用于压缩 GeoJSON 体积或接入哈佛大学 [CHGIS v6](https://dataverse.harvard.edu/dataverse/chgis_v6) 权威历史地理数据：

```sh
# 压缩优化 public/data 下的 GeoJSON 体积
npm run optimize:data

# 使用 CHGIS v6 权威中国政区 GeoJSON 替换指定年份的中国疆域
npm run import:chgis -- data-raw/chgis/v6_1820_prov.geojson public/data/borders/world_1783.geojson "Qing Empire"

# 转换 CHGIS v6 县级古地名点位
node scripts/import-chgis-points.mjs data-raw/chgis/v6_time_series_pts.geojson public/data/chgis_places.geojson
```

## Project Structure

```text
ChronoAtlas/
├── public/        # 静态地理底图与历代 GeoJSON 切片
├── scripts/       # GeoJSON 体积优化与 CHGIS v6 数据导入脚本
└── src/
    ├── components/# 地图画布、时间轴、搜索栏、事件抽屉等组件
    ├── data/      # 朝代节点、历史事件、路线、古今地名元数据
    └── types/     # 时空图层与事件类型定义
```

## Data Sources & Disclaimer

- 自然底图：[Natural Earth](https://www.naturalearthdata.com/)
- 历史疆域切片：[historical-basemaps](https://github.com/aourednik/historical-basemaps)（支持通过脚本替换为 [CHGIS v6](https://dataverse.harvard.edu/dataverse/chgis_v6)）

> [!NOTE]
> 历史政权疆域仅作历史研究与科普展示示意，不代表现代国界。

---

<div align="center">

Built with React, TypeScript, Vite, Tailwind CSS and MapLibre GL JS.

</div>
