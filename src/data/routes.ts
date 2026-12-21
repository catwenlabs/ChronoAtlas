import { HistoricalRoute } from '../types/history';

export const HISTORICAL_ROUTES: HistoricalRoute[] = [
  {
    id: 'route_great_wall',
    nameZh: '万里长城（秦汉 / 明边防线）',
    category: 'military',
    startYear: -215,
    endYear: 1644,
    color: '#7c2d12',
    dashed: false,
    coordinates: [
      [
        [98.22, 39.8],   // 嘉峪关
        [100.45, 38.93], // 张掖
        [102.63, 37.93], // 武威
        [105.19, 37.51], // 中卫
        [107.6, 37.6],   // 定边
        [109.73, 38.29], // 榆林
        [111.5, 39.4],   // 偏关
        [113.3, 40.1],   // 大同
        [114.88, 40.82], // 张家口
        [116.02, 40.35], // 八达岭/居庸关
        [117.27, 40.69], // 古北口
        [119.77, 40.0],  // 山海关
      ],
    ],
    waypoints: [
      { name: '嘉峪关', coords: [98.22, 39.8] },
      { name: '榆林', coords: [109.73, 38.29] },
      { name: '居庸关', coords: [116.02, 40.35] },
      { name: '山海关', coords: [119.77, 40.0] },
    ],
    summary: '自秦始皇连接燕赵秦长城、汉武帝西延至河西玉门关，至明代重修西起嘉峪关东至山海关的巨龙防线，也是农耕与游牧文明的地理分界带。',
    polityIds: ['qin_state', 'han_dynasty', 'ming_dynasty'],
    sources: [{ title: '《中国历史地图集》秦、汉、明图组' }],
  },
  {
    id: 'route_silk_road_land',
    nameZh: '陆上丝绸之路',
    category: 'trade',
    startYear: -138,
    endYear: 1453,
    color: '#b45309',
    dashed: false,
    coordinates: [
      [
        [108.94, 34.26], // 长安
        [103.83, 36.06], // 兰州
        [98.49, 39.73],  // 酒泉
        [94.66, 40.14],  // 敦煌
        [89.18, 42.95],  // 吐鲁番
        [75.99, 39.47],  // 喀什
        [66.96, 39.65],  // 撒马尔罕
        [51.39, 35.69],  // 德黑兰/雷伊
        [44.36, 33.31],  // 巴格达/泰西封
        [36.29, 33.51],  // 大马士革
        [28.97, 41.01],  // 君士坦丁堡
        [12.49, 41.9],   // 罗马
      ],
      [
        [94.66, 40.14],  // 敦煌南道
        [85.53, 38.14],  // 且末
        [79.92, 37.11],  // 于阗（和田）
        [75.99, 39.47],  // 喀什
      ],
    ],
    waypoints: [
      { name: '长安', coords: [108.94, 34.26] },
      { name: '敦煌', coords: [94.66, 40.14] },
      { name: '喀什', coords: [75.99, 39.47] },
      { name: '撒马尔罕', coords: [66.96, 39.65] },
      { name: '巴格达', coords: [44.36, 33.31] },
    ],
    summary: '自西汉张骞通西域开辟，历唐宋元绵延千余年，连接长安、河西走廊、西域、中亚、波斯与地中海世界的东西方文明大动脉。',
    polityIds: ['han_dynasty', 'tang_dynasty', 'yuan_dynasty', 'roman_empire', 'parthian_empire'],
  },
  {
    id: 'route_grand_canal',
    nameZh: '京杭 / 隋唐大运河',
    category: 'trade',
    startYear: 605,
    endYear: 1900,
    color: '#0e7490',
    dashed: false,
    coordinates: [
      [
        [116.4, 39.9],   // 涿郡/北京
        [117.2, 39.13],  // 天津
        [116.34, 37.45], // 德州
        [116.58, 35.41], // 济宁
        [117.18, 34.26], // 徐州
        [119.42, 32.39], // 扬州
        [120.62, 31.3],  // 苏州
        [120.15, 30.27], // 杭州
      ],
    ],
    waypoints: [
      { name: '北京/涿郡', coords: [116.4, 39.9] },
      { name: '扬州', coords: [119.42, 32.39] },
      { name: '杭州', coords: [120.15, 30.27] },
    ],
    summary: '隋朝贯通、元明清整修的南北水运大动脉，支撑了唐宋以来“南粮北运”与江南市镇的持续繁荣。',
    polityIds: ['sui_dynasty', 'tang_dynasty', 'song_dynasty', 'yuan_dynasty', 'ming_dynasty', 'qing_dynasty'],
  },
  {
    id: 'route_tang_tibet',
    nameZh: '唐蕃古道',
    category: 'trade',
    startYear: 641,
    endYear: 907,
    color: '#a16207',
    dashed: true,
    coordinates: [
      [
        [108.94, 34.26], // 长安
        [105.72, 34.58], // 天水
        [101.77, 36.62], // 鄯州（西宁）
        [100.2, 36.9],   // 青海湖日月山
        [97.0, 33.0],    // 玉树
        [92.06, 31.48],  // 那曲
        [91.13, 29.65],  // 逻些（拉萨）
      ],
    ],
    waypoints: [
      { name: '长安', coords: [108.94, 34.26] },
      { name: '西宁', coords: [101.77, 36.62] },
      { name: '逻些（拉萨）', coords: [91.13, 29.65] },
    ],
    summary: '文成公主与金城公主入藏和亲所行的高原通道，连通中原与青藏高原，后延伸至尼泊尔与天竺。',
    polityIds: ['tang_dynasty', 'tibetan_empire'],
  },
  {
    id: 'route_tea_horse',
    nameZh: '茶马古道（川藏 / 滇藏）',
    category: 'trade',
    startYear: 960,
    endYear: 1912,
    color: '#65a30d',
    dashed: true,
    coordinates: [
      [
        [103.0, 29.98],  // 雅安
        [101.96, 30.05], // 康定
        [99.1, 30.0],    // 巴塘
        [97.17, 31.14],  // 昌都
        [91.13, 29.65],  // 拉萨
      ],
      [
        [100.97, 22.78], // 普洱
        [100.23, 25.6],  // 大理
        [100.23, 26.87], // 丽江
        [99.7, 27.83],   // 香格里拉
        [97.17, 31.14],  // 昌都
      ],
    ],
    waypoints: [
      { name: '雅安', coords: [103.0, 29.98] },
      { name: '大理', coords: [100.23, 25.6] },
      { name: '拉萨', coords: [91.13, 29.65] },
    ],
    summary: '兴于唐宋、盛于明清的西南高原商贸网络，以川滇茶叶换取藏区良马与药材，维系汉藏滇多民族经济纽带。',
    polityIds: ['song_dynasty', 'ming_dynasty', 'qing_dynasty', 'tibetan_empire', 'nanzhao'],
  },
  {
    id: 'route_kentoshi',
    nameZh: '遣唐使东海航线',
    category: 'exploration',
    startYear: 630,
    endYear: 894,
    color: '#4f46e5',
    dashed: true,
    coordinates: [
      [
        [135.5, 34.68],  // 难波/奈良
        [130.4, 33.6],   // 博多（福冈）
        [128.8, 32.7],   // 五岛列岛
        [121.55, 29.87], // 明州（宁波）
        [119.42, 32.39], // 扬州
      ],
    ],
    waypoints: [
      { name: '扬州', coords: [119.42, 32.39] },
      { name: '明州（宁波）', coords: [121.55, 29.87] },
      { name: '博多', coords: [130.4, 33.6] },
    ],
    summary: '唐代日本先后派遣十余批遣唐使渡海入唐，系统引入唐代律令、汉字、佛教与都城制度。',
    polityIds: ['tang_dynasty', 'japan_empire'],
  },
  {
    id: 'route_maritime_silk_road',
    nameZh: '海上丝绸之路（宋元）',
    category: 'trade',
    startYear: 960,
    endYear: 1368,
    color: '#1d4ed8',
    dashed: true,
    coordinates: [
      [
        [118.67, 24.87], // 泉州
        [113.26, 23.13], // 广州
        [109.19, 12.24], // 占城
        [103.85, 1.29],  // 马六甲/淡马锡
        [95.32, 5.55],   // 苏门答腊
        [79.86, 6.93],   // 锡兰
        [75.78, 11.25],  // 古里（卡利卡特）
        [56.28, 27.18],  // 霍尔木兹
      ],
    ],
    waypoints: [
      { name: '泉州', coords: [118.67, 24.87] },
      { name: '广州', coords: [113.26, 23.13] },
      { name: '马六甲', coords: [103.85, 1.29] },
      { name: '霍尔木兹', coords: [56.28, 27.18] },
    ],
    summary: '宋元时期指南针应用于航海后迅速兴盛，瓷器、丝绸与香料经泉州、广州直通东南亚、印度洋与波斯湾。',
    polityIds: ['song_dynasty', 'southern_song', 'yuan_dynasty'],
  },
  {
    id: 'route_zheng_he',
    nameZh: '郑和下西洋航线',
    category: 'exploration',
    startYear: 1405,
    endYear: 1450,
    color: '#991b1b',
    dashed: true,
    coordinates: [
      [
        [118.78, 32.07], // 南京
        [121.47, 31.23], // 太仓刘家港
        [119.3, 26.07],  // 福州长乐
        [109.19, 12.24], // 占城
        [102.25, 2.19],  // 满剌加（马六甲）
        [80.2, 6.03],    // 锡兰
        [75.78, 11.25],  // 古里
        [56.28, 27.18],  // 忽鲁谟斯（霍尔木兹）
      ],
      [
        [75.78, 11.25],  // 古里分航
        [45.03, 12.79],  // 阿丹（亚丁）
        [45.34, 2.04],   // 木骨都束（摩加迪沙）
        [40.12, -3.22],  // 麻林（马林迪）
      ],
    ],
    waypoints: [
      { name: '南京', coords: [118.78, 32.07] },
      { name: '满剌加', coords: [102.25, 2.19] },
      { name: '古里', coords: [75.78, 11.25] },
      { name: '忽鲁谟斯', coords: [56.28, 27.18] },
      { name: '木骨都束', coords: [45.34, 2.04] },
    ],
    summary: '1405—1433 年间明朝郑和率领宝船舰队七下西洋，访问亚非三十余国，最远抵达红海与东非海岸。',
    polityIds: ['ming_dynasty'],
  },
  {
    id: 'route_xuanzang',
    nameZh: '玄奘西行路线',
    category: 'exploration',
    startYear: 627,
    endYear: 750,
    color: '#7c3aed',
    dashed: true,
    coordinates: [
      [
        [108.94, 34.26], // 长安
        [100.45, 38.93], // 凉州/张掖
        [94.66, 40.14],  // 瓜州
        [89.18, 42.95],  // 高昌
        [74.59, 42.87],  // 碎叶城
        [66.96, 39.65],  // 撒马尔罕
        [69.17, 34.53],  // 迦毕试/喀布尔
        [77.21, 28.61],  // 曲女城/德里附近
        [85.44, 25.13],  // 那烂陀寺
      ],
    ],
    waypoints: [
      { name: '长安', coords: [108.94, 34.26] },
      { name: '高昌', coords: [89.18, 42.95] },
      { name: '那烂陀寺', coords: [85.44, 25.13] },
    ],
    summary: '唐代高僧玄奘西行天竺求法路线，贯通河西走廊、中亚葱岭与恒河流域，留下珍贵地理文献《大唐西域记》。',
    polityIds: ['tang_dynasty'],
  },
];
