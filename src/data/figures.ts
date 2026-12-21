export interface FigureStop {
  yearLabel: string;
  placeZh: string;
  modernName: string;
  coords: [number, number];
  quote?: string;
  story: string;
}

export interface HistoricalFigure {
  id: string;
  nameZh: string;
  eraLabel: string;
  epochYear: number;
  title: string;
  color: string;
  summary: string;
  stops: FigureStop[];
}

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: 'fig_confucius',
    nameZh: '孔子',
    eraLabel: '春秋 · 前 497 — 前 484',
    epochYear: -500,
    title: '周游列国十四年',
    color: '#b45309',
    summary: '孔子五十五岁离鲁出走，率弟子周游卫、曹、宋、郑、陈、蔡、楚诸国十四载，虽屡遭困厄仍弦歌不绝，归鲁后整理六经、传道授业。',
    stops: [
      {
        yearLabel: '前 497 年',
        placeZh: '鲁国曲阜',
        modernName: '山东曲阜',
        coords: [116.99, 35.6],
        quote: '道不行，乘桴浮于海。',
        story: '鲁定公与季氏沉溺女乐、不理朝政，孔子辞去大司寇，踏上十四年周游列国之路。',
      },
      {
        yearLabel: '前 496 年',
        placeZh: '卫国帝丘',
        modernName: '河南濮阳',
        coords: [115.03, 35.76],
        quote: '庶矣哉！富之，教之。',
        story: '孔子在卫国居留最久，受卫灵公礼遇却未得实权，与弟子谈论治国富民与礼乐教化。',
      },
      {
        yearLabel: '前 492 年',
        placeZh: '宋国商丘',
        modernName: '河南商丘',
        coords: [115.65, 34.41],
        quote: '天生德于予，桓魋其如予何！',
        story: '宋司马桓魋伐大树欲害孔子，孔子从容微服离宋。',
      },
      {
        yearLabel: '前 489 年',
        placeZh: '陈蔡之间',
        modernName: '河南淮阳至上蔡一带',
        coords: [114.88, 33.73],
        quote: '君子固穷，小人穷斯滥矣。',
        story: '陈蔡大夫恐孔子为楚所用，发兵围困师生七日断粮，孔子仍讲诵弦歌不衰。',
      },
      {
        yearLabel: '前 484 年',
        placeZh: '重返鲁国曲阜',
        modernName: '山东曲阜',
        coords: [116.99, 35.6],
        quote: '发愤忘食，乐以忘忧，不知老之将至云尔。',
        story: '六十八岁归鲁，专心删诗书、定礼乐、修《春秋》，弟子三千、贤人七十二。',
      },
    ],
  },
  {
    id: 'fig_zhangqian',
    nameZh: '张骞',
    eraLabel: '西汉 · 前 138 — 前 126',
    epochYear: -200,
    title: '持节凿空西域',
    color: '#b83b2a',
    summary: '汉武帝募使大月氏夹击匈奴，张骞率百余人出陇西，被匈奴扣留十余年仍不失汉节，翻越葱岭抵达中亚，带回西域详实见闻，开启丝绸之路。',
    stops: [
      {
        yearLabel: '前 138 年',
        placeZh: '长安出发',
        modernName: '陕西西安',
        coords: [108.87, 34.3],
        story: '奉汉武帝诏命，率甘父等百余人从长安启程，西行寻找大月氏。',
      },
      {
        yearLabel: '前 138 — 前 128 年',
        placeZh: '河西与匈奴庭',
        modernName: '河西走廊至漠北',
        coords: [100.45, 38.93],
        quote: '留匈奴十余岁，予妻，有子，然骞持汉节不失。',
        story: '途经匈奴控制区被俘羁留十余年，寻机脱逃继续西行。',
      },
      {
        yearLabel: '前 128 年',
        placeZh: '大宛（费尔干纳）',
        modernName: '乌兹别克斯坦东部',
        coords: [71.78, 40.38],
        story: '翻越帕米尔葱岭抵达大宛，见汗血宝马与城郭农业，大宛王派向导护送至康居与大月氏。',
      },
      {
        yearLabel: '前 128 年',
        placeZh: '大月氏 · 媯水北',
        modernName: '阿姆河流域（乌兹别克/阿富汗）',
        coords: [66.96, 39.65],
        story: '抵达大月氏与大夏（巴克特里亚），虽未结军事同盟，却详尽考察了中亚、安息与身毒（印度）风物。',
      },
      {
        yearLabel: '前 126 年',
        placeZh: '归返长安',
        modernName: '陕西西安',
        coords: [108.87, 34.3],
        story: '历时十三年仅与堂邑父二人归汉，封博望侯；西汉随即经略河西，丝绸之路自此贯通。',
      },
    ],
  },
  {
    id: 'fig_xuanzang',
    nameZh: '玄奘',
    eraLabel: '大唐 · 627 — 645',
    epochYear: 800,
    title: '西行五万里求法',
    color: '#7c3aed',
    summary: '唐代高僧玄奘为求佛法真谛，孤身西出玉门关，穿越莫贺延碛大漠与葱岭雪山，游学天竺那烂陀寺，归国后口述《大唐西域记》并译经 1335 卷。',
    stops: [
      {
        yearLabel: '627 年',
        placeZh: '长安启程',
        modernName: '陕西西安',
        coords: [108.94, 34.26],
        quote: '宁可就西而死，岂归东而生！',
        story: '贞观元年离开长安，经秦州、凉州西行河西走廊。',
      },
      {
        yearLabel: '628 年',
        placeZh: '高昌国',
        modernName: '新疆吐鲁番',
        coords: [89.18, 42.95],
        story: '高昌王麹文泰盛情挽留并结为兄弟，赠予通关文书、马匹与资粮助其西行。',
      },
      {
        yearLabel: '629 年',
        placeZh: '碎叶城',
        modernName: '吉尔吉斯斯坦托克马克',
        coords: [75.2, 42.8],
        story: '翻越凌山（天山木扎尔特山口）见西突厥统叶护可汗，获准通行中亚诸国。',
      },
      {
        yearLabel: '631 — 636 年',
        placeZh: '那烂陀寺',
        modernName: '印度比哈尔邦那烂陀',
        coords: [85.44, 25.13],
        story: '拜戒贤法师为师研习《瑜伽师地论》，在曲女城无遮大会辩经折服全印学者。',
      },
      {
        yearLabel: '645 年',
        placeZh: '长安大慈恩寺',
        modernName: '陕西西安',
        coords: [108.96, 34.22],
        story: '携 657 部梵文佛经归抵长安，唐太宗盛迎，主持国家译场并营建大雁塔。',
      },
    ],
  },
  {
    id: 'fig_libai',
    nameZh: '李白',
    eraLabel: '盛唐 · 724 — 762',
    epochYear: 800,
    title: '仗剑去国 · 漫游大唐',
    color: '#0284c7',
    summary: '“诗仙”李白二十四岁辞亲出蜀，一生足迹踏遍巴蜀、荆楚、吴越、齐鲁与关中，在盛唐的山川与明月间留下千古绝唱。',
    stops: [
      {
        yearLabel: '724 年',
        placeZh: '蜀中出峡',
        modernName: '四川江油 / 成都 / 奉节',
        coords: [104.06, 30.67],
        quote: '仗剑去国，辞亲远游。',
        story: '少时居蜀中青莲乡，二十四岁乘舟出三峡，开启壮阔人生漫游。',
      },
      {
        yearLabel: '726 年',
        placeZh: '广陵（扬州）',
        modernName: '江苏扬州',
        coords: [119.42, 32.39],
        quote: '烟花三月下扬州。',
        story: '客居扬州散金三十余万接济落魄公子，遍游江南名胜。',
      },
      {
        yearLabel: '742 年',
        placeZh: '长安翰林院',
        modernName: '陕西西安',
        coords: [108.94, 34.26],
        quote: '仰天大笑出门去，我辈岂是蓬蒿人！',
        story: '唐玄宗召见供奉翰林，写下《清平调》与《行路难》，终因不容于权贵赐金放还。',
      },
      {
        yearLabel: '744 年',
        placeZh: '东都洛阳',
        modernName: '河南洛阳',
        coords: [112.45, 34.62],
        quote: '谁家玉笛暗飞声，散入春风满洛城。',
        story: '在洛阳与杜甫历史性相遇，两人携手同游梁宋、齐鲁，成就中国诗坛最美佳话。',
      },
      {
        yearLabel: '753 — 762 年',
        placeZh: '金陵与宣城当涂',
        modernName: '南京 / 安徽宣城当涂',
        coords: [118.5, 31.55],
        quote: '相看两不厌，只有敬亭山。',
        story: '晚年流寓江东宣城、金陵与当涂，在敬亭山与采石矶留下最后诗篇。',
      },
    ],
  },
  {
    id: 'fig_sushi',
    nameZh: '苏轼',
    eraLabel: '北宋 · 1071 — 1101',
    epochYear: 1000,
    title: '一蓑烟雨 · 贬谪行迹',
    color: '#0f766e',
    summary: '苏东坡一生仕途坎坷，屡遭贬谪却随遇而安：从杭州苏堤、黄州赤壁到岭南惠州、天涯儋州，每到一处皆造福百姓并铸就文学高峰。',
    stops: [
      {
        yearLabel: '1071 年',
        placeZh: '杭州通判',
        modernName: '浙江杭州',
        coords: [120.15, 30.27],
        quote: '欲把西湖比西子，淡妆浓抹总相宜。',
        story: '因新法政见不合自请外任，疏浚西湖、筑苏堤，留下无数西湖名篇。',
      },
      {
        yearLabel: '1075 — 1077 年',
        placeZh: '密州与徐州',
        modernName: '山东诸城 / 江苏徐州',
        coords: [117.18, 34.26],
        quote: '但愿人长久，千里共婵娟。',
        story: '密州中秋写下《水调歌头》，任徐州知州时亲率军民抗洪筑堤保城。',
      },
      {
        yearLabel: '1080 — 1084 年',
        placeZh: '黄州团练副使',
        modernName: '湖北黄冈',
        coords: [114.87, 30.45],
        quote: '大江东去，浪淘尽，千古风流人物。',
        story: '乌台诗案后贬至黄州，躬耕东坡自号“东坡居士”，写就前后《赤壁赋》《念奴娇》与《寒食帖》。',
      },
      {
        yearLabel: '1094 年',
        placeZh: '岭南惠州',
        modernName: '广东惠州',
        coords: [114.41, 23.11],
        quote: '日啖荔枝三百颗，不辞长作岭南人。',
        story: '再贬岭南惠州，仍资助修建东新桥与西新桥，豁达乐观。',
      },
      {
        yearLabel: '1097 — 1100 年',
        placeZh: '天涯儋州',
        modernName: '海南儋州',
        coords: [109.57, 19.52],
        quote: '九死南荒吾不恨，兹游奇绝冠平生。',
        story: '年逾花甲渡海贬至海南儋州，设东坡书院兴学劝农，开启海南人文风气。',
      },
    ],
  },
];
