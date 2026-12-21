export interface SubdivisionLine {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  coordinates: [number, number][];
}

/**
 * 中国历代内部一级行政区划示意界线（放大至中国区域时渐显）
 * 展示不同朝代内部州/道/行省的空间格局（虚线墨线）
 */
export const DYNASTY_SUBDIVISIONS: SubdivisionLine[] = [
  // 秦汉：北方边塞/内郡与南方州界主干
  {
    id: 'sub_han_qinling',
    name: '汉 · 司隶/益州/荆州分界（秦岭—大巴山线）',
    startYear: -202,
    endYear: 316,
    coordinates: [
      [104.5, 33.2],
      [107.5, 33.8],
      [110.2, 33.5],
      [112.5, 32.8],
      [115.2, 32.2],
      [118.0, 32.0],
      [120.5, 32.1],
    ],
  },
  {
    id: 'sub_han_north',
    name: '汉 · 幽州/冀州/并州分界',
    startYear: -202,
    endYear: 316,
    coordinates: [
      [111.0, 35.0],
      [113.5, 36.8],
      [114.6, 39.2],
      [117.5, 39.5],
      [119.5, 39.8],
    ],
  },
  {
    id: 'sub_han_south',
    name: '汉 · 荆州/扬州与交州分界（南岭）',
    startYear: -111,
    endYear: 316,
    coordinates: [
      [106.5, 25.2],
      [109.5, 25.4],
      [112.5, 25.3],
      [115.5, 24.8],
      [118.2, 25.2],
    ],
  },
  {
    id: 'sub_han_west',
    name: '汉 · 凉州与益州分界',
    startYear: -121,
    endYear: 316,
    coordinates: [
      [102.0, 34.5],
      [104.5, 33.2],
      [105.8, 35.5],
      [106.2, 38.5],
    ],
  },
  {
    id: 'sub_han_jing_yang',
    name: '汉 · 荆州/扬州分界（幕阜—罗霄山）',
    startYear: -202,
    endYear: 316,
    coordinates: [
      [115.2, 32.2],
      [114.8, 29.8],
      [114.1, 27.2],
      [114.2, 25.0],
    ],
  },

  // 盛唐：贞观十道主要分界（山川形便）
  {
    id: 'sub_tang_yellow_south',
    name: '唐 · 关内/河东/河北与河南/山南分界',
    startYear: 627,
    endYear: 907,
    coordinates: [
      [104.5, 34.5],
      [108.5, 33.9],
      [111.2, 34.6],
      [114.2, 35.1],
      [116.8, 36.2],
      [119.5, 37.2],
    ],
  },
  {
    id: 'sub_tang_huai',
    name: '唐 · 河南道与淮南道分界（淮河）',
    startYear: 627,
    endYear: 907,
    coordinates: [
      [113.8, 32.4],
      [116.5, 32.7],
      [119.2, 33.5],
      [120.4, 33.8],
    ],
  },
  {
    id: 'sub_tang_yangtze',
    name: '唐 · 淮南/山南与江南道分界（长江）',
    startYear: 627,
    endYear: 907,
    coordinates: [
      [109.5, 31.0],
      [112.2, 30.3],
      [114.8, 30.2],
      [117.5, 30.9],
      [119.5, 32.2],
      [121.4, 31.4],
    ],
  },
  {
    id: 'sub_tang_jiannan',
    name: '唐 · 剑南道与山南/江南分界',
    startYear: 627,
    endYear: 907,
    coordinates: [
      [104.5, 34.5],
      [106.2, 32.5],
      [107.5, 29.8],
      [106.2, 26.8],
    ],
  },
  {
    id: 'sub_tang_lingnan',
    name: '唐 · 江南道与岭南道分界（南岭）',
    startYear: 627,
    endYear: 907,
    coordinates: [
      [106.2, 25.0],
      [109.8, 25.5],
      [113.5, 25.2],
      [116.8, 24.5],
    ],
  },
  {
    id: 'sub_tang_taihang',
    name: '唐 · 河东道与河北道分界（太行山）',
    startYear: 627,
    endYear: 907,
    coordinates: [
      [113.2, 35.2],
      [113.8, 37.5],
      [114.8, 39.8],
    ],
  },

  // 元明清：行省主干界线（现代省级轮廓雏形）
  {
    id: 'sub_mq_north_central',
    name: '明清 · 华北与华中省界',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [106.0, 34.0],
      [110.2, 33.4],
      [113.5, 32.4],
      [116.2, 32.0],
      [118.8, 33.5],
      [120.5, 34.2],
    ],
  },
  {
    id: 'sub_mq_shanxi_hebei',
    name: '明清 · 直隶/山西/陕西省界',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [113.8, 35.1],
      [114.2, 37.8],
      [114.8, 40.4],
    ],
  },
  {
    id: 'sub_mq_shaanxi_shanxi',
    name: '明清 · 陕西/山西界（黄河）',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [110.3, 34.6],
      [110.6, 37.5],
      [111.2, 39.8],
    ],
  },
  {
    id: 'sub_mq_sichuan_east',
    name: '明清 · 四川与湖广/陕西界',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [104.2, 33.2],
      [107.8, 32.2],
      [109.8, 30.8],
      [108.8, 28.4],
      [105.5, 27.5],
    ],
  },
  {
    id: 'sub_mq_huguang_jiangxi',
    name: '明清 · 湖广与江西/江南界',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [115.6, 31.8],
      [115.2, 29.6],
      [114.1, 27.2],
      [113.8, 25.0],
    ],
  },
  {
    id: 'sub_mq_jiangxi_zhejiang',
    name: '明清 · 江西与浙江/福建界（武夷山）',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [118.4, 30.2],
      [118.2, 28.2],
      [116.8, 26.2],
      [116.0, 24.4],
    ],
  },
  {
    id: 'sub_mq_guangdong_north',
    name: '明清 · 广东/广西与湖广/江西界',
    startYear: 1271,
    endYear: 1912,
    coordinates: [
      [105.2, 24.6],
      [109.5, 25.6],
      [113.2, 25.2],
      [116.2, 24.5],
    ],
  },
  {
    id: 'sub_mq_yunnan_guizhou',
    name: '明清 · 云南与贵州/四川界',
    startYear: 1381,
    endYear: 1912,
    coordinates: [
      [101.2, 27.8],
      [104.2, 27.2],
      [104.6, 24.5],
    ],
  },
  {
    id: 'sub_qing_dongbei',
    name: '清 · 关内外（山海关—柳条边）',
    startYear: 1644,
    endYear: 1912,
    coordinates: [
      [119.77, 40.0],
      [121.8, 42.2],
      [124.5, 43.2],
      [126.5, 44.2],
    ],
  },
];
