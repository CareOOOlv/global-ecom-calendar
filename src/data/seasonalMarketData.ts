import type { CategoryTrendMetric, KeywordInsight } from '@/types/marketData';

/**
 * 全年常青高需求基础类目（按月动态叠加到各月榜单至 12-14 条）
 */
const EVERGREEN_CATEGORIES: CategoryTrendMetric[] = [
  { categoryName: '无线蓝牙耳机 & 桌面数码', categoryNameRu: 'Беспроводные наушники и гаджеты', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 12, medianPriceRub: 1850, crossBorderSharePct: 34.5, returnCancelRatePct: 8.4, seasonalityTag: '常青·弱季节', competitionLevel: '高', stockAdvice: '3C标品高复购，注意EAEU/EAC基础合规' },
  { categoryName: '厨房收纳与硅胶烘焙工具', categoryNameRu: 'Кухонные органайзеры и инвентарь', platform: 'Wildberries', heatIndex: 83, momGrowthPct: 15, medianPriceRub: 790, crossBorderSharePct: 28.0, returnCancelRatePct: 5.2, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '低退货高周转，适合多件组合套装' },
  { categoryName: '车载手机支架 & 车内清洁', categoryNameRu: 'Автоаксессуары и держатели', platform: 'Lotmi (原Ozon)', heatIndex: 82, momGrowthPct: 14, medianPriceRub: 920, crossBorderSharePct: 31.4, returnCancelRatePct: 6.1, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '俄罗斯私家车保有量高，跨境份额大' },
  { categoryName: '宠物智能饮水机 & 玩具', categoryNameRu: 'Товары для животных и поилки', platform: 'Lotmi (原Ozon)', heatIndex: 84, momGrowthPct: 19, medianPriceRub: 1650, crossBorderSharePct: 24.8, returnCancelRatePct: 6.8, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '俄养宠家庭比例高，滤芯耗材复购强' },
  { categoryName: 'LED 智能感应小夜灯 & 灯带', categoryNameRu: 'Светодиодные светильники и ленты', platform: 'Wildberries', heatIndex: 81, momGrowthPct: 16, medianPriceRub: 860, crossBorderSharePct: 36.2, returnCancelRatePct: 7.1, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '高冬日照短，全俄室内氛围灯需求常青' },
  { categoryName: '居家健身弹力带 & 筋膜枪', categoryNameRu: 'Фитнес-аксессуары и массажеры', platform: 'Wildberries', heatIndex: 79, momGrowthPct: 11, medianPriceRub: 1490, crossBorderSharePct: 27.5, returnCancelRatePct: 8.9, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '客单适中，退货率远低于服饰类目' },
  { categoryName: '便携充电宝 & 快充数据线', categoryNameRu: 'Повербанки и кабели быстрой зарядки', platform: 'Lotmi (原Ozon)', heatIndex: 85, momGrowthPct: 13, medianPriceRub: 1590, crossBorderSharePct: 33.0, returnCancelRatePct: 7.4, seasonalityTag: '常青·弱季节', competitionLevel: '高', stockAdvice: '注意电池类物流渠道（纯电/带电专线）' },
  { categoryName: '女式家居睡衣 & 居家拖鞋', categoryNameRu: 'Домашняя одежда и тапочки', platform: 'Wildberries', heatIndex: 80, momGrowthPct: 10, medianPriceRub: 1350, crossBorderSharePct: 15.6, returnCancelRatePct: 22.4, seasonalityTag: '常青·弱季节', competitionLevel: '高', stockAdvice: '尺码宽容度高，退货率低于外穿女装' },
];

/**
 * 全年常青高搜俄语词（按月叠加至 15-18 条）
 */
