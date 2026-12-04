import type { DataSourceTag, DetailDrawerItem, LotmiCountryId } from '@/types';
import type { CategoryTrendMetric, KeywordInsight } from '@/types/marketData';
import { getCountryDifferentiatedMarketData } from '@/data/countryMarketProfiles';
import { LOTMI_COUNTRIES } from '@/data/lotmiCountriesData';

export interface LinkedRecommendationRankings {
  clusterName: string;
  targetMonth: number;
  isForecast: boolean;
  dataSources: DataSourceTag[];
  /** 推荐类目专属细分品类榜 (6-8条) */
  recommendedCategories: CategoryTrendMetric[];
  /** 推荐类目专属热搜词榜 (8-12条) */
  recommendedKeywords: KeywordInsight[];
  /** 当月/目标月通用大盘榜 */
  generalCategories: CategoryTrendMetric[];
  generalKeywords: KeywordInsight[];
}

interface NicheCluster {
  id: string;
  name: string;
  match: RegExp;
  categories: Omit<CategoryTrendMetric, 'source'>[];
  keywords: Omit<KeywordInsight, 'source'>[];
}

const NICHE_CLUSTERS: NicheCluster[] = [
  {
    id: 'mens-gift-223',
    name: '2.23 男士节礼赠与实用工具类目',
    match: /2\.23|男士|祖国保卫者|剃须|工具|皮带|23 февраля/i,
    categories: [
      { categoryName: '男士电动剃须刀 & 理容礼盒', categoryNameRu: 'Электробритвы и наборы для бритья', platform: 'Lotmi (原Ozon)', heatIndex: 97, momGrowthPct: 86, medianPriceRub: 2490, crossBorderSharePct: 34.2, returnCancelRatePct: 6.1, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '配俄语礼盒与备用刀头转化率最高' },
      { categoryName: '车载手提箱工具套装 (46-108件)', categoryNameRu: 'Наборы инструментов для авто в кейсе', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 74, medianPriceRub: 3290, crossBorderSharePct: 28.6, returnCancelRatePct: 5.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '硬核实用送礼首选，低退货' },
      { categoryName: '定制保温杯 & 不锈钢户外酒壶礼盒', categoryNameRu: 'Подарочные термокружки и фляжки', platform: 'Wildberries', heatIndex: 91, momGrowthPct: 68, medianPriceRub: 1290, crossBorderSharePct: 36.5, returnCancelRatePct: 4.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '适合公司团购与学生送父兄' },
      { categoryName: '战术腰带 / 真皮钱包礼盒', categoryNameRu: 'Тактические ремни и кожаные кошельки', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 58, medianPriceRub: 1550, crossBorderSharePct: 22.4, returnCancelRatePct: 9.2, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '黑色/深棕礼盒装最稳妥' },
      { categoryName: '多功能军刀钳 & 强光手电', categoryNameRu: 'Мультитулы и тактические фонари', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 63, medianPriceRub: 1420, crossBorderSharePct: 41.0, returnCancelRatePct: 5.1, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '跨境直发优势极强，重量轻' },
      { categoryName: '男士无线充三合一桌面支架', categoryNameRu: 'Беспроводные зарядные станции 3 в 1', platform: 'Lotmi (原Ozon)', heatIndex: 86, momGrowthPct: 52, medianPriceRub: 2150, crossBorderSharePct: 45.2, returnCancelRatePct: 7.3, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '一二线城市年轻男性高客单热选' },
    ],
    keywords: [
      { keywordRu: 'подарок мужчине на 23 февраля', keywordCn: '2.23男士节礼物', monthlySearchVolume: 380000, trendPct: 185, marketSpaceIndex: 230, avgPriceRub: 1950, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарочный набор для мужчины', keywordCn: '男士礼品套装', monthlySearchVolume: 295000, trendPct: 142, marketSpaceIndex: 218, avgPriceRub: 2100, conversionRatePct: 6.1, platform: 'Wildberries' },
      { keywordRu: 'набор инструментов в чемодане для авто', keywordCn: '车载手提箱工具套装', monthlySearchVolume: 158000, trendPct: 78, marketSpaceIndex: 195, avgPriceRub: 3400, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'электробритва мужская с триммером', keywordCn: '带修剪器男士电动剃须刀', monthlySearchVolume: 214000, trendPct: 84, marketSpaceIndex: 182, avgPriceRub: 2650, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'мультитул тактический подарочный', keywordCn: '礼盒战术多功能钳', monthlySearchVolume: 118000, trendPct: 92, marketSpaceIndex: 224, avgPriceRub: 1490, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарок папе на 23 февраля', keywordCn: '2.23送爸爸礼物', monthlySearchVolume: 142000, trendPct: 160, marketSpaceIndex: 222, avgPriceRub: 1780, conversionRatePct: 6.2, platform: 'Wildberries' },
      { keywordRu: 'термокружка мужская в машину', keywordCn: '车载男士保温杯', monthlySearchVolume: 134000, trendPct: 68, marketSpaceIndex: 204, avgPriceRub: 1180, conversionRatePct: 5.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'кошелек мужской натуральная кожа', keywordCn: '男士真皮钱包', monthlySearchVolume: 176000, trendPct: 55, marketSpaceIndex: 168, avgPriceRub: 1590, conversionRatePct: 5.1, platform: 'Wildberries' },
      { keywordRu: 'фонарик светодиодный мощный', keywordCn: '强光LED战术手电', monthlySearchVolume: 126000, trendPct: 49, marketSpaceIndex: 212, avgPriceRub: 990, conversionRatePct: 6.0, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарок коллеге мужчине', keywordCn: '送男同事礼物', monthlySearchVolume: 112000, trendPct: 135, marketSpaceIndex: 236, avgPriceRub: 890, conversionRatePct: 6.8, platform: 'Wildberries' },
    ],
  },
  {
    id: 'womens-gift-38',
    name: '3.8 妇女节 / 母亲节女性礼赠与个护类目',
    match: /3\.8|妇女节|母亲节|美妆|首饰|香薰|丝巾|按摩|8 марта|День матери/i,
    categories: [
      { categoryName: '多合一卷发造型器 & 负离子吹风机', categoryNameRu: 'Стайлеры и фены для волос', platform: 'Lotmi (原Ozon)', heatIndex: 97, momGrowthPct: 82, medianPriceRub: 3250, crossBorderSharePct: 33.4, returnCancelRatePct: 8.2, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '欧规插头220V + 礼盒装高转化' },
      { categoryName: '多层绒布首饰收纳盒', categoryNameRu: 'Шкатулки для украшений', platform: 'Wildberries', heatIndex: 95, momGrowthPct: 76, medianPriceRub: 1450, crossBorderSharePct: 29.8, returnCancelRatePct: 6.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '柔粉/墨绿/奶白最畅销，低退货' },
      { categoryName: '颈肩背部热敷按摩仪', categoryNameRu: 'Массажеры для шеи и спины', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 71, medianPriceRub: 2190, crossBorderSharePct: 37.5, returnCancelRatePct: 7.1, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '母亲节与妇女节送长辈刚需' },
      { categoryName: '无火藤条香薰 & 大豆香薰蜡烛礼盒', categoryNameRu: 'Аромадиффузоры и подарочные свечи', platform: 'Wildberries', heatIndex: 92, momGrowthPct: 88, medianPriceRub: 1150, crossBorderSharePct: 24.0, returnCancelRatePct: 5.5, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '配俄语贺卡与防震包装' },
      { categoryName: 'LED 化妆镜（带放大与补光）', categoryNameRu: 'Косметические зеркала с подсветкой', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 64, medianPriceRub: 1580, crossBorderSharePct: 35.2, returnCancelRatePct: 7.9, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '加强泡沫防护防运输破损' },
      { categoryName: '真丝/羊绒披肩丝巾礼盒', categoryNameRu: 'Палантины и шелковые платки в коробке', platform: 'Wildberries', heatIndex: 88, momGrowthPct: 59, medianPriceRub: 1390, crossBorderSharePct: 21.6, returnCancelRatePct: 9.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '均码无尺码退货烦恼' },
    ],
    keywords: [
      { keywordRu: 'подарок женщине на 8 марта', keywordCn: '3.8女性礼物', monthlySearchVolume: 460000, trendPct: 210, marketSpaceIndex: 215, avgPriceRub: 1820, conversionRatePct: 6.8, platform: 'Wildberries' },
      { keywordRu: 'подарок маме на день матери', keywordCn: '母亲节送妈妈礼物', monthlySearchVolume: 265000, trendPct: 188, marketSpaceIndex: 228, avgPriceRub: 1750, conversionRatePct: 6.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'стайлер для волос 5 в 1', keywordCn: '5合1卷发造型器', monthlySearchVolume: 230000, trendPct: 96, marketSpaceIndex: 194, avgPriceRub: 3450, conversionRatePct: 5.2, platform: 'Wildberries' },
      { keywordRu: 'шкатулка для украшений большая', keywordCn: '大容量首饰收纳盒', monthlySearchVolume: 168000, trendPct: 76, marketSpaceIndex: 198, avgPriceRub: 1450, conversionRatePct: 5.8, platform: 'Wildberries' },
      { keywordRu: 'массажер для шеи и спины с подогревом', keywordCn: '热敷颈肩背部按摩仪', monthlySearchVolume: 185000, trendPct: 82, marketSpaceIndex: 205, avgPriceRub: 2190, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'зеркало косметическое с подсветкой', keywordCn: '带补光LED化妆镜', monthlySearchVolume: 192000, trendPct: 64, marketSpaceIndex: 186, avgPriceRub: 1590, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'аромадиффузор для дома подарочный', keywordCn: '礼盒装家用香薰扩香瓶', monthlySearchVolume: 154000, trendPct: 88, marketSpaceIndex: 184, avgPriceRub: 1090, conversionRatePct: 5.7, platform: 'Wildberries' },
      { keywordRu: 'бьюти бокс для девушки', keywordCn: '女生美妆盲盒/礼盒', monthlySearchVolume: 210000, trendPct: 112, marketSpaceIndex: 212, avgPriceRub: 1890, conversionRatePct: 6.1, platform: 'Wildberries' },
      { keywordRu: 'палантин женский кашемировый', keywordCn: '女士羊绒披肩围巾', monthlySearchVolume: 148000, trendPct: 58, marketSpaceIndex: 176, avgPriceRub: 1350, conversionRatePct: 5.4, platform: 'Wildberries' },
      { keywordRu: 'фен щетка для укладки волос', keywordCn: '热风造型梳吹风机', monthlySearchVolume: 164000, trendPct: 72, marketSpaceIndex: 190, avgPriceRub: 2290, conversionRatePct: 5.0, platform: 'Lotmi (原Ozon)' },
    ],
  },
  {
    id: 'newyear-xmas-promo',
    name: '新年 / 圣诞装饰 & 11.11/黑五大促核心类目',
    match: /新年|圣诞|灯串|11\.11|黑五|派对|严寒老人|Новый год|гирлянда|елка/i,
    categories: [
      { categoryName: '窗户瀑布 LED 灯串 (3x2m / 3x3m)', categoryNameRu: 'Гирлянда штора на окно', platform: 'Wildberries', heatIndex: 99, momGrowthPct: 220, medianPriceRub: 750, crossBorderSharePct: 44.5, returnCancelRatePct: 4.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '暖白光+遥控器最爆，GLS直发绝配' },
      { categoryName: '圣诞树彩灯 & 氛围投影夜灯', categoryNameRu: 'Гирлянды на елку и проекторы', platform: 'Lotmi (原Ozon)', heatIndex: 97, momGrowthPct: 185, medianPriceRub: 920, crossBorderSharePct: 41.2, returnCancelRatePct: 5.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '11月中旬起量，欧规220V必备' },
      { categoryName: '圣诞树装饰球套装 & 树顶星', categoryNameRu: 'Наборы елочных игрушек', platform: 'Wildberries', heatIndex: 94, momGrowthPct: 156, medianPriceRub: 980, crossBorderSharePct: 33.8, returnCancelRatePct: 5.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '防摔塑料电镀款退货率低于玻璃款' },
      { categoryName: '新年礼品袋 / 包装盒 / 丝带套装', categoryNameRu: 'Новогодняя подарочная упаковка', platform: 'Wildberries', heatIndex: 93, momGrowthPct: 174, medianPriceRub: 460, crossBorderSharePct: 38.0, returnCancelRatePct: 3.6, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '超轻高复购耗材，多件装毛利高' },
      { categoryName: '桌面迷你圣诞树 & 严寒老人摆件', categoryNameRu: 'Настольные елки и фигурки Деда Мороза', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 142, medianPriceRub: 1180, crossBorderSharePct: 36.4, returnCancelRatePct: 6.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '办公桌与小户型装饰刚需' },
      { categoryName: '无线手持吸尘器 & 厨房小家电', categoryNameRu: 'Беспроводные пылесосы и техника для кухни', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 92, medianPriceRub: 6800, crossBorderSharePct: 29.4, returnCancelRatePct: 7.8, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '11.11与黑五高客单主力补贴类目' },
    ],
    keywords: [
      { keywordRu: 'гирлянда штора на окно 3х3', keywordCn: '3x3米窗户瀑布LED灯串', monthlySearchVolume: 480000, trendPct: 245, marketSpaceIndex: 242, avgPriceRub: 750, conversionRatePct: 7.5, platform: 'Wildberries' },
      { keywordRu: 'подарок на новый год', keywordCn: '新年礼物', monthlySearchVolume: 690000, trendPct: 195, marketSpaceIndex: 245, avgPriceRub: 1680, conversionRatePct: 6.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'гирлянда роса на елку', keywordCn: '圣诞树铜线露珠灯串', monthlySearchVolume: 360000, trendPct: 280, marketSpaceIndex: 254, avgPriceRub: 690, conversionRatePct: 7.8, platform: 'Wildberries' },
      { keywordRu: 'игрушки на елку набор', keywordCn: '圣诞树装饰球套装', monthlySearchVolume: 340000, trendPct: 145, marketSpaceIndex: 224, avgPriceRub: 980, conversionRatePct: 6.8, platform: 'Wildberries' },
      { keywordRu: 'упаковка для подарков новогодняя', keywordCn: '新年礼品包装盒/袋', monthlySearchVolume: 225000, trendPct: 185, marketSpaceIndex: 248, avgPriceRub: 420, conversionRatePct: 7.9, platform: 'Wildberries' },
      { keywordRu: 'подарки коллегам на новый год', keywordCn: '新年送同事伴手礼', monthlySearchVolume: 260000, trendPct: 210, marketSpaceIndex: 236, avgPriceRub: 690, conversionRatePct: 7.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'елка искусственная литая', keywordCn: '仿真PE冷杉圣诞树', monthlySearchVolume: 310000, trendPct: 195, marketSpaceIndex: 198, avgPriceRub: 6800, conversionRatePct: 4.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'костюм деда мороза и снегурочки', keywordCn: '严寒老人与雪姑娘服装', monthlySearchVolume: 148000, trendPct: 220, marketSpaceIndex: 212, avgPriceRub: 2490, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'новогодний декор для дома', keywordCn: '新年家居氛围装饰', monthlySearchVolume: 245000, trendPct: 168, marketSpaceIndex: 216, avgPriceRub: 1120, conversionRatePct: 6.2, platform: 'Wildberries' },
      { keywordRu: 'адвент календарь новогодний', keywordCn: '新年倒数盲盒日历', monthlySearchVolume: 195000, trendPct: 230, marketSpaceIndex: 228, avgPriceRub: 1590, conversionRatePct: 6.5, platform: 'Wildberries' },
    ],
  },
  {
    id: 'winter-ski-auto',
    name: '极寒保暖 / 冰雪户外 & 冬季汽配类目',
    match: /极寒|滑雪|保暖|羽绒|雪地靴|汽配|防滑|除雪|桌游|取暖|加湿|白月节/i,
    categories: [
      { categoryName: '汽车应急启动电源 (Jump Starter)', categoryNameRu: 'Пусковые устройства для авто', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 68, medianPriceRub: 3450, crossBorderSharePct: 42.8, returnCancelRatePct: 6.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '俄/哈/蒙三地极寒(-35°C)刚需爆品' },
      { categoryName: '滑雪护目镜 & 抓绒防风面罩', categoryNameRu: 'Горнолыжные очки и балаклавы', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 54, medianPriceRub: 1580, crossBorderSharePct: 36.4, returnCancelRatePct: 8.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '防雾双层镜片+磁吸款溢价高' },
      { categoryName: '电热保暖鞋垫 & USB充电暖手宝', categoryNameRu: 'Стельки с подогревом и грелки', platform: 'Wildberries', heatIndex: 92, momGrowthPct: 76, medianPriceRub: 980, crossBorderSharePct: 39.2, returnCancelRatePct: 6.4, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '轻小件GLS直发利润率高' },
      { categoryName: '电热干鞋器 & 鞋子防滑冰爪', categoryNameRu: 'Сушилки для обуви и ледоходы', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 58, medianPriceRub: 760, crossBorderSharePct: 35.0, returnCancelRatePct: 5.5, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '雨雪融冰期全境刚需' },
      { categoryName: '家用超声波加湿器 & 暖风机', categoryNameRu: 'Увлажнители воздуха и обогреватели', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 64, medianPriceRub: 2450, crossBorderSharePct: 31.6, returnCancelRatePct: 7.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '欧亚供暖季长达6-7个月，复购强' },
      { categoryName: '冬季汽车除雪刷 & 轮胎防滑链', categoryNameRu: 'Щетки от снега и цепи противоскольжения', platform: 'Lotmi (原Ozon)', heatIndex: 89, momGrowthPct: 62, medianPriceRub: 1290, crossBorderSharePct: 32.5, returnCancelRatePct: 5.9, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '初雪与寒潮前脉冲式大卖' },
    ],
    keywords: [
      { keywordRu: 'пусковое устройство для авто', keywordCn: '汽车应急启动搭电宝', monthlySearchVolume: 142000, trendPct: 62, marketSpaceIndex: 196, avgPriceRub: 3250, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'балаклава зимняя флисовая', keywordCn: '冬季抓绒防风面罩', monthlySearchVolume: 168000, trendPct: 74, marketSpaceIndex: 214, avgPriceRub: 680, conversionRatePct: 6.3, platform: 'Wildberries' },
      { keywordRu: 'стельки с подогревом', keywordCn: '电热保暖鞋垫', monthlySearchVolume: 124000, trendPct: 88, marketSpaceIndex: 228, avgPriceRub: 1150, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'сушилка для обуви электрическая', keywordCn: '电热干鞋器', monthlySearchVolume: 156000, trendPct: 52, marketSpaceIndex: 214, avgPriceRub: 840, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'очки горнолыжные со сменными линзами', keywordCn: '可换镜片滑雪护目镜', monthlySearchVolume: 112000, trendPct: 65, marketSpaceIndex: 202, avgPriceRub: 1950, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'увлажнитель воздуха для дома', keywordCn: '家用空气加湿器', monthlySearchVolume: 265000, trendPct: 74, marketSpaceIndex: 208, avgPriceRub: 2350, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'щетка для снега автомобильная телескопическая', keywordCn: '伸缩汽车除雪刷', monthlySearchVolume: 186000, trendPct: 124, marketSpaceIndex: 228, avgPriceRub: 790, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'ледоходы на обувь 10 шипов', keywordCn: '10钉鞋子防滑冰爪', monthlySearchVolume: 112000, trendPct: 68, marketSpaceIndex: 228, avgPriceRub: 520, conversionRatePct: 6.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'термобелье зимнее до -30', keywordCn: '零下30度极寒保暖内衣', monthlySearchVolume: 210000, trendPct: 48, marketSpaceIndex: 162, avgPriceRub: 1750, conversionRatePct: 5.4, platform: 'Wildberries' },
      { keywordRu: 'грелка для рук электрическая', keywordCn: 'USB充电暖手宝', monthlySearchVolume: 96000, trendPct: 79, marketSpaceIndex: 220, avgPriceRub: 950, conversionRatePct: 6.0, platform: 'Wildberries' },
    ],
  },
  {
    id: 'outdoor-dacha-summer',
    name: '达恰园艺 / 户外烧烤露营 & 夏季消暑类目',
    match: /园艺|达恰|烧烤|露营|泳池|防晒|灭蚊|风扇|洗车|那达慕|Dacha|Шашлык/i,
    categories: [
      { categoryName: '不锈钢折叠烧烤架 & 烤肉工具箱', categoryNameRu: 'Мангалы и наборы для шашлыка', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 94, medianPriceRub: 2650, crossBorderSharePct: 24.5, returnCancelRatePct: 6.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '俄/哈/蒙5–7月户外烧烤刚需' },
      { categoryName: '便携高压洗车水枪 (锂电无线)', categoryNameRu: 'Аккумуляторные мойки высокого давления', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 78, medianPriceRub: 3450, crossBorderSharePct: 38.2, returnCancelRatePct: 7.4, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '无线锂电款跨境直发爆款' },
      { categoryName: '太阳能庭院草坪灯 & 灭蚊灯', categoryNameRu: 'Садовые фонари и лампы от комаров', platform: 'Wildberries', heatIndex: 92, momGrowthPct: 86, medianPriceRub: 1120, crossBorderSharePct: 39.4, returnCancelRatePct: 5.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '郊区别墅(Дача)高复购多件装' },
      { categoryName: '户外露营折叠椅 & 防水野餐垫', categoryNameRu: 'Складные кресла и пледы для пикника', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 72, medianPriceRub: 1890, crossBorderSharePct: 26.8, returnCancelRatePct: 7.1, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '5.1/5.9长假及蒙古那达慕刚需' },
      { categoryName: '汽车前挡遮阳伞 & 便携小风扇', categoryNameRu: 'Шторки в авто и портативные вентиляторы', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 82, medianPriceRub: 890, crossBorderSharePct: 41.5, returnCancelRatePct: 5.6, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '乌兹别克/土库曼等炎热国4月即起量' },
      { categoryName: '园艺修枝剪 / 伸缩浇水软管', categoryNameRu: 'Секаторы и поливочные шланги', platform: 'Lotmi (原Ozon)', heatIndex: 89, momGrowthPct: 68, medianPriceRub: 1150, crossBorderSharePct: 34.0, returnCancelRatePct: 6.2, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '4–6月春耕高转化标品' },
    ],
    keywords: [
      { keywordRu: 'мангал раскладной для шашлыка', keywordCn: '折叠烤肉架', monthlySearchVolume: 230000, trendPct: 112, marketSpaceIndex: 212, avgPriceRub: 2450, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'мойка высокого давления аккумуляторная', keywordCn: '无线锂电高压洗车枪', monthlySearchVolume: 182000, trendPct: 84, marketSpaceIndex: 215, avgPriceRub: 3650, conversionRatePct: 4.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'палатка туристическая автоматическая', keywordCn: '全自动速开露营帐篷', monthlySearchVolume: 168000, trendPct: 92, marketSpaceIndex: 198, avgPriceRub: 4600, conversionRatePct: 4.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'лампа от комаров уличная', keywordCn: '户外庭院灭蚊灯', monthlySearchVolume: 118000, trendPct: 96, marketSpaceIndex: 204, avgPriceRub: 1180, conversionRatePct: 5.2, platform: 'Wildberries' },
      { keywordRu: 'солнцезащитная шторка зонт в авто', keywordCn: '汽车前挡伞式遮阳挡', monthlySearchVolume: 156000, trendPct: 88, marketSpaceIndex: 218, avgPriceRub: 750, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'шланг поливочный 30 метров', keywordCn: '30米伸缩园艺浇水管', monthlySearchVolume: 118000, trendPct: 85, marketSpaceIndex: 220, avgPriceRub: 1350, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'плед для пикника водонепроницаемый', keywordCn: '防水加厚野餐垫', monthlySearchVolume: 132000, trendPct: 94, marketSpaceIndex: 218, avgPriceRub: 1190, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'секатор садовый аккумуляторный', keywordCn: '电动园艺修枝剪', monthlySearchVolume: 136000, trendPct: 108, marketSpaceIndex: 226, avgPriceRub: 2950, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'вентилятор портативный ручной', keywordCn: '便携充电小风扇', monthlySearchVolume: 145000, trendPct: 92, marketSpaceIndex: 210, avgPriceRub: 790, conversionRatePct: 6.1, platform: 'Wildberries' },
      { keywordRu: 'фонарь садовый на солнечной батарее', keywordCn: '太阳能庭院草坪灯', monthlySearchVolume: 124000, trendPct: 78, marketSpaceIndex: 214, avgPriceRub: 990, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
    ],
  },
  {
    id: 'back-to-school',
    name: '9.1 开学季 / 书包文具与学习桌面类目',
    match: /开学|书包|校服|文具|台灯|知识节|毕业|Школ|рюкзак/i,
    categories: [
      { categoryName: '小学生护脊减负书包 (带反光条)', categoryNameRu: 'Рюкзаки школьные ортопедические', platform: 'Wildberries', heatIndex: 98, momGrowthPct: 145, medianPriceRub: 2450, crossBorderSharePct: 24.8, returnCancelRatePct: 11.4, seasonalityTag: '旺季·强季节', competitionLevel: '高', stockAdvice: '独联体10国统一9月1日开学，全区通用' },
      { categoryName: '大容量创意笔袋 & 文具礼盒套装', categoryNameRu: 'Пеналы и наборы канцелярии', platform: 'Wildberries', heatIndex: 95, momGrowthPct: 132, medianPriceRub: 890, crossBorderSharePct: 36.2, returnCancelRatePct: 5.2, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '极低退货率，GLS直发利润可观' },
      { categoryName: 'LED 护眼折叠学习台灯 (带时钟/笔筒)', categoryNameRu: 'Настольные LED лампы для школьников', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 88, medianPriceRub: 1650, crossBorderSharePct: 34.5, returnCancelRatePct: 6.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '8月全月爆发，注意欧规插头' },
      { categoryName: '防漏保温水壶 & 分格午餐便当盒', categoryNameRu: 'Бутылки для воды и ланч-боксы', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 76, medianPriceRub: 950, crossBorderSharePct: 31.0, returnCancelRatePct: 5.8, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '食品级Tritan材质卖点转化高' },
      { categoryName: '校园白色大蝴蝶结发饰 & 发箍', categoryNameRu: 'Белые банты для школы', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 168, medianPriceRub: 480, crossBorderSharePct: 28.4, returnCancelRatePct: 4.9, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '俄及独联体9.1开学与5.25毕业必买符号' },
      { categoryName: '桌面书立 & 多层文具收纳架', categoryNameRu: 'Органайзеры на рабочий стол школьника', platform: 'Lotmi (原Ozon)', heatIndex: 87, momGrowthPct: 64, medianPriceRub: 820, crossBorderSharePct: 33.5, returnCancelRatePct: 5.4, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '轻便耐摔，连带购买强' },
    ],
    keywords: [
      { keywordRu: 'рюкзак школьный ортопедический', keywordCn: '护脊小学生书包', monthlySearchVolume: 290000, trendPct: 158, marketSpaceIndex: 189, avgPriceRub: 2450, conversionRatePct: 5.4, platform: 'Wildberries' },
      { keywordRu: 'пенал школьный с наполнением', keywordCn: '带文具套装笔袋', monthlySearchVolume: 185000, trendPct: 142, marketSpaceIndex: 212, avgPriceRub: 890, conversionRatePct: 6.3, platform: 'Wildberries' },
      { keywordRu: 'настольная лампа светодиодная для школьника', keywordCn: '学生LED护眼台灯', monthlySearchVolume: 198000, trendPct: 92, marketSpaceIndex: 202, avgPriceRub: 1650, conversionRatePct: 5.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'канцелярия для школы набор для девочки', keywordCn: '女童开学文具大礼包', monthlySearchVolume: 210000, trendPct: 164, marketSpaceIndex: 218, avgPriceRub: 1150, conversionRatePct: 6.5, platform: 'Wildberries' },
      { keywordRu: 'ланч бокс детский в школу', keywordCn: '儿童校园分格便当盒', monthlySearchVolume: 128000, trendPct: 86, marketSpaceIndex: 208, avgPriceRub: 890, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'банты белые школьные на 1 сентября', keywordCn: '9月1日开学白色蝴蝶结发饰', monthlySearchVolume: 164000, trendPct: 210, marketSpaceIndex: 232, avgPriceRub: 480, conversionRatePct: 7.4, platform: 'Wildberries' },
      { keywordRu: 'мешок для сменной обуви', keywordCn: '校园换鞋抽绳收纳袋', monthlySearchVolume: 152000, trendPct: 138, marketSpaceIndex: 224, avgPriceRub: 490, conversionRatePct: 6.8, platform: 'Wildberries' },
      { keywordRu: 'органайзер для канцелярии на стол', keywordCn: '桌面文具笔筒收纳架', monthlySearchVolume: 138000, trendPct: 74, marketSpaceIndex: 204, avgPriceRub: 790, conversionRatePct: 5.7, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'бутылка для воды детская в школу', keywordCn: '儿童校园防漏水杯', monthlySearchVolume: 116000, trendPct: 82, marketSpaceIndex: 198, avgPriceRub: 720, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'набор маркеров для скетчинга 80 цветов', keywordCn: '80色马克笔绘画套装', monthlySearchVolume: 145000, trendPct: 68, marketSpaceIndex: 192, avgPriceRub: 1190, conversionRatePct: 5.6, platform: 'Wildberries' },
    ],
  },
  {
    id: 'kitchen-home-cleaning',
    name: '厨房烘焙 / 腌菜家电 & 居家收纳清洁类目',
    match: /谢肉节|煎饼|烘焙|复活节|烘干|腌菜|收纳|擦窗|雨靴|防雨|纳吾肉孜|Наурыз/i,
    categories: [
      { categoryName: '不粘煎饼锅 & 硅胶烘焙模具套装', categoryNameRu: 'Блинные сковороды и формы для выпечки', platform: 'Wildberries', heatIndex: 93, momGrowthPct: 95, medianPriceRub: 1190, crossBorderSharePct: 28.5, returnCancelRatePct: 5.2, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '谢肉节、复活节与诺鲁孜节三节连爆' },
      { categoryName: '果蔬烘干机 & 食品真空封口机', categoryNameRu: 'Сушилки для овощей и вакууматоры', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 74, medianPriceRub: 2650, crossBorderSharePct: 33.4, returnCancelRatePct: 6.8, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '欧亚家庭腌菜/风干果蔬传统刚需' },
      { categoryName: '智能擦窗机器人 & 电动清洁刷', categoryNameRu: 'Роботы-мойщики окон и электрощетки', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 62, medianPriceRub: 5600, crossBorderSharePct: 37.8, returnCancelRatePct: 7.4, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '春季大扫除高客单蓝海爆品' },
      { categoryName: '换季真空压缩袋 & 折叠衣物收纳箱', categoryNameRu: 'Вакуумные пакеты и кофры для хранения', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 48, medianPriceRub: 820, crossBorderSharePct: 34.2, returnCancelRatePct: 4.6, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '融雪换季必备，轻便低退货' },
      { categoryName: '硅胶防雨防泥鞋套 & 折叠自动伞', categoryNameRu: 'Силиконовые бахилы и автозонты', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 66, medianPriceRub: 740, crossBorderSharePct: 38.6, returnCancelRatePct: 5.8, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '春秋融雪雨季全俄刚需' },
      { categoryName: '中亚/俄式宴客茶具与托盘礼盒', categoryNameRu: 'Чайные сервизы и подносы подарочные', platform: 'Lotmi (原Ozon)', heatIndex: 87, momGrowthPct: 71, medianPriceRub: 1950, crossBorderSharePct: 26.0, returnCancelRatePct: 7.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '哈/乌/阿/吉3月纳吾肉孜节热选' },
    ],
    keywords: [
      { keywordRu: 'сковорода для блинов антипригарная', keywordCn: '不粘煎饼平底锅', monthlySearchVolume: 165000, trendPct: 95, marketSpaceIndex: 184, avgPriceRub: 1290, conversionRatePct: 5.7, platform: 'Wildberries' },
      { keywordRu: 'сушилка для овощей и фруктов', keywordCn: '果蔬烘干机', monthlySearchVolume: 176000, trendPct: 82, marketSpaceIndex: 224, avgPriceRub: 3400, conversionRatePct: 4.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'вакууматор для продуктов с пакетами', keywordCn: '带袋食品真空封口机', monthlySearchVolume: 164000, trendPct: 68, marketSpaceIndex: 210, avgPriceRub: 1690, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'робот мойщик окон с распылением', keywordCn: '自动喷水擦窗机器人', monthlySearchVolume: 174000, trendPct: 92, marketSpaceIndex: 212, avgPriceRub: 6800, conversionRatePct: 4.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'вакуумные пакеты для одежды', keywordCn: '衣物真空压缩收纳袋', monthlySearchVolume: 158000, trendPct: 54, marketSpaceIndex: 198, avgPriceRub: 690, conversionRatePct: 6.2, platform: 'Wildberries' },
      { keywordRu: 'чехлы на обувь от дождя силиконовые', keywordCn: '硅胶防水防泥鞋套', monthlySearchVolume: 128000, trendPct: 118, marketSpaceIndex: 232, avgPriceRub: 590, conversionRatePct: 6.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'формы для куличей и выпечки', keywordCn: '复活节蛋糕烘焙模具', monthlySearchVolume: 148000, trendPct: 210, marketSpaceIndex: 240, avgPriceRub: 460, conversionRatePct: 7.4, platform: 'Wildberries' },
      { keywordRu: 'чайный сервиз подарочный', keywordCn: '礼盒装茶具套装', monthlySearchVolume: 132000, trendPct: 76, marketSpaceIndex: 204, avgPriceRub: 2150, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'электрощетка для уборки дома', keywordCn: '家用电动旋转清洁刷', monthlySearchVolume: 114000, trendPct: 88, marketSpaceIndex: 218, avgPriceRub: 1590, conversionRatePct: 5.6, platform: 'Wildberries' },
      { keywordRu: 'органайзер для хранения вещей с крышкой', keywordCn: '带盖换季衣物收纳箱', monthlySearchVolume: 190000, trendPct: 42, marketSpaceIndex: 185, avgPriceRub: 980, conversionRatePct: 5.2, platform: 'Lotmi (原Ozon)' },
    ],
  },
];

/**
 * 为任意点击的节点（当下热销 / 未来2-3月选品建议 / 节日 / 活动 / 大促）
 * 生成「推荐类目专属品类榜 + 专属热搜词榜」以及「当月/目标月通用大盘榜」
 */
export function getLinkedRecommendationRankings(
  detail: DetailDrawerItem,
  countryId: LotmiCountryId
): LinkedRecommendationRankings {
  const country = LOTMI_COUNTRIES.find((c) => c.id === countryId) || LOTMI_COUNTRIES[0];
  const primarySource: DataSourceTag = country.dataSources[0] || 'Google Trends';

  const isFutureSelection = detail.kind === 'procurement' && detail.isFuture;
  const targetMonth =
    isFutureSelection && detail.item.targetOffsetMonths
      ? ((detail.month + detail.item.targetOffsetMonths - 1) % 12) + 1
      : detail.month;

  const queryParts: string[] = [];
  if (detail.kind === 'promo') {
    queryParts.push(detail.item.promoName, ...(detail.item.categories || []));
  } else {
    queryParts.push(detail.item.name, ...(detail.item.categories || []));
    if (detail.kind === 'procurement' && detail.item.targetEvent) {
      queryParts.push(detail.item.targetEvent);
    }
  }
  const combinedQuery = queryParts.join(' ');

  // 匹配最贴合的细分品类簇
  const matchedCluster =
    NICHE_CLUSTERS.find((c) => c.match.test(combinedQuery)) ||
    NICHE_CLUSTERS[targetMonth % NICHE_CLUSTERS.length];

  const general = getCountryDifferentiatedMarketData(countryId, targetMonth);

  const recommendedCategories: CategoryTrendMetric[] = matchedCluster.categories.map((c) => ({
    ...c,
    source: primarySource,
  }));

  const recommendedKeywords: KeywordInsight[] = matchedCluster.keywords.map((k) => ({
    ...k,
    source: primarySource,
  }));

  const generalCategories: CategoryTrendMetric[] = general.trends.map((t) => ({
    ...t,
    platform: t.platform === ('Ozon' as string) ? 'Lotmi (原Ozon)' : t.platform,
    source: primarySource,
  }));

  const generalKeywords: KeywordInsight[] = general.keywords.map((k) => ({
    ...k,
    platform: k.platform === ('Ozon' as string) ? 'Lotmi (原Ozon)' : k.platform,
    source: primarySource,
  }));

  return {
    clusterName: matchedCluster.name,
    targetMonth,
    isForecast: isFutureSelection,
    dataSources: country.dataSources,
    recommendedCategories,
    recommendedKeywords,
    generalCategories,
    generalKeywords,
  };
}
