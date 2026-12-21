export interface HistoricalAdminRegion {
  id: string;
  nameZh: string;
  startYear: number;
  endYear: number;
  coords: [number, number];
  minZoom: number;
}

export interface HistoricalCity {
  id: string;
  nameZh: string;
  modernName: string;
  startYear: number;
  endYear: number;
  coords: [number, number];
  tier: 1 | 2; // 1 = 重要都会/重镇 (minZoom 3.0), 2 = 郡治/名城 (minZoom 4.0)
}

/**
 * 中国历代一级政区（州 / 道 / 路 / 行省 / 边疆辖区）标注
 * 随时间轴切换自动更新，呈现《中国历史地图集》式的层级地理感
 */
export const HISTORICAL_ADMIN_REGIONS: HistoricalAdminRegion[] = [
  // 春秋战国列国区域
  { id: 'reg_qin', nameZh: '秦', startYear: -770, endYear: -222, coords: [107.6, 34.8], minZoom: 3.0 },
  { id: 'reg_chu', nameZh: '楚', startYear: -770, endYear: -223, coords: [113.0, 30.8], minZoom: 3.0 },
  { id: 'reg_qi', nameZh: '齐', startYear: -770, endYear: -221, coords: [118.5, 36.7], minZoom: 3.0 },
  { id: 'reg_yan', nameZh: '燕', startYear: -770, endYear: -222, coords: [117.2, 40.2], minZoom: 3.0 },
  { id: 'reg_zhao', nameZh: '赵', startYear: -403, endYear: -222, coords: [114.2, 37.8], minZoom: 3.2 },
  { id: 'reg_wei_zg', nameZh: '魏', startYear: -403, endYear: -225, coords: [113.8, 35.0], minZoom: 3.2 },
  { id: 'reg_han_zg', nameZh: '韩', startYear: -403, endYear: -230, coords: [112.8, 34.1], minZoom: 3.4 },
  { id: 'reg_yue', nameZh: '越', startYear: -600, endYear: -220, coords: [120.2, 29.2], minZoom: 3.2 },
  { id: 'reg_bashu_zg', nameZh: '巴蜀', startYear: -770, endYear: -316, coords: [105.0, 30.5], minZoom: 3.2 },

  // 两汉十三州 + 西域
  { id: 'han_sili', nameZh: '司隶', startYear: -202, endYear: 316, coords: [110.5, 34.6], minZoom: 3.5 },
  { id: 'han_youzhou', nameZh: '幽州', startYear: -202, endYear: 316, coords: [118.5, 40.4], minZoom: 3.2 },
  { id: 'han_jizhou', nameZh: '冀州', startYear: -202, endYear: 316, coords: [115.2, 38.0], minZoom: 3.4 },
  { id: 'han_bingzhou', nameZh: '并州', startYear: -202, endYear: 316, coords: [111.8, 38.2], minZoom: 3.4 },
  { id: 'han_liangzhou', nameZh: '凉州', startYear: -121, endYear: 316, coords: [101.8, 37.8], minZoom: 3.1 },
  { id: 'han_yizhou', nameZh: '益州', startYear: -202, endYear: 316, coords: [104.2, 29.5], minZoom: 3.1 },
  { id: 'han_jingzhou', nameZh: '荆州', startYear: -202, endYear: 316, coords: [112.4, 29.6], minZoom: 3.2 },
  { id: 'han_yangzhou', nameZh: '扬州', startYear: -202, endYear: 316, coords: [118.4, 29.5], minZoom: 3.2 },
  { id: 'han_xuzhou', nameZh: '徐州', startYear: -202, endYear: 316, coords: [118.2, 34.2], minZoom: 3.5 },
  { id: 'han_qingzhou', nameZh: '青州', startYear: -202, endYear: 316, coords: [119.2, 36.6], minZoom: 3.5 },
  { id: 'han_yuzhou', nameZh: '豫州', startYear: -202, endYear: 316, coords: [114.6, 33.4], minZoom: 3.5 },
  { id: 'han_jiaozhou', nameZh: '交州', startYear: -111, endYear: 316, coords: [110.2, 22.8], minZoom: 3.1 },
  { id: 'han_xiyu', nameZh: '西域都护府', startYear: -60, endYear: 220, coords: [83.5, 40.8], minZoom: 2.9 },

  // 隋唐十道与边镇
  { id: 'tang_guannei', nameZh: '关内道', startYear: 627, endYear: 907, coords: [108.5, 36.2], minZoom: 3.2 },
  { id: 'tang_hedong', nameZh: '河东道', startYear: 627, endYear: 907, coords: [112.2, 37.6], minZoom: 3.4 },
  { id: 'tang_hebei', nameZh: '河北道', startYear: 627, endYear: 907, coords: [115.6, 38.6], minZoom: 3.3 },
  { id: 'tang_henan', nameZh: '河南道', startYear: 627, endYear: 907, coords: [115.8, 35.2], minZoom: 3.4 },
  { id: 'tang_longyou', nameZh: '陇右道', startYear: 627, endYear: 850, coords: [100.5, 38.2], minZoom: 3.1 },
  { id: 'tang_shannan', nameZh: '山南道', startYear: 627, endYear: 907, coords: [110.2, 32.0], minZoom: 3.5 },
  { id: 'tang_huainan', nameZh: '淮南道', startYear: 627, endYear: 907, coords: [117.6, 32.3], minZoom: 3.6 },
  { id: 'tang_jiangnan', nameZh: '江南道', startYear: 627, endYear: 907, coords: [116.5, 28.4], minZoom: 3.1 },
  { id: 'tang_jiannan', nameZh: '剑南道', startYear: 627, endYear: 907, coords: [104.2, 30.2], minZoom: 3.1 },
  { id: 'tang_lingnan', nameZh: '岭南道', startYear: 627, endYear: 907, coords: [111.5, 23.2], minZoom: 3.0 },
  { id: 'tang_anxi', nameZh: '安西都护府', startYear: 640, endYear: 800, coords: [82.0, 40.5], minZoom: 2.8 },
  { id: 'tang_beiting', nameZh: '北庭都护府', startYear: 702, endYear: 800, coords: [88.5, 44.5], minZoom: 3.0 },

  // 宋代主要路名 & 辽五京
  { id: 'song_jingji', nameZh: '京畿路', startYear: 960, endYear: 1127, coords: [114.3, 34.8], minZoom: 3.5 },
  { id: 'song_hebei', nameZh: '河北路', startYear: 960, endYear: 1127, coords: [115.6, 37.8], minZoom: 3.4 },
  { id: 'song_shaanxi', nameZh: '陕西路', startYear: 960, endYear: 1127, coords: [108.4, 35.0], minZoom: 3.3 },
  { id: 'song_liangzhe', nameZh: '两浙路', startYear: 960, endYear: 1276, coords: [120.2, 29.8], minZoom: 3.3 },
  { id: 'song_jiangnan', nameZh: '江南东西路', startYear: 960, endYear: 1276, coords: [116.8, 28.5], minZoom: 3.3 },
  { id: 'song_jinghu', nameZh: '荆湖路', startYear: 960, endYear: 1276, coords: [112.2, 29.0], minZoom: 3.3 },
  { id: 'song_fujian', nameZh: '福建路', startYear: 960, endYear: 1276, coords: [118.2, 26.2], minZoom: 3.4 },
  { id: 'song_guangnan', nameZh: '广南东西路', startYear: 960, endYear: 1279, coords: [111.5, 23.2], minZoom: 3.1 },
  { id: 'song_chuanshan', nameZh: '川峡四路', startYear: 960, endYear: 1276, coords: [105.4, 30.4], minZoom: 3.2 },
  { id: 'liao_shangjing', nameZh: '上京道', startYear: 916, endYear: 1125, coords: [119.5, 44.2], minZoom: 3.1 },
  { id: 'liao_nanjing', nameZh: '南京道（燕云）', startYear: 938, endYear: 1125, coords: [116.4, 40.0], minZoom: 3.3 },

  // 元代十一大行省
  { id: 'yuan_zhongshu', nameZh: '中书省（腹里）', startYear: 1271, endYear: 1368, coords: [115.5, 38.2], minZoom: 3.0 },
  { id: 'yuan_lingbei', nameZh: '岭北行省', startYear: 1271, endYear: 1368, coords: [103.5, 47.5], minZoom: 2.7 },
  { id: 'yuan_liaoyang', nameZh: '辽阳行省', startYear: 1271, endYear: 1368, coords: [125.5, 43.5], minZoom: 2.9 },
  { id: 'yuan_henan', nameZh: '河南江北行省', startYear: 1271, endYear: 1368, coords: [115.2, 33.4], minZoom: 3.3 },
  { id: 'yuan_shaanxi', nameZh: '陕西行省', startYear: 1271, endYear: 1368, coords: [108.2, 35.2], minZoom: 3.3 },
  { id: 'yuan_gansu', nameZh: '甘肃行省', startYear: 1271, endYear: 1368, coords: [100.5, 39.0], minZoom: 3.2 },
  { id: 'yuan_sichuan', nameZh: '四川行省', startYear: 1271, endYear: 1368, coords: [104.5, 30.5], minZoom: 3.2 },
  { id: 'yuan_yunnan', nameZh: '云南行省', startYear: 1274, endYear: 1368, coords: [101.8, 25.0], minZoom: 3.1 },
  { id: 'yuan_jiangzhe', nameZh: '江浙行省', startYear: 1276, endYear: 1368, coords: [119.8, 29.0], minZoom: 3.2 },
  { id: 'yuan_huguang', nameZh: '湖广行省', startYear: 1276, endYear: 1368, coords: [111.2, 26.8], minZoom: 3.2 },
  { id: 'yuan_jiangxi', nameZh: '江西行省', startYear: 1276, endYear: 1368, coords: [115.4, 26.2], minZoom: 3.4 },
  { id: 'yuan_xuanzheng', nameZh: '宣政院辖地', startYear: 1288, endYear: 1368, coords: [90.5, 31.0], minZoom: 2.9 },

  // 明代两京十三布政使司
  { id: 'ming_beizhili', nameZh: '北直隶', startYear: 1420, endYear: 1644, coords: [116.2, 39.2], minZoom: 3.2 },
  { id: 'ming_nanzhili', nameZh: '南直隶', startYear: 1368, endYear: 1644, coords: [118.4, 32.4], minZoom: 3.2 },
  { id: 'ming_shandong', nameZh: '山东', startYear: 1368, endYear: 1912, coords: [118.2, 36.4], minZoom: 3.4 },
  { id: 'ming_shanxi', nameZh: '山西', startYear: 1368, endYear: 1912, coords: [112.2, 37.6], minZoom: 3.4 },
  { id: 'ming_henan', nameZh: '河南', startYear: 1368, endYear: 1912, coords: [113.8, 33.9], minZoom: 3.4 },
  { id: 'ming_shaanxi', nameZh: '陕西', startYear: 1368, endYear: 1912, coords: [108.5, 35.2], minZoom: 3.3 },
  { id: 'ming_huguang', nameZh: '湖广', startYear: 1368, endYear: 1664, coords: [112.2, 29.2], minZoom: 3.2 },
  { id: 'ming_sichuan', nameZh: '四川', startYear: 1368, endYear: 1912, coords: [104.2, 30.5], minZoom: 3.2 },
  { id: 'ming_jiangxi', nameZh: '江西', startYear: 1368, endYear: 1912, coords: [115.6, 27.6], minZoom: 3.4 },
  { id: 'ming_zhejiang', nameZh: '浙江', startYear: 1368, endYear: 1912, coords: [120.2, 29.2], minZoom: 3.4 },
  { id: 'ming_fujian', nameZh: '福建', startYear: 1368, endYear: 1912, coords: [118.1, 26.2], minZoom: 3.4 },
  { id: 'ming_guangdong', nameZh: '广东', startYear: 1368, endYear: 1912, coords: [113.5, 23.2], minZoom: 3.2 },
  { id: 'ming_guangxi', nameZh: '广西', startYear: 1368, endYear: 1912, coords: [108.6, 23.8], minZoom: 3.3 },
  { id: 'ming_yunnan', nameZh: '云南', startYear: 1381, endYear: 1912, coords: [101.6, 25.0], minZoom: 3.2 },
  { id: 'ming_guizhou', nameZh: '贵州', startYear: 1413, endYear: 1912, coords: [106.8, 26.8], minZoom: 3.5 },
  { id: 'ming_nurgan', nameZh: '奴儿干都司', startYear: 1409, endYear: 1550, coords: [130.5, 47.5], minZoom: 3.0 },

  // 清代核心省区与边疆将军辖区
  { id: 'qing_zhili', nameZh: '直隶', startYear: 1644, endYear: 1912, coords: [116.2, 39.0], minZoom: 3.2 },
  { id: 'qing_shengjing', nameZh: '盛京（奉天）', startYear: 1644, endYear: 1912, coords: [123.5, 42.0], minZoom: 3.1 },
  { id: 'qing_jilin', nameZh: '吉林将军', startYear: 1662, endYear: 1912, coords: [127.5, 44.5], minZoom: 3.1 },
  { id: 'qing_heilongjiang', nameZh: '黑龙江将军', startYear: 1683, endYear: 1912, coords: [125.0, 48.5], minZoom: 3.0 },
  { id: 'qing_jiangsu', nameZh: '江苏', startYear: 1667, endYear: 1912, coords: [119.6, 33.0], minZoom: 3.5 },
  { id: 'qing_anhui', nameZh: '安徽', startYear: 1667, endYear: 1912, coords: [117.2, 31.8], minZoom: 3.6 },
  { id: 'qing_hubei', nameZh: '湖北', startYear: 1664, endYear: 1912, coords: [112.6, 31.0], minZoom: 3.5 },
  { id: 'qing_hunan', nameZh: '湖南', startYear: 1664, endYear: 1912, coords: [111.8, 27.6], minZoom: 3.5 },
  { id: 'qing_gansu', nameZh: '甘肃', startYear: 1667, endYear: 1912, coords: [102.0, 37.8], minZoom: 3.2 },
  { id: 'qing_ili', nameZh: '伊犁将军（新疆）', startYear: 1762, endYear: 1912, coords: [84.5, 42.2], minZoom: 2.8 },
  { id: 'qing_uliasutai', nameZh: '乌里雅苏台将军', startYear: 1733, endYear: 1912, coords: [99.0, 47.5], minZoom: 2.8 },
  { id: 'qing_tibet', nameZh: '驻藏大臣辖区', startYear: 1727, endYear: 1912, coords: [89.0, 31.2], minZoom: 2.9 },
];