const EVERGREEN_KEYWORDS: KeywordInsight[] = [
  { keywordRu: 'беспроводные наушники', keywordCn: '无线蓝牙耳机', monthlySearchVolume: 523000, trendPct: 14, marketSpaceIndex: 148, avgPriceRub: 2150, conversionRatePct: 4.3, platform: 'Lotmi (原Ozon)' },
  { keywordRu: 'органайзер для кухни', keywordCn: '厨房收纳架/盒', monthlySearchVolume: 215000, trendPct: 18, marketSpaceIndex: 182, avgPriceRub: 890, conversionRatePct: 5.4, platform: 'Wildberries' },
  { keywordRu: 'держатель для телефона в машину', keywordCn: '车载手机支架', monthlySearchVolume: 198000, trendPct: 16, marketSpaceIndex: 175, avgPriceRub: 760, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
  { keywordRu: 'повербанк 20000 mah', keywordCn: '20000毫安充电宝', monthlySearchVolume: 245000, trendPct: 21, marketSpaceIndex: 166, avgPriceRub: 1890, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
  { keywordRu: 'светодиодная лента rgb', keywordCn: 'RGB氛围灯带', monthlySearchVolume: 184000, trendPct: 22, marketSpaceIndex: 192, avgPriceRub: 720, conversionRatePct: 5.6, platform: 'Wildberries' },
  { keywordRu: 'поилка фонтан для кошек', keywordCn: '猫咪自动饮水机', monthlySearchVolume: 132000, trendPct: 29, marketSpaceIndex: 205, avgPriceRub: 1680, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
  { keywordRu: 'массажер для шеи', keywordCn: '颈部按摩仪', monthlySearchVolume: 164000, trendPct: 24, marketSpaceIndex: 188, avgPriceRub: 1950, conversionRatePct: 4.7, platform: 'Wildberries' },
  { keywordRu: 'чехол на iphone 15', keywordCn: 'iPhone 15 手机壳', monthlySearchVolume: 310000, trendPct: 19, marketSpaceIndex: 135, avgPriceRub: 540, conversionRatePct: 6.2, platform: 'Wildberries' },
  { keywordRu: 'коврик для мыши большой', keywordCn: '超大号鼠标垫', monthlySearchVolume: 148000, trendPct: 17, marketSpaceIndex: 194, avgPriceRub: 690, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
  { keywordRu: 'набор инструментов для дома', keywordCn: '家用五金工具套装', monthlySearchVolume: 172000, trendPct: 15, marketSpaceIndex: 179, avgPriceRub: 2450, conversionRatePct: 4.4, platform: 'Lotmi (原Ozon)' },
];

const MONTHLY_CORE: Record<number, { trends: CategoryTrendMetric[]; keywords: KeywordInsight[] }> = {
  1: {
    trends: [
      { categoryName: '加厚保暖家居服 & 电热毯', categoryNameRu: 'Одежда для дома и электроодеяла', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 18, medianPriceRub: 2150, crossBorderSharePct: 14.2, returnCancelRatePct: 12.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '维持现货至2月下旬' },
      { categoryName: '冬季汽配（防冻/搭电宝）', categoryNameRu: 'Автоэлектроника и пусковые устройства', platform: 'Wildberries', heatIndex: 92, momGrowthPct: 24, medianPriceRub: 1890, crossBorderSharePct: 22.8, returnCancelRatePct: 7.6, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '西伯利亚需求极高，低退货' },
      { categoryName: '滑雪护目镜 & 防风面罩', categoryNameRu: 'Горнолыжные маски и балаклавы', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 31, medianPriceRub: 1420, crossBorderSharePct: 29.4, returnCancelRatePct: 10.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '覆盖1月新年长假雪场需求' },
      { categoryName: '室内桌面桌游 & 益智拼图', categoryNameRu: 'Настольные игры и пазлы', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 27, medianPriceRub: 1180, crossBorderSharePct: 19.2, returnCancelRatePct: 5.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '1.1–1.8长假宅家聚会峰值' },
      { categoryName: '防滑冰爪 & 鞋子烘干器', categoryNameRu: 'Ледоходы и сушилки для обуви', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 35, medianPriceRub: 750, crossBorderSharePct: 32.1, returnCancelRatePct: 6.3, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '轻小件刚需高利润' },
      { categoryName: '家用空气加湿器 & 香薰机', categoryNameRu: 'Увлажнители воздуха', platform: 'Lotmi (原Ozon)', heatIndex: 87, momGrowthPct: 21, medianPriceRub: 2290, crossBorderSharePct: 26.5, returnCancelRatePct: 8.1, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '暖气房极干燥，贯穿全冬' },
    ],
    keywords: [
      { keywordRu: 'пусковое устройство для авто', keywordCn: '汽车应急启动电源', monthlySearchVolume: 142000, trendPct: 42, marketSpaceIndex: 186, avgPriceRub: 3250, conversionRatePct: 4.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'термобелье мужское зимнее', keywordCn: '男士冬季保暖内衣', monthlySearchVolume: 210000, trendPct: 28, marketSpaceIndex: 142, avgPriceRub: 1680, conversionRatePct: 5.2, platform: 'Wildberries' },
      { keywordRu: 'настольные игры для компании', keywordCn: '聚会桌游', monthlySearchVolume: 185000, trendPct: 48, marketSpaceIndex: 195, avgPriceRub: 1290, conversionRatePct: 5.6, platform: 'Wildberries' },
      { keywordRu: 'сушилка для обуви электрическая', keywordCn: '电热干鞋器', monthlySearchVolume: 156000, trendPct: 39, marketSpaceIndex: 214, avgPriceRub: 840, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'ледоходы на обувь', keywordCn: '防滑冰爪鞋套', monthlySearchVolume: 112000, trendPct: 55, marketSpaceIndex: 228, avgPriceRub: 520, conversionRatePct: 6.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'горнолыжная маска', keywordCn: '滑雪护目镜', monthlySearchVolume: 98000, trendPct: 44, marketSpaceIndex: 202, avgPriceRub: 1750, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'грелка для рук и ног', keywordCn: '手脚暖宝宝/暖手宝', monthlySearchVolume: 124000, trendPct: 37, marketSpaceIndex: 218, avgPriceRub: 680, conversionRatePct: 6.4, platform: 'Wildberries' },
      { keywordRu: 'увлажнитель воздуха ультразвуковой', keywordCn: '超声波加湿器', monthlySearchVolume: 228000, trendPct: 32, marketSpaceIndex: 190, avgPriceRub: 2190, conversionRatePct: 5.0, platform: 'Lotmi (原Ozon)' },
    ],
  },
  2: {
    trends: [
      { categoryName: '2.23 男士礼盒 / 理容剃须套装', categoryNameRu: 'Подарочные наборы для мужчин', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 64, medianPriceRub: 2490, crossBorderSharePct: 18.5, returnCancelRatePct: 6.8, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '2.23男士节核心礼赠，2月上旬到仓' },
      { categoryName: '3.8 预热 · 首饰盒与美妆礼盒', categoryNameRu: 'Шкатулки и бьюти-боксы', platform: 'Wildberries', heatIndex: 92, momGrowthPct: 51, medianPriceRub: 1650, crossBorderSharePct: 19.4, returnCancelRatePct: 9.2, seasonalityTag: '过渡期·起量', competitionLevel: '高', stockAdvice: '2月下旬开始流量急剧爬坡' },
      { categoryName: '谢肉节不粘煎饼锅 & 烘焙工具', categoryNameRu: 'Блинные сковороды и кухонный инвентарь', platform: 'Wildberries', heatIndex: 91, momGrowthPct: 78, medianPriceRub: 1290, crossBorderSharePct: 21.0, returnCancelRatePct: 5.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '谢肉节短周期脉冲爆品' },
      { categoryName: '车载工具箱 & 胎压充气泵', categoryNameRu: 'Наборы инструментов и компрессоры', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 52, medianPriceRub: 2850, crossBorderSharePct: 26.7, returnCancelRatePct: 6.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '2.23男性最爱实用礼赠' },
      { categoryName: '男士真皮皮带 & 钱包礼盒', categoryNameRu: 'Мужские ремни и кошельки', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 47, medianPriceRub: 1580, crossBorderSharePct: 17.8, returnCancelRatePct: 11.2, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '礼盒装大幅提升客单价' },
      { categoryName: '定制刻字保温杯 & 户外酒壶', categoryNameRu: 'Термокружки и фляжки подарочные', platform: 'Lotmi (原Ozon)', heatIndex: 87, momGrowthPct: 43, medianPriceRub: 1150, crossBorderSharePct: 29.5, returnCancelRatePct: 5.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '企业团购与送礼高频品' },
    ],
    keywords: [
      { keywordRu: 'подарок мужчине на 23 февраля', keywordCn: '2月23日男士礼物', monthlySearchVolume: 380000, trendPct: 185, marketSpaceIndex: 230, avgPriceRub: 1950, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'сковорода для блинов', keywordCn: '煎饼平底锅（谢肉节）', monthlySearchVolume: 165000, trendPct: 95, marketSpaceIndex: 164, avgPriceRub: 1290, conversionRatePct: 5.7, platform: 'Wildberries' },
      { keywordRu: 'электробритва мужская', keywordCn: '男士电动剃须刀', monthlySearchVolume: 245000, trendPct: 72, marketSpaceIndex: 176, avgPriceRub: 2650, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'набор инструментов в чемодане', keywordCn: '手提箱车载工具套装', monthlySearchVolume: 158000, trendPct: 64, marketSpaceIndex: 188, avgPriceRub: 3400, conversionRatePct: 4.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарок папе на 23 февраля', keywordCn: '2.23送爸爸礼物', monthlySearchVolume: 142000, trendPct: 160, marketSpaceIndex: 222, avgPriceRub: 1780, conversionRatePct: 6.1, platform: 'Wildberries' },
      { keywordRu: 'блинница электрическая', keywordCn: '电饼铛/薄饼机', monthlySearchVolume: 96000, trendPct: 112, marketSpaceIndex: 194, avgPriceRub: 2350, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'ремень мужской натуральная кожа', keywordCn: '男士真皮腰带', monthlySearchVolume: 192000, trendPct: 58, marketSpaceIndex: 155, avgPriceRub: 1450, conversionRatePct: 5.4, platform: 'Wildberries' },
      { keywordRu: 'подарок девушке на 14 февраля', keywordCn: '情人节女友礼物', monthlySearchVolume: 215000, trendPct: 135, marketSpaceIndex: 204, avgPriceRub: 1620, conversionRatePct: 5.9, platform: 'Wildberries' },
    ],
  },
  3: {
    trends: [
      { categoryName: '3.8妇女节礼品 & 香薰礼盒', categoryNameRu: 'Подарки и ароматы на 8 марта', platform: 'Wildberries', heatIndex: 98, momGrowthPct: 72, medianPriceRub: 1780, crossBorderSharePct: 16.0, returnCancelRatePct: 8.5, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '3月上旬爆发后迅速切春装收纳' },
      { categoryName: '卷发棒 / 美容仪 / 吹风机', categoryNameRu: 'Стайлеры и фены для волос', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 68, medianPriceRub: 3150, crossBorderSharePct: 24.5, returnCancelRatePct: 9.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '3.8女性送礼高客单核心' },
      { categoryName: '防水雨靴 / 硅胶鞋套', categoryNameRu: 'Резиновая обувь и бахилы от дождя', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 54, medianPriceRub: 1150, crossBorderSharePct: 22.8, returnCancelRatePct: 14.2, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '融雪泥泞期全俄刚需' },
      { categoryName: '换季衣物真空压缩袋 & 收纳箱', categoryNameRu: 'Вакуумные пакеты и кофры', platform: 'Wildberries', heatIndex: 87, momGrowthPct: 41, medianPriceRub: 890, crossBorderSharePct: 29.0, returnCancelRatePct: 4.8, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '春季大扫除低退货标品' },
      { categoryName: '擦窗机器人 & 旋转拖把', categoryNameRu: 'Роботы-мойщики окон и швабры', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 49, medianPriceRub: 5400, crossBorderSharePct: 31.2, returnCancelRatePct: 7.5, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '春季大扫除蓝海小家电' },
      { categoryName: '真丝睡衣 / 丝巾礼盒', categoryNameRu: 'Шелковые платки и пижамы', platform: 'Wildberries', heatIndex: 85, momGrowthPct: 56, medianPriceRub: 1690, crossBorderSharePct: 14.6, returnCancelRatePct: 16.8, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '礼盒丝巾退货率低于睡衣' },
    ],
    keywords: [
      { keywordRu: 'подарок женщине на 8 марта', keywordCn: '3月8日女性礼物', monthlySearchVolume: 460000, trendPct: 210, marketSpaceIndex: 215, avgPriceRub: 1820, conversionRatePct: 6.8, platform: 'Wildberries' },
      { keywordRu: 'подарок маме на 8 марта', keywordCn: '3.8送妈妈礼物', monthlySearchVolume: 285000, trendPct: 195, marketSpaceIndex: 224, avgPriceRub: 1690, conversionRatePct: 6.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'стайлер для волос', keywordCn: '卷发造型器', monthlySearchVolume: 230000, trendPct: 84, marketSpaceIndex: 185, avgPriceRub: 3450, conversionRatePct: 5.1, platform: 'Wildberries' },
      { keywordRu: 'робот мойщик окон', keywordCn: '擦窗机器人', monthlySearchVolume: 174000, trendPct: 92, marketSpaceIndex: 212, avgPriceRub: 6800, conversionRatePct: 4.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'органайзер для хранения вещей', keywordCn: '换季衣物收纳盒', monthlySearchVolume: 190000, trendPct: 33, marketSpaceIndex: 175, avgPriceRub: 980, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'чехлы на обувь от дождя', keywordCn: '防水防泥鞋套', monthlySearchVolume: 128000, trendPct: 118, marketSpaceIndex: 232, avgPriceRub: 590, conversionRatePct: 6.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'шкатулка для украшений', keywordCn: '首饰收纳盒', monthlySearchVolume: 168000, trendPct: 76, marketSpaceIndex: 198, avgPriceRub: 1450, conversionRatePct: 5.8, platform: 'Wildberries' },
      { keywordRu: 'свечи ароматические подарочные', keywordCn: '礼盒香薰蜡烛', monthlySearchVolume: 154000, trendPct: 88, marketSpaceIndex: 184, avgPriceRub: 990, conversionRatePct: 5.5, platform: 'Wildberries' },
    ],
  },
  4: {
    trends: [
      { categoryName: '达恰(Dacha)园艺工具 & 育苗盆', categoryNameRu: 'Садовый инвентарь и рассада', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 68, medianPriceRub: 1450, crossBorderSharePct: 21.3, returnCancelRatePct: 7.9, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '4–6月持续放量，南部最早起量' },
      { categoryName: '高压洗车机 & 汽车抛光机', categoryNameRu: 'Мойки высокого давления и автоуход', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 64, medianPriceRub: 4650, crossBorderSharePct: 28.4, returnCancelRatePct: 8.2, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '春季洗车与庭院清洗双场景' },
      { categoryName: '复活节蛋糕模 & 彩蛋贴纸', categoryNameRu: 'Формы для куличей и декор Пасхи', platform: 'Wildberries', heatIndex: 91, momGrowthPct: 120, medianPriceRub: 560, crossBorderSharePct: 25.0, returnCancelRatePct: 4.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '东正教复活节高频消耗品' },
      { categoryName: '春季风衣 & 轻量运动鞋', categoryNameRu: 'Весенние куртки и кроссовки', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 41, medianPriceRub: 2800, crossBorderSharePct: 8.4, returnCancelRatePct: 42.6, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '注意服饰退货率与俄码对齐' },
      { categoryName: '宇航员星空灯 & 科普玩具', categoryNameRu: 'Проекторы звездного неба', platform: 'Lotmi (原Ozon)', heatIndex: 84, momGrowthPct: 36, medianPriceRub: 1390, crossBorderSharePct: 35.4, returnCancelRatePct: 6.9, seasonalityTag: '过渡期·起量', competitionLevel: '低', stockAdvice: '4.12航天日流量带动' },
      { categoryName: '太阳能庭院草坪灯', categoryNameRu: 'Садовые светильники на солнечных батареях', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 74, medianPriceRub: 1250, crossBorderSharePct: 33.8, returnCancelRatePct: 6.5, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '别墅花园美化刚需' },
    ],
    keywords: [
      { keywordRu: 'товары для дачи и сада', keywordCn: '别墅园艺用品', monthlySearchVolume: 275000, trendPct: 88, marketSpaceIndex: 198, avgPriceRub: 1650, conversionRatePct: 4.6, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'мойка высокого давления', keywordCn: '高压洗车机', monthlySearchVolume: 182000, trendPct: 64, marketSpaceIndex: 205, avgPriceRub: 4850, conversionRatePct: 3.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'формы для куличей бумажные', keywordCn: '复活节蛋糕纸杯模', monthlySearchVolume: 148000, trendPct: 210, marketSpaceIndex: 240, avgPriceRub: 420, conversionRatePct: 7.4, platform: 'Wildberries' },
      { keywordRu: 'секатор садовый', keywordCn: '园艺修枝剪', monthlySearchVolume: 136000, trendPct: 92, marketSpaceIndex: 216, avgPriceRub: 980, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'ветровка женская весна', keywordCn: '女士春季防风外套', monthlySearchVolume: 224000, trendPct: 68, marketSpaceIndex: 145, avgPriceRub: 3200, conversionRatePct: 4.1, platform: 'Wildberries' },
      { keywordRu: 'проектор звездного неба космонавт', keywordCn: '宇航员星空投影灯', monthlySearchVolume: 112000, trendPct: 54, marketSpaceIndex: 208, avgPriceRub: 1490, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'шланг поливочный растягивающийся', keywordCn: '伸缩园艺浇水软管', monthlySearchVolume: 118000, trendPct: 85, marketSpaceIndex: 220, avgPriceRub: 1350, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'наклейки на яйца пасхальные', keywordCn: '复活节彩蛋贴纸', monthlySearchVolume: 94000, trendPct: 190, marketSpaceIndex: 235, avgPriceRub: 290, conversionRatePct: 7.8, platform: 'Wildberries' },
    ],
  },
  5: {
    trends: [
      { categoryName: '折叠烧烤架(Мангал) & 烤肉签', categoryNameRu: 'Мангалы и наборы для шашлыка', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 72, medianPriceRub: 2850, crossBorderSharePct: 19.5, returnCancelRatePct: 7.2, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '五一+胜利日双长假核心爆品' },
      { categoryName: '户外露营帐篷 & 折叠桌椅', categoryNameRu: 'Палатки и кемпинговая мебель', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 62, medianPriceRub: 3400, crossBorderSharePct: 21.8, returnCancelRatePct: 8.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '全俄郊游季开启' },
      { categoryName: '灭蚊灯 & 户外防蜱虫用品', categoryNameRu: 'Лампы от комаров и репелленты', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 84, medianPriceRub: 950, crossBorderSharePct: 24.2, returnCancelRatePct: 6.1, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '森林与别墅防虫刚需' },
      { categoryName: '宠物防蜱虫项圈 & 牵引绳', categoryNameRu: 'Ошейники от клещей для собак', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 58, medianPriceRub: 780, crossBorderSharePct: 18.4, returnCancelRatePct: 5.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '5月俄罗斯草地蜱虫高发期刚需' },
      { categoryName: '毕业白色蕾丝发饰 & 礼服', categoryNameRu: 'Белые банты и платья на выпускной', platform: 'Wildberries', heatIndex: 88, momGrowthPct: 95, medianPriceRub: 1450, crossBorderSharePct: 14.0, returnCancelRatePct: 18.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '5.25毕业钟声节特定热卖' },
      { categoryName: '防晒冰袖 & 户外遮阳帽', categoryNameRu: 'Солнцезащитные головные уборы', platform: 'Wildberries', heatIndex: 84, momGrowthPct: 66, medianPriceRub: 790, crossBorderSharePct: 22.0, returnCancelRatePct: 9.4, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '衔接6月盛夏防晒' },
    ],
    keywords: [
      { keywordRu: 'мангал раскладной для шашлыка', keywordCn: '折叠烤肉架', monthlySearchVolume: 230000, trendPct: 112, marketSpaceIndex: 212, avgPriceRub: 2450, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'палатка туристическая 4 местная', keywordCn: '4人户外露营帐篷', monthlySearchVolume: 168000, trendPct: 88, marketSpaceIndex: 196, avgPriceRub: 4900, conversionRatePct: 4.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'лампа от комаров', keywordCn: '灭蚊灯', monthlySearchVolume: 118000, trendPct: 96, marketSpaceIndex: 190, avgPriceRub: 1120, conversionRatePct: 4.7, platform: 'Wildberries' },
      { keywordRu: 'банты белые школьные', keywordCn: '白色校园大蝴蝶结发饰', monthlySearchVolume: 145000, trendPct: 180, marketSpaceIndex: 225, avgPriceRub: 480, conversionRatePct: 7.2, platform: 'Wildberries' },
      { keywordRu: 'плед для пикника водонепроницаемый', keywordCn: '防水野餐垫', monthlySearchVolume: 132000, trendPct: 94, marketSpaceIndex: 218, avgPriceRub: 1190, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'ошейник от клещей для собак', keywordCn: '宠物防蜱虫项圈', monthlySearchVolume: 110000, trendPct: 76, marketSpaceIndex: 204, avgPriceRub: 820, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'кресло туристическое складное', keywordCn: '户外折叠露营椅', monthlySearchVolume: 194000, trendPct: 82, marketSpaceIndex: 188, avgPriceRub: 2150, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарок учителю на последний звонок', keywordCn: '毕业季送老师礼物', monthlySearchVolume: 92000, trendPct: 145, marketSpaceIndex: 215, avgPriceRub: 1490, conversionRatePct: 5.6, platform: 'Wildberries' },
    ],
  },
  6: {
    trends: [
      { categoryName: '庭院支架/充气泳池', categoryNameRu: 'Каркасные и надувные бассейны', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 68, medianPriceRub: 6800, crossBorderSharePct: 18.2, returnCancelRatePct: 9.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '6–7月高温窗口，8月起逐步清仓' },
      { categoryName: '落地扇 / 便携小风扇', categoryNameRu: 'Напольные и портативные вентиляторы', platform: 'Wildberries', heatIndex: 92, momGrowthPct: 74, medianPriceRub: 2350, crossBorderSharePct: 26.4, returnCancelRatePct: 8.1, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '莫斯科及南部热浪脉冲需求' },
      { categoryName: '儿童滑板车 & 平衡车', categoryNameRu: 'Детские самокаты и беговелы', platform: 'Wildberries', heatIndex: 90, momGrowthPct: 39, medianPriceRub: 2950, crossBorderSharePct: 23.4, returnCancelRatePct: 8.7, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '6.1儿童节及超长暑假刚需' },
      { categoryName: '户外水枪 & 泡泡机', categoryNameRu: 'Водяные пистолеты и мыльные пузыри', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 82, medianPriceRub: 890, crossBorderSharePct: 32.0, returnCancelRatePct: 6.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '低退货快动销夏季玩具' },
      { categoryName: '汽车前挡遮阳伞 & 凉垫', categoryNameRu: 'Солнцезащитные шторки в авто', platform: 'Lotmi (原Ozon)', heatIndex: 87, momGrowthPct: 61, medianPriceRub: 790, crossBorderSharePct: 34.8, returnCancelRatePct: 5.9, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '轻小件跨境蓝海' },
      { categoryName: '真丝遮光眼罩 & 旅行收纳', categoryNameRu: 'Маски для сна и дорожные органайзеры', platform: 'Wildberries', heatIndex: 83, momGrowthPct: 44, medianPriceRub: 680, crossBorderSharePct: 28.5, returnCancelRatePct: 6.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '圣彼得堡白夜与暑期旅行刚需' },
    ],
    keywords: [
      { keywordRu: 'бассейн каркасный для дачи', keywordCn: '庭院支架泳池', monthlySearchVolume: 310000, trendPct: 79, marketSpaceIndex: 204, avgPriceRub: 8900, conversionRatePct: 3.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'вентилятор напольный', keywordCn: '落地电风扇', monthlySearchVolume: 195000, trendPct: 65, marketSpaceIndex: 176, avgPriceRub: 2650, conversionRatePct: 4.5, platform: 'Wildberries' },
      { keywordRu: 'самокат детский трехколесный', keywordCn: '儿童三轮滑板车', monthlySearchVolume: 184000, trendPct: 52, marketSpaceIndex: 185, avgPriceRub: 2790, conversionRatePct: 5.2, platform: 'Wildberries' },
      { keywordRu: 'водяной пистолет электрический', keywordCn: '电动连发水枪', monthlySearchVolume: 142000, trendPct: 128, marketSpaceIndex: 226, avgPriceRub: 1190, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'солнцезащитная шторка в авто', keywordCn: '汽车前挡遮阳伞', monthlySearchVolume: 156000, trendPct: 88, marketSpaceIndex: 218, avgPriceRub: 750, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'очки солнцезащитные женские', keywordCn: '女士太阳镜', monthlySearchVolume: 265000, trendPct: 58, marketSpaceIndex: 162, avgPriceRub: 1120, conversionRatePct: 4.9, platform: 'Wildberries' },
      { keywordRu: 'маска для сна шелковая', keywordCn: '真丝遮光眼罩', monthlySearchVolume: 98000, trendPct: 46, marketSpaceIndex: 209, avgPriceRub: 650, conversionRatePct: 5.8, platform: 'Wildberries' },
      { keywordRu: 'купальник женский раздельный', keywordCn: '女士分体泳衣', monthlySearchVolume: 340000, trendPct: 71, marketSpaceIndex: 148, avgPriceRub: 2150, conversionRatePct: 3.9, platform: 'Wildberries' },
    ],
  },
  7: {
    trends: [
      { categoryName: '果蔬烘干机 & 真空封口机', categoryNameRu: 'Сушилки для овощей и вакууматоры', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 64, medianPriceRub: 2950, crossBorderSharePct: 26.2, returnCancelRatePct: 7.4, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '俄家庭夏季末自制果干/腌菜蓝海' },
      { categoryName: '早鸟返校季书包 & 文具', categoryNameRu: 'Школьные рюкзаки и канцелярия', platform: 'Wildberries', heatIndex: 91, momGrowthPct: 77, medianPriceRub: 1900, crossBorderSharePct: 16.8, returnCancelRatePct: 14.2, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '7月下旬流量迅速抬头，8月达峰值' },
      { categoryName: '罐头封口机 & 腌菜玻璃密封罐', categoryNameRu: 'Закаточные машинки и крышки', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 72, medianPriceRub: 980, crossBorderSharePct: 15.4, returnCancelRatePct: 5.1, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '俄传统腌菜季高连带率消耗品' },
      { categoryName: '7.8 家庭日相框 & 定制茶具', categoryNameRu: 'Фоторамки и чайные наборы', platform: 'Wildberries', heatIndex: 84, momGrowthPct: 38, medianPriceRub: 1290, crossBorderSharePct: 20.5, returnCancelRatePct: 7.8, seasonalityTag: '过渡期·起量', competitionLevel: '低', stockAdvice: '结合洋甘菊(Ромашка)元素' },
      { categoryName: '便携制冰机 & 冰块模具', categoryNameRu: 'Льдогенераторы и формы для льда', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 55, medianPriceRub: 1450, crossBorderSharePct: 29.8, returnCancelRatePct: 6.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '7月盛夏高温持续热销' },
      { categoryName: '钓鱼渔具 & 户外防晒衣', categoryNameRu: 'Рыболовные снасти и одежда', platform: 'Lotmi (原Ozon)', heatIndex: 85, momGrowthPct: 42, medianPriceRub: 2150, crossBorderSharePct: 27.6, returnCancelRatePct: 7.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '远东与伏尔加河流域需求旺盛' },
    ],
    keywords: [
      { keywordRu: 'сушилка для овощей и фруктов', keywordCn: '果蔬烘干机', monthlySearchVolume: 176000, trendPct: 82, marketSpaceIndex: 224, avgPriceRub: 3400, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'рюкзак школьный ортопедический', keywordCn: '护脊小学生书包', monthlySearchVolume: 290000, trendPct: 124, marketSpaceIndex: 189, avgPriceRub: 2450, conversionRatePct: 5.1, platform: 'Wildberries' },
      { keywordRu: 'вакууматор для продуктов', keywordCn: '食品真空封口机', monthlySearchVolume: 164000, trendPct: 68, marketSpaceIndex: 210, avgPriceRub: 1690, conversionRatePct: 5.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'закаточная машинка для банок', keywordCn: '罐头封口机', monthlySearchVolume: 128000, trendPct: 95, marketSpaceIndex: 232, avgPriceRub: 890, conversionRatePct: 6.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'пенал школьный с наполнением', keywordCn: '带文具套装笔袋', monthlySearchVolume: 145000, trendPct: 110, marketSpaceIndex: 205, avgPriceRub: 790, conversionRatePct: 6.0, platform: 'Wildberries' },
      { keywordRu: 'тельняшка мужская', keywordCn: '男士海魂衫（海军节）', monthlySearchVolume: 86000, trendPct: 62, marketSpaceIndex: 192, avgPriceRub: 1150, conversionRatePct: 5.3, platform: 'Wildberries' },
      { keywordRu: 'льдогенератор для дома', keywordCn: '家用制冰机', monthlySearchVolume: 112000, trendPct: 78, marketSpaceIndex: 216, avgPriceRub: 7900, conversionRatePct: 3.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'набор для рыбалки', keywordCn: '钓鱼渔具套装', monthlySearchVolume: 158000, trendPct: 45, marketSpaceIndex: 186, avgPriceRub: 2490, conversionRatePct: 4.8, platform: 'Lotmi (原Ozon)' },
    ],
  },
  8: {
    trends: [
      { categoryName: '9.1 开学季校服 & 白衬衫', categoryNameRu: 'Школьная форма и блузки', platform: 'Wildberries', heatIndex: 98, momGrowthPct: 95, medianPriceRub: 2100, crossBorderSharePct: 12.5, returnCancelRatePct: 28.4, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '8月全月爆发，9月初快速回落' },
      { categoryName: '护脊小学生书包 & 笔袋', categoryNameRu: 'Школьные рюкзаки и пеналы', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 88, medianPriceRub: 2450, crossBorderSharePct: 18.4, returnCancelRatePct: 12.1, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '退货率远低于校服，利润更稳' },
      { categoryName: 'LED 护眼学习台灯 & 桌面收纳', categoryNameRu: 'Настольные лампы для школьников', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 74, medianPriceRub: 1650, crossBorderSharePct: 27.6, returnCancelRatePct: 6.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '开学桌面刚需高连带率' },
      { categoryName: '早秋防风夹克 & 冲锋衣', categoryNameRu: 'Демисезонные куртки и ветровки', platform: 'Lotmi (原Ozon)', heatIndex: 89, momGrowthPct: 46, medianPriceRub: 3400, crossBorderSharePct: 9.8, returnCancelRatePct: 39.1, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '西伯利亚与西北区8月下旬已入秋' },
      { categoryName: '采蘑菇季山地服 & 保温壶', categoryNameRu: 'Костюмы для леса и термосы', platform: 'Lotmi (原Ozon)', heatIndex: 85, momGrowthPct: 52, medianPriceRub: 2290, crossBorderSharePct: 21.4, returnCancelRatePct: 9.5, seasonalityTag: '过渡期·起量', competitionLevel: '低', stockAdvice: '俄秋季森林户外文化刚需' },
      { categoryName: '儿童校园皮鞋 & 运动鞋', categoryNameRu: 'Школьная обувь и сменка', platform: 'Wildberries', heatIndex: 93, momGrowthPct: 82, medianPriceRub: 2150, crossBorderSharePct: 11.2, returnCancelRatePct: 31.5, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '俄学校要求室内换鞋(Сменка)' },
    ],
    keywords: [
      { keywordRu: 'школьная форма для девочки', keywordCn: '女童校服', monthlySearchVolume: 410000, trendPct: 165, marketSpaceIndex: 172, avgPriceRub: 2680, conversionRatePct: 5.8, platform: 'Wildberries' },
      { keywordRu: 'рюкзак школьный для мальчика', keywordCn: '男童书包', monthlySearchVolume: 320000, trendPct: 148, marketSpaceIndex: 184, avgPriceRub: 2390, conversionRatePct: 5.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'канцелярия для школы набор', keywordCn: '开学文具大礼包', monthlySearchVolume: 265000, trendPct: 154, marketSpaceIndex: 210, avgPriceRub: 1150, conversionRatePct: 6.5, platform: 'Wildberries' },
      { keywordRu: 'настольная лампа светодиодная', keywordCn: 'LED护眼台灯', monthlySearchVolume: 198000, trendPct: 92, marketSpaceIndex: 202, avgPriceRub: 1590, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'блузка школьная для девочки', keywordCn: '女童校服白衬衫', monthlySearchVolume: 245000, trendPct: 172, marketSpaceIndex: 168, avgPriceRub: 1450, conversionRatePct: 5.9, platform: 'Wildberries' },
      { keywordRu: 'сменная обувь в школу', keywordCn: '校园室内替换鞋', monthlySearchVolume: 185000, trendPct: 140, marketSpaceIndex: 195, avgPriceRub: 1890, conversionRatePct: 5.3, platform: 'Wildberries' },
      { keywordRu: 'куртка осенняя мужская', keywordCn: '男士秋季夹克', monthlySearchVolume: 245000, trendPct: 58, marketSpaceIndex: 160, avgPriceRub: 3890, conversionRatePct: 4.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'костюм горка мужской', keywordCn: '男士户外防风山地服', monthlySearchVolume: 132000, trendPct: 49, marketSpaceIndex: 206, avgPriceRub: 3450, conversionRatePct: 4.7, platform: 'Lotmi (原Ozon)' },
    ],
  },
  9: {
    trends: [
      { categoryName: '电暖器 / 对流取暖器', categoryNameRu: 'Обогреватели конвекторные', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 79, medianPriceRub: 3150, crossBorderSharePct: 24.5, returnCancelRatePct: 8.3, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '供暖前冷空气窗口，欧规插头必备' },
      { categoryName: '家用空气加湿器', categoryNameRu: 'Увлажнители воздуха для дома', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 69, medianPriceRub: 2350, crossBorderSharePct: 28.4, returnCancelRatePct: 7.6, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '供暖季开启后贯穿全冬' },
      { categoryName: '时尚雨靴 & 自动折叠伞', categoryNameRu: 'Резиновые сапоги и зонты', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 54, medianPriceRub: 1850, crossBorderSharePct: 15.2, returnCancelRatePct: 21.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '莫斯科与圣彼得堡秋雨季刚需' },
      { categoryName: '门窗防风密封条 & 保温帘', categoryNameRu: 'Уплотнители для окон и дверей', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 62, medianPriceRub: 590, crossBorderSharePct: 33.4, returnCancelRatePct: 4.5, seasonalityTag: '过渡期·起量', competitionLevel: '低', stockAdvice: '低客单高转化家庭防寒标品' },
      { categoryName: '秋季针织衫 & 卫衣', categoryNameRu: 'Свитеры и худи осенние', platform: 'Wildberries', heatIndex: 88, momGrowthPct: 44, medianPriceRub: 2290, crossBorderSharePct: 10.8, returnCancelRatePct: 34.2, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '日常通勤换季主销品' },
      { categoryName: '保温杯 & 便携茶壶', categoryNameRu: 'Термосы и термокружки', platform: 'Lotmi (原Ozon)', heatIndex: 87, momGrowthPct: 48, medianPriceRub: 1190, crossBorderSharePct: 29.0, returnCancelRatePct: 5.4, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '秋季通勤与学生高频词' },
    ],
    keywords: [
      { keywordRu: 'увлажнитель воздуха для дома', keywordCn: '家用空气加湿器', monthlySearchVolume: 265000, trendPct: 74, marketSpaceIndex: 208, avgPriceRub: 2350, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'обогреватель конвекторный', keywordCn: '对流式电暖器', monthlySearchVolume: 215000, trendPct: 92, marketSpaceIndex: 196, avgPriceRub: 3450, conversionRatePct: 4.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'зонт складной автоматический', keywordCn: '全自动折叠晴雨伞', monthlySearchVolume: 178000, trendPct: 65, marketSpaceIndex: 189, avgPriceRub: 1120, conversionRatePct: 5.6, platform: 'Wildberries' },
      { keywordRu: 'резиновые сапоги женские', keywordCn: '女士时尚雨靴', monthlySearchVolume: 192000, trendPct: 78, marketSpaceIndex: 174, avgPriceRub: 2150, conversionRatePct: 4.5, platform: 'Wildberries' },
      { keywordRu: 'термос для чая 1 литр', keywordCn: '1升大容量保温壶', monthlySearchVolume: 158000, trendPct: 45, marketSpaceIndex: 184, avgPriceRub: 1290, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'уплотнитель для окон от сквозняков', keywordCn: '窗户防风密封条', monthlySearchVolume: 114000, trendPct: 84, marketSpaceIndex: 226, avgPriceRub: 480, conversionRatePct: 6.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'букет на 1 сентября', keywordCn: '9月1日开学花束/包装', monthlySearchVolume: 145000, trendPct: 160, marketSpaceIndex: 212, avgPriceRub: 890, conversionRatePct: 6.1, platform: 'Wildberries' },
      { keywordRu: 'худи мужское теплое', keywordCn: '男士加绒连帽卫衣', monthlySearchVolume: 230000, trendPct: 52, marketSpaceIndex: 158, avgPriceRub: 2490, conversionRatePct: 4.6, platform: 'Wildberries' },
    ],
  },
  10: {
    trends: [
      { categoryName: '冬季羽绒服 & 保暖棉服', categoryNameRu: 'Пуховики и зимние куртки', platform: 'Wildberries', heatIndex: 96, momGrowthPct: 78, medianPriceRub: 4900, crossBorderSharePct: 7.4, returnCancelRatePct: 46.8, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '10月中旬前入仓抢占11.11预热' },
      { categoryName: '冬季胎防滑链 & 除雪刷', categoryNameRu: 'Зимние автоаксессуары и щетки', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 68, medianPriceRub: 1680, crossBorderSharePct: 28.0, returnCancelRatePct: 6.2, seasonalityTag: '过渡期·起量', competitionLevel: '低', stockAdvice: '初雪降临前脉冲下单，低退货蓝海' },
      { categoryName: '防滑雪地靴 & 冬季皮靴', categoryNameRu: 'Зимние ботинки и угги', platform: 'Wildberries', heatIndex: 94, momGrowthPct: 72, medianPriceRub: 3650, crossBorderSharePct: 8.9, returnCancelRatePct: 41.2, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '注意真皮/加绒卖点描述' },
      { categoryName: '10.5 教师节茶叶/保温杯礼盒', categoryNameRu: 'Подарки на День учителя', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 95, medianPriceRub: 1290, crossBorderSharePct: 18.5, returnCancelRatePct: 5.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '10月上旬高转化礼赠节点' },
      { categoryName: '羊绒围巾 & 触屏保暖手套', categoryNameRu: 'Шарфы и сенсорные перчатки', platform: 'Wildberries', heatIndex: 87, momGrowthPct: 61, medianPriceRub: 950, crossBorderSharePct: 24.6, returnCancelRatePct: 11.4, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '均码低退货率冬日配饰' },
      { categoryName: '万圣节派对服饰 & 南瓜灯', categoryNameRu: 'Костюмы и декор на Хэллоуин', platform: 'Lotmi (原Ozon)', heatIndex: 82, momGrowthPct: 110, medianPriceRub: 1150, crossBorderSharePct: 31.2, returnCancelRatePct: 12.8, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '一二线城市年轻群体派对消费' },
    ],
    keywords: [
      { keywordRu: 'пуховик женский зимний', keywordCn: '女士冬季羽绒服', monthlySearchVolume: 520000, trendPct: 138, marketSpaceIndex: 155, avgPriceRub: 6400, conversionRatePct: 3.9, platform: 'Wildberries' },
      { keywordRu: 'обогреватель для дома', keywordCn: '家用取暖器', monthlySearchVolume: 240000, trendPct: 86, marketSpaceIndex: 195, avgPriceRub: 3150, conversionRatePct: 4.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'щетка для снега автомобильная', keywordCn: '汽车除雪刷/冰铲', monthlySearchVolume: 186000, trendPct: 124, marketSpaceIndex: 228, avgPriceRub: 790, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарок учителю на день учителя', keywordCn: '10.5教师节礼物', monthlySearchVolume: 210000, trendPct: 195, marketSpaceIndex: 222, avgPriceRub: 1350, conversionRatePct: 6.1, platform: 'Wildberries' },
      { keywordRu: 'угги женские зимние', keywordCn: '女士冬季雪地靴', monthlySearchVolume: 295000, trendPct: 112, marketSpaceIndex: 168, avgPriceRub: 3450, conversionRatePct: 4.4, platform: 'Wildberries' },
      { keywordRu: 'цепи противоскольжения на колеса', keywordCn: '汽车轮胎防滑链', monthlySearchVolume: 112000, trendPct: 98, marketSpaceIndex: 234, avgPriceRub: 2150, conversionRatePct: 5.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'перчатки зимние сенсорные', keywordCn: '冬季触屏保暖手套', monthlySearchVolume: 148000, trendPct: 84, marketSpaceIndex: 204, avgPriceRub: 690, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'костюм на хэллоуин', keywordCn: '万圣节派对服装', monthlySearchVolume: 124000, trendPct: 165, marketSpaceIndex: 215, avgPriceRub: 1590, conversionRatePct: 5.5, platform: 'Wildberries' },
    ],
  },
  11: {
    trends: [
      { categoryName: '11.11 & 黑五 3C小家电/家居', categoryNameRu: 'Электроника и товары для дома', platform: 'Lotmi (原Ozon)', heatIndex: 99, momGrowthPct: 92, medianPriceRub: 3400, crossBorderSharePct: 19.6, returnCancelRatePct: 9.5, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '全年流量峰值，严控断货与ROI' },
      { categoryName: '新年圣诞树 / LED彩灯', categoryNameRu: 'Елки и новогодние гирлянды', platform: 'Wildberries', heatIndex: 96, momGrowthPct: 145, medianPriceRub: 1350, crossBorderSharePct: 31.2, returnCancelRatePct: 5.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '11月下旬流量急剧起量，衔接12月' },
      { categoryName: '母亲节颈肩按摩仪 & 丝巾礼盒', categoryNameRu: 'Массажеры и подарки на День матери', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 78, medianPriceRub: 1950, crossBorderSharePct: 24.0, returnCancelRatePct: 6.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '11月底俄母亲节温情礼赠高峰' },
      { categoryName: '加绒打底裤 & 羊绒保暖袜', categoryNameRu: 'Утепленные леггинсы и шерстяные носки', platform: 'Wildberries', heatIndex: 93, momGrowthPct: 64, medianPriceRub: 890, crossBorderSharePct: 21.5, returnCancelRatePct: 12.1, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '黑五高复购凑单标品' },
      { categoryName: '无线吸尘器 & 扫地机器人', categoryNameRu: 'Беспроводные пылесосы и роботы', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 84, medianPriceRub: 8900, crossBorderSharePct: 28.4, returnCancelRatePct: 7.8, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '黑五高客单补贴重点类目' },
      { categoryName: '窗户瀑布LED灯串 & 投影灯', categoryNameRu: 'Гирлянды штора и проекторы', platform: 'Wildberries', heatIndex: 94, momGrowthPct: 162, medianPriceRub: 750, crossBorderSharePct: 38.5, returnCancelRatePct: 5.2, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '俄罗斯家庭冬季窗台装饰刚需' },
    ],
    keywords: [
      { keywordRu: 'гирлянда на елку', keywordCn: '圣诞树LED灯串', monthlySearchVolume: 480000, trendPct: 240, marketSpaceIndex: 238, avgPriceRub: 890, conversionRatePct: 7.2, platform: 'Wildberries' },
      { keywordRu: 'распродажа 11.11 озон', keywordCn: 'Ozon双十一大促', monthlySearchVolume: 350000, trendPct: 310, marketSpaceIndex: 210, avgPriceRub: 2950, conversionRatePct: 5.6, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'гирлянда штора на окно', keywordCn: '窗户瀑布LED灯串', monthlySearchVolume: 390000, trendPct: 225, marketSpaceIndex: 242, avgPriceRub: 720, conversionRatePct: 7.5, platform: 'Wildberries' },
      { keywordRu: 'подарок маме на день матери', keywordCn: '母亲节送妈妈礼物', monthlySearchVolume: 265000, trendPct: 188, marketSpaceIndex: 228, avgPriceRub: 1750, conversionRatePct: 6.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'елка искусственная литая', keywordCn: '仿真PE圣诞冷杉树', monthlySearchVolume: 310000, trendPct: 195, marketSpaceIndex: 198, avgPriceRub: 6800, conversionRatePct: 4.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'беспроводной пылесос', keywordCn: '无线手持吸尘器', monthlySearchVolume: 280000, trendPct: 94, marketSpaceIndex: 176, avgPriceRub: 9200, conversionRatePct: 4.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'термобелье женское теплое', keywordCn: '女士冬季保暖内衣', monthlySearchVolume: 240000, trendPct: 88, marketSpaceIndex: 164, avgPriceRub: 1650, conversionRatePct: 5.5, platform: 'Wildberries' },
      { keywordRu: 'массажер для шеи и спины', keywordCn: '颈肩背部按摩仪', monthlySearchVolume: 185000, trendPct: 76, marketSpaceIndex: 205, avgPriceRub: 2190, conversionRatePct: 5.2, platform: 'Wildberries' },
    ],
  },
  12: {
    trends: [
      { categoryName: '新年礼盒 / 派对装饰用品', categoryNameRu: 'Новогодние подарки и декор', platform: 'Wildberries', heatIndex: 99, momGrowthPct: 68, medianPriceRub: 1550, crossBorderSharePct: 25.4, returnCancelRatePct: 6.1, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '12月20日前为最后有效送礼转化期' },
      { categoryName: '严寒老人服饰 & 圣诞球挂件', categoryNameRu: 'Елочные игрушки и костюмы', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 82, medianPriceRub: 1120, crossBorderSharePct: 31.8, returnCancelRatePct: 6.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '12月上旬最后装饰冲刺' },
      { categoryName: '滑雪护目镜 / 保暖面罩', categoryNameRu: 'Горнолыжная экипировка', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 44, medianPriceRub: 1790, crossBorderSharePct: 27.8, returnCancelRatePct: 11.3, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '覆盖1月新年8天长假户外滑雪' },
      { categoryName: '女士年会派对晚礼服', categoryNameRu: 'Вечерние платья на корпоратив', platform: 'Wildberries', heatIndex: 94, momGrowthPct: 92, medianPriceRub: 3450, crossBorderSharePct: 11.2, returnCancelRatePct: 38.5, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '公司年会(Корпоратив)核心服饰' },
      { categoryName: '新年礼品袋 & 包装丝带礼盒', categoryNameRu: 'Упаковка для новогодних подарков', platform: 'Wildberries', heatIndex: 91, momGrowthPct: 115, medianPriceRub: 490, crossBorderSharePct: 35.0, returnCancelRatePct: 3.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '极低退货率超高动销辅料' },
      { categoryName: '儿童积木 & 电动遥控玩具', categoryNameRu: 'Детские конструкторы и игрушки', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 74, medianPriceRub: 2150, crossBorderSharePct: 24.6, returnCancelRatePct: 6.5, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '圣诞树下儿童礼物刚需' },
    ],
    keywords: [
      { keywordRu: 'подарок на новый год', keywordCn: '新年礼物', monthlySearchVolume: 690000, trendPct: 195, marketSpaceIndex: 245, avgPriceRub: 1680, conversionRatePct: 6.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'платье на новый год женское', keywordCn: '女士新年派对连衣裙', monthlySearchVolume: 420000, trendPct: 165, marketSpaceIndex: 178, avgPriceRub: 3650, conversionRatePct: 4.6, platform: 'Wildberries' },
      { keywordRu: 'игрушки на елку набор', keywordCn: '圣诞树装饰球套装', monthlySearchVolume: 340000, trendPct: 145, marketSpaceIndex: 224, avgPriceRub: 980, conversionRatePct: 6.8, platform: 'Wildberries' },
      { keywordRu: 'подарки коллегам на новый год', keywordCn: '新年送同事伴手礼', monthlySearchVolume: 260000, trendPct: 210, marketSpaceIndex: 236, avgPriceRub: 690, conversionRatePct: 7.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'упаковка для подарков новогодняя', keywordCn: '新年礼品包装盒/袋', monthlySearchVolume: 225000, trendPct: 185, marketSpaceIndex: 248, avgPriceRub: 420, conversionRatePct: 7.9, platform: 'Wildberries' },
      { keywordRu: 'костюм деда мороза', keywordCn: '严寒老人演出服', monthlySearchVolume: 148000, trendPct: 220, marketSpaceIndex: 212, avgPriceRub: 2490, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'термокружка с гравировкой', keywordCn: '定制保温杯', monthlySearchVolume: 145000, trendPct: 62, marketSpaceIndex: 188, avgPriceRub: 1150, conversionRatePct: 5.4, platform: 'Wildberries' },
      { keywordRu: 'конструктор для мальчика подарок', keywordCn: '男童新年积木礼物', monthlySearchVolume: 210000, trendPct: 132, marketSpaceIndex: 195, avgPriceRub: 2250, conversionRatePct: 5.7, platform: 'Lotmi (原Ozon)' },
    ],
  },
};

export function getSeasonalTrendsAndKeywords(month: number): {
  trends: CategoryTrendMetric[];
  keywords: KeywordInsight[];
} {
  const core = MONTHLY_CORE[month] || MONTHLY_CORE[1];
  // 合并当月核心（6类目+8词）与常青高需求（8类目+10词）=> 每月稳定 14 个热卖类目 & 18 个俄语热搜词
  return {
    trends: [...core.trends, ...EVERGREEN_CATEGORIES],
    keywords: [...core.keywords, ...EVERGREEN_KEYWORDS],
  };
}