/**
 * 随朝代演变的中国古代名城与郡治点位（带古今地名对照）
 */
export const HISTORICAL_CITIES: HistoricalCity[] = [
  // 北京历代古称
  { id: 'city_ji_bj', nameZh: '蓟城', modernName: '北京', startYear: -1045, endYear: 580, coords: [116.34, 39.89], tier: 1 },
  { id: 'city_youzhou_bj', nameZh: '幽州', modernName: '北京', startYear: 581, endYear: 937, coords: [116.36, 39.9], tier: 1 },
  { id: 'city_yanjing_bj', nameZh: '南京析津府（燕京）', modernName: '北京', startYear: 938, endYear: 1270, coords: [116.36, 39.9], tier: 1 },
  { id: 'city_dadu_bj', nameZh: '大都', modernName: '北京', startYear: 1271, endYear: 1367, coords: [116.4, 39.92], tier: 1 },
  { id: 'city_beijing', nameZh: '北京（顺天府）', modernName: '北京', startYear: 1368, endYear: 1912, coords: [116.4, 39.92], tier: 1 },

  // 南京历代古称
  { id: 'city_jinling', nameZh: '金陵', modernName: '江苏南京', startYear: -472, endYear: 211, coords: [118.79, 32.06], tier: 2 },
  { id: 'city_jianye', nameZh: '建业', modernName: '江苏南京', startYear: 212, endYear: 312, coords: [118.79, 32.06], tier: 1 },
  { id: 'city_jiankang_c', nameZh: '建康', modernName: '江苏南京', startYear: 313, endYear: 589, coords: [118.79, 32.06], tier: 1 },
  { id: 'city_jiangning_song', nameZh: '江宁府', modernName: '江苏南京', startYear: 590, endYear: 1367, coords: [118.79, 32.06], tier: 1 },
  { id: 'city_yingtian', nameZh: '应天府（南京）', modernName: '江苏南京', startYear: 1368, endYear: 1644, coords: [118.79, 32.06], tier: 1 },
  { id: 'city_jiangning_qing', nameZh: '江宁（南京）', modernName: '江苏南京', startYear: 1645, endYear: 1912, coords: [118.79, 32.06], tier: 1 },

  // 扬州
  { id: 'city_guangling', nameZh: '广陵', modernName: '江苏扬州', startYear: -486, endYear: 588, coords: [119.42, 32.39], tier: 2 },
  { id: 'city_yangzhou', nameZh: '扬州', modernName: '江苏扬州', startYear: 589, endYear: 1912, coords: [119.42, 32.39], tier: 1 },

  // 苏州
  { id: 'city_gusu', nameZh: '姑苏（吴县）', modernName: '江苏苏州', startYear: -514, endYear: 588, coords: [120.62, 31.3], tier: 2 },
  { id: 'city_suzhou', nameZh: '苏州', modernName: '江苏苏州', startYear: 589, endYear: 1912, coords: [120.62, 31.3], tier: 1 },

  // 杭州
  { id: 'city_qiantang', nameZh: '钱唐', modernName: '浙江杭州', startYear: -222, endYear: 588, coords: [120.15, 30.27], tier: 2 },
  { id: 'city_hangzhou', nameZh: '杭州', modernName: '浙江杭州', startYear: 589, endYear: 1128, coords: [120.15, 30.27], tier: 1 },
  { id: 'city_linan_c', nameZh: '临安府', modernName: '浙江杭州', startYear: 1129, endYear: 1276, coords: [120.15, 30.27], tier: 1 },
  { id: 'city_hangzhou_mq', nameZh: '杭州府', modernName: '浙江杭州', startYear: 1277, endYear: 1912, coords: [120.15, 30.27], tier: 1 },

  // 广州
  { id: 'city_panyu', nameZh: '番禺', modernName: '广东广州', startYear: -214, endYear: 226, coords: [113.26, 23.13], tier: 1 },
  { id: 'city_guangzhou', nameZh: '广州', modernName: '广东广州', startYear: 227, endYear: 1912, coords: [113.26, 23.13], tier: 1 },

  // 西安 & 开封 & 洛阳 & 成都
  { id: 'city_xian_mq', nameZh: '西安府', modernName: '陕西西安', startYear: 1369, endYear: 1912, coords: [108.94, 34.26], tier: 1 },
  { id: 'city_jingzhao', nameZh: '京兆府', modernName: '陕西西安', startYear: 908, endYear: 1368, coords: [108.94, 34.26], tier: 1 },
  { id: 'city_daliang', nameZh: '大梁', modernName: '河南开封', startYear: -364, endYear: -225, coords: [114.3, 34.8], tier: 1 },
  { id: 'city_bianzhou', nameZh: '汴州', modernName: '河南开封', startYear: 581, endYear: 959, coords: [114.3, 34.8], tier: 2 },
  { id: 'city_kaifeng_mq', nameZh: '开封府', modernName: '河南开封', startYear: 1128, endYear: 1912, coords: [114.3, 34.8], tier: 1 },
  { id: 'city_chengdu', nameZh: '成都', modernName: '四川成都', startYear: -311, endYear: 1912, coords: [104.06, 30.67], tier: 1 },

  // 华中、华北、西南、西北、东南名城重镇
  { id: 'city_jinyang', nameZh: '晋阳（太原）', modernName: '山西太原', startYear: -497, endYear: 1912, coords: [112.55, 37.87], tier: 1 },
  { id: 'city_pengcheng', nameZh: '彭城（徐州）', modernName: '江苏徐州', startYear: -300, endYear: 1912, coords: [117.18, 34.26], tier: 2 },
  { id: 'city_jiangling', nameZh: '江陵（荆州）', modernName: '湖北荆州', startYear: -278, endYear: 1912, coords: [112.23, 30.33], tier: 1 },
  { id: 'city_wuchang', nameZh: '鄂州 / 武昌', modernName: '湖北武汉', startYear: 223, endYear: 1912, coords: [114.3, 30.58], tier: 1 },
  { id: 'city_changsha', nameZh: '长沙（潭州）', modernName: '湖南长沙', startYear: -221, endYear: 1912, coords: [112.93, 28.22], tier: 2 },
  { id: 'city_nanchang', nameZh: '豫章 / 洪州', modernName: '江西南昌', startYear: -201, endYear: 1912, coords: [115.86, 28.68], tier: 2 },
  { id: 'city_fuzhou', nameZh: '福州', modernName: '福建福州', startYear: 725, endYear: 1912, coords: [119.3, 26.08], tier: 2 },
  { id: 'city_chongqing', nameZh: '江州 / 重庆', modernName: '重庆', startYear: -316, endYear: 1912, coords: [106.55, 29.56], tier: 2 },
  { id: 'city_guilin', nameZh: '桂林（静江）', modernName: '广西桂林', startYear: -214, endYear: 1912, coords: [110.29, 25.27], tier: 2 },
  { id: 'city_dali', nameZh: '太和城（大理）', modernName: '云南大理', startYear: 738, endYear: 1912, coords: [100.23, 25.6], tier: 1 },
  { id: 'city_kunming', nameZh: '滇池 / 昆明', modernName: '云南昆明', startYear: -109, endYear: 1912, coords: [102.71, 25.04], tier: 2 },
  { id: 'city_lhasa', nameZh: '逻些（拉萨）', modernName: '西藏拉萨', startYear: 633, endYear: 1912, coords: [91.13, 29.65], tier: 1 },
  { id: 'city_wuwei', nameZh: '凉州（武威）', modernName: '甘肃武威', startYear: -121, endYear: 1912, coords: [102.63, 37.93], tier: 2 },
  { id: 'city_dunhuang', nameZh: '敦煌（沙州）', modernName: '甘肃敦煌', startYear: -111, endYear: 1912, coords: [94.66, 40.14], tier: 1 },
  { id: 'city_gaochang', nameZh: '高昌（吐鲁番）', modernName: '新疆吐鲁番', startYear: -60, endYear: 1912, coords: [89.18, 42.95], tier: 2 },
  { id: 'city_kashgar', nameZh: '疏勒（喀什）', modernName: '新疆喀什', startYear: -120, endYear: 1912, coords: [75.99, 39.47], tier: 1 },
  { id: 'city_hotan', nameZh: '于阗（和田）', modernName: '新疆和田', startYear: -120, endYear: 1912, coords: [79.92, 37.11], tier: 2 },
  { id: 'city_shenyang', nameZh: '盛京（沈阳）', modernName: '辽宁沈阳', startYear: 1625, endYear: 1912, coords: [123.43, 41.8], tier: 1 },
  { id: 'city_shanghai', nameZh: '上海县', modernName: '上海', startYear: 1291, endYear: 1912, coords: [121.47, 31.23], tier: 2 },
  { id: 'city_tainan', nameZh: '台湾府（台南）', modernName: '台湾台南', startYear: 1662, endYear: 1912, coords: [120.2, 22.99], tier: 1 },

  // 欧亚世界著名古都（横向对照）
  { id: 'city_samarkand', nameZh: '撒马尔罕（康居）', modernName: '乌兹别克斯坦', startYear: -500, endYear: 1912, coords: [66.96, 39.65], tier: 1 },
  { id: 'city_baghdad', nameZh: '巴格达（缚达）', modernName: '伊拉克巴格达', startYear: 762, endYear: 1912, coords: [44.36, 33.31], tier: 1 },
  { id: 'city_damascus', nameZh: '大马士革', modernName: '叙利亚', startYear: -1000, endYear: 1912, coords: [36.29, 33.51], tier: 1 },
  { id: 'city_alexandria', nameZh: '亚历山大港', modernName: '埃及', startYear: -331, endYear: 1912, coords: [29.92, 31.2], tier: 1 },
  { id: 'city_athens', nameZh: '雅典', modernName: '希腊', startYear: -1000, endYear: 1912, coords: [23.72, 37.98], tier: 1 },
  { id: 'city_kyoto', nameZh: '平安京（京都）', modernName: '日本京都', startYear: 794, endYear: 1912, coords: [135.76, 35.01], tier: 1 },
  { id: 'city_delhi', nameZh: '德里', modernName: '印度德里', startYear: 1100, endYear: 1912, coords: [77.21, 28.61], tier: 1 },
];
