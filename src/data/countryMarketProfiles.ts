import type { DataSourceTag, LotmiCountryId } from '@/types';
import type { CategoryTrendMetric, KeywordInsight } from '@/types/marketData';
import { getSeasonalTrendsAndKeywords } from '@/data/seasonalMarketData';
import { LOTMI_COUNTRIES } from '@/data/lotmiCountriesData';

interface CountryMarketProfile {
  /** 搜索量相对俄罗斯大盘的缩放系数（反映各国人口与搜索基数差异） */
  volumeScale: number;
  /** 客单价系数（反映各国消费力差异） */
  priceScale: number;
  /** 国家专属高热品类（置顶于通用榜前列） */
  signatureCategories: Omit<CategoryTrendMetric, 'source'>[];
  /** 国家专属热搜词（置顶于热搜榜前列，含俄语/英语/本地化热词+中文对照） */
  signatureKeywords: Omit<KeywordInsight, 'source'>[];
}

const COUNTRY_PROFILES: Partial<Record<LotmiCountryId, CountryMarketProfile>> = {
  kz: {
    volumeScale: 0.28,
    priceScale: 0.92,
    signatureCategories: [
      { categoryName: '中亚宴客大盘 & 哈式茶具礼盒', categoryNameRu: 'Посуда для бешбармака и чайные сервизы', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 62, medianPriceRub: 2250, crossBorderSharePct: 31.5, returnCancelRatePct: 5.4, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '阿拉木图与阿斯塔纳家庭宴客刚需，GLS 7-12天直达' },
      { categoryName: '阿斯塔纳极寒汽车搭电宝 & 座椅加热垫', categoryNameRu: 'Пусковые устройства и подогрев сидений авто', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 74, medianPriceRub: 2680, crossBorderSharePct: 38.4, returnCancelRatePct: 6.1, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '哈北部冬季-30°C，汽配防冻需求极强' },
      { categoryName: '高颜值智能电茶壶 & 咖啡机', categoryNameRu: 'Умные электрочайники и кофеварки', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 48, medianPriceRub: 2890, crossBorderSharePct: 29.2, returnCancelRatePct: 7.2, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '哈萨克饮茶文化深厚，注意欧规插头' },
      { categoryName: '全包围汽车皮革脚垫 & 后备箱垫', categoryNameRu: 'Автоковрики EVA и чехлы на сиденья', platform: 'Wildberries', heatIndex: 90, momGrowthPct: 51, medianPriceRub: 2450, crossBorderSharePct: 26.8, returnCancelRatePct: 7.5, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '适配丰田/现代/起亚等哈国主力车型' },
      { categoryName: '儿童轻便折叠推车 & 安全座椅', categoryNameRu: 'Детские коляски и автокресла', platform: 'Wildberries', heatIndex: 88, momGrowthPct: 44, medianPriceRub: 6400, crossBorderSharePct: 22.5, returnCancelRatePct: 8.1, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '哈萨克斯坦高生育率带动母婴大盘持续增长' },
    ],
    signatureKeywords: [
      { keywordRu: 'посуда для бешбармака астау', keywordCn: '哈式手抓肉木盘/宴客盘', monthlySearchVolume: 48000, trendPct: 82, marketSpaceIndex: 238, avgPriceRub: 2650, conversionRatePct: 6.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарки алматы доставка', keywordCn: '阿拉木图节日礼品直发', monthlySearchVolume: 64000, trendPct: 95, marketSpaceIndex: 215, avgPriceRub: 1850, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'авточехлы на toyota camry', keywordCn: '丰田凯美瑞汽车座套(哈国神车)', monthlySearchVolume: 52000, trendPct: 64, marketSpaceIndex: 224, avgPriceRub: 4200, conversionRatePct: 5.1, platform: 'Wildberries' },
      { keywordRu: 'термопот электрический 5 литров', keywordCn: '5升大容量电热水瓶(茶饮刚需)', monthlySearchVolume: 41000, trendPct: 58, marketSpaceIndex: 212, avgPriceRub: 3150, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'пусковое устройство для авто астана', keywordCn: '阿斯塔纳冬季汽车启动电源', monthlySearchVolume: 36000, trendPct: 112, marketSpaceIndex: 242, avgPriceRub: 3350, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'детская коляска прогулочная', keywordCn: '轻便折叠婴儿推车', monthlySearchVolume: 58000, trendPct: 49, marketSpaceIndex: 188, avgPriceRub: 7200, conversionRatePct: 4.3, platform: 'Wildberries' },
    ],
  },

  by: {
    volumeScale: 0.16,
    priceScale: 0.90,
    signatureCategories: [
      { categoryName: '北欧极简风家居收纳 & 浴室置物架', categoryNameRu: 'Органайзеры для ванной и дома', platform: 'Wildberries', heatIndex: 93, momGrowthPct: 42, medianPriceRub: 1120, crossBorderSharePct: 33.0, returnCancelRatePct: 5.2, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '白俄审美偏欧式极简，低退货率标品表现稳健' },
      { categoryName: '防雨防风外套 & 轻便雨靴', categoryNameRu: 'Ветровки и обувь от дождя', platform: 'Wildberries', heatIndex: 91, momGrowthPct: 49, medianPriceRub: 2350, crossBorderSharePct: 16.4, returnCancelRatePct: 24.5, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '白俄湿润多雨，春秋与暖冬防水鞋服刚需' },
      { categoryName: '高清行车记录仪 & 倒车影像', categoryNameRu: 'Видеорегистраторы и камеры заднего вида', platform: 'Lotmi (原Ozon)', heatIndex: 89, momGrowthPct: 38, medianPriceRub: 2790, crossBorderSharePct: 41.2, returnCancelRatePct: 6.4, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '俄语菜单固件即可无缝通用' },
      { categoryName: '儿童木质蒙氏益智玩具', categoryNameRu: 'Развивающие игрушки Монтессори', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 45, medianPriceRub: 1380, crossBorderSharePct: 29.8, returnCancelRatePct: 5.6, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '明斯克年轻家庭注重早教品质' },
    ],
    signatureKeywords: [
      { keywordRu: 'видеорегистратор в машину минск', keywordCn: '明斯克车载行车记录仪', monthlySearchVolume: 28000, trendPct: 52, marketSpaceIndex: 214, avgPriceRub: 2950, conversionRatePct: 5.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'полка в ванную без сверления', keywordCn: '免打孔浴室置物架', monthlySearchVolume: 34000, trendPct: 61, marketSpaceIndex: 222, avgPriceRub: 980, conversionRatePct: 6.3, platform: 'Wildberries' },
      { keywordRu: 'игрушки монтессори от 1 года', keywordCn: '1岁+蒙氏早教玩具', monthlySearchVolume: 26000, trendPct: 55, marketSpaceIndex: 208, avgPriceRub: 1450, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'зонт антиветер автомат', keywordCn: '防风自动折叠晴雨伞', monthlySearchVolume: 31000, trendPct: 48, marketSpaceIndex: 196, avgPriceRub: 1080, conversionRatePct: 5.9, platform: 'Wildberries' },
      { keywordRu: 'отпариватель для одежды ручной', keywordCn: '手持蒸汽挂烫机', monthlySearchVolume: 29000, trendPct: 44, marketSpaceIndex: 204, avgPriceRub: 1890, conversionRatePct: 5.4, platform: 'Lotmi (原Ozon)' },
    ],
  },

  uz: {
    volumeScale: 0.24,
    priceScale: 0.78,
    signatureCategories: [
      { categoryName: '高性价比智能手机配件 & 65W快充头', categoryNameRu: 'Аксессуары для смартфонов и быстрые зарядки', platform: 'Lotmi (原Ozon)', heatIndex: 97, momGrowthPct: 84, medianPriceRub: 890, crossBorderSharePct: 46.5, returnCancelRatePct: 5.1, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '乌兹别克年轻人口占比极高，小米/三星配件需求暴涨' },
      { categoryName: '客厅华丽装饰窗帘 & 门厅地毯', categoryNameRu: 'Шторы для гостиной и ковры в дом', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 66, medianPriceRub: 2150, crossBorderSharePct: 28.4, returnCancelRatePct: 7.4, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '大家庭新房装修与婚庆家居偏好浓郁华丽质感' },
      { categoryName: '防晒降温用品 & 便携充电风扇', categoryNameRu: 'Товары от жары и портативные вентиляторы', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 72, medianPriceRub: 1150, crossBorderSharePct: 39.2, returnCancelRatePct: 5.8, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '乌国夏季漫长炎热，3月下旬即可提前起量' },
      { categoryName: '大容量电饭煲 & 多功能绞肉料理机', categoryNameRu: 'Мультиварки и кухонные измельчители', platform: 'Wildberries', heatIndex: 90, momGrowthPct: 58, medianPriceRub: 2490, crossBorderSharePct: 31.8, returnCancelRatePct: 6.9, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '大家庭烹饪（抓饭/炖肉）偏爱大容量实用款' },
      { categoryName: '平价潮流女包 & 丝巾头饰', categoryNameRu: 'Женские сумки и платки', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 61, medianPriceRub: 1290, crossBorderSharePct: 25.4, returnCancelRatePct: 11.2, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '性价比款在塔什干与撒马尔罕动销极快' },
    ],
    signatureKeywords: [
      { keywordRu: 'зарядка для телефона быстрая ташкент', keywordCn: '塔什干手机快充套装', monthlySearchVolume: 54000, trendPct: 98, marketSpaceIndex: 236, avgPriceRub: 790, conversionRatePct: 6.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'измельчитель кухонный электрический', keywordCn: '电动厨房绞肉料理机', monthlySearchVolume: 46000, trendPct: 84, marketSpaceIndex: 224, avgPriceRub: 1650, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'чехол на samsung a55 / redmi', keywordCn: '三星/红米高性价比手机壳', monthlySearchVolume: 62000, trendPct: 92, marketSpaceIndex: 198, avgPriceRub: 460, conversionRatePct: 7.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'платок женский шелковый', keywordCn: '女士真丝头巾/丝巾', monthlySearchVolume: 38000, trendPct: 76, marketSpaceIndex: 215, avgPriceRub: 890, conversionRatePct: 6.0, platform: 'Wildberries' },
      { keywordRu: 'смарт часы с русским языком', keywordCn: '俄语界面智能手表', monthlySearchVolume: 51000, trendPct: 88, marketSpaceIndex: 218, avgPriceRub: 1790, conversionRatePct: 5.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарочный набор посуды', keywordCn: '礼盒装餐具/茶具套装', monthlySearchVolume: 34000, trendPct: 69, marketSpaceIndex: 228, avgPriceRub: 2150, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
    ],
  },

  az: {
    volumeScale: 0.14,
    priceScale: 0.95,
    signatureCategories: [
      { categoryName: '潮流太阳镜 & 轻奢时尚配饰', categoryNameRu: 'Солнцезащитные очки и бижутерия', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 72, medianPriceRub: 1350, crossBorderSharePct: 37.5, returnCancelRatePct: 7.8, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '巴库消费者时尚敏感度高，日照充足全年热销' },
      { categoryName: '甜点烘焙模具 & 土耳其/高加索咖啡具', categoryNameRu: 'Формы для выпечки и турки для кофе', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 64, medianPriceRub: 1480, crossBorderSharePct: 32.0, returnCancelRatePct: 5.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '诺鲁孜节与日常下午茶文化驱动' },
      { categoryName: '车载香薰 & 车内氛围灯配件', categoryNameRu: 'Автопарфюм и подсветка салона', platform: 'Lotmi (原Ozon)', heatIndex: 90, momGrowthPct: 58, medianPriceRub: 1120, crossBorderSharePct: 42.4, returnCancelRatePct: 5.5, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '轻小件航空GLS直发巴库时效佳' },
      { categoryName: '便携蓝牙音箱 & 桌面氛围灯', categoryNameRu: 'Портативные колонки и ночники', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 51, medianPriceRub: 1890, crossBorderSharePct: 39.0, returnCancelRatePct: 6.8, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '巴库年轻群体聚会与礼赠热选' },
    ],
    signatureKeywords: [
      { keywordRu: 'солнцезащитные очки баку', keywordCn: '巴库潮流太阳镜', monthlySearchVolume: 26000, trendPct: 86, marketSpaceIndex: 224, avgPriceRub: 1390, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'электрическая турка для кофе', keywordCn: '电动土耳其咖啡壶', monthlySearchVolume: 21000, trendPct: 74, marketSpaceIndex: 238, avgPriceRub: 1850, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'парфюм для машины премиум', keywordCn: '高端车载香薰摆件', monthlySearchVolume: 19000, trendPct: 68, marketSpaceIndex: 232, avgPriceRub: 1150, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'женская сумка кросс боди', keywordCn: '女士时尚斜挎小包', monthlySearchVolume: 28000, trendPct: 62, marketSpaceIndex: 196, avgPriceRub: 1790, conversionRatePct: 5.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'светодиодный ночник подарок', keywordCn: '礼盒LED氛围小夜灯', monthlySearchVolume: 17000, trendPct: 79, marketSpaceIndex: 228, avgPriceRub: 990, conversionRatePct: 6.0, platform: 'Lotmi (原Ozon)' },
    ],
  },

  am: {
    volumeScale: 0.10,
    priceScale: 0.90,
    signatureCategories: [
      { categoryName: '家用咖啡研磨器 & 意式摩卡壶', categoryNameRu: 'Кофемолки и гейзерные кофеварки', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 58, medianPriceRub: 1750, crossBorderSharePct: 34.8, returnCancelRatePct: 5.4, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '埃里温咖啡文化极浓，蓝海高转化' },
      { categoryName: '手机影像稳定器 & 蓝牙自拍杆', categoryNameRu: 'Стабилизаторы для смартфона и штативы', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 66, medianPriceRub: 2650, crossBorderSharePct: 44.0, returnCancelRatePct: 6.2, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '文旅与年轻博主需求旺盛' },
      { categoryName: '高原昼夜温差防风冲锋衣', categoryNameRu: 'Ветрозащитные куртки для гор', platform: 'Wildberries', heatIndex: 89, momGrowthPct: 52, medianPriceRub: 3100, crossBorderSharePct: 18.2, returnCancelRatePct: 26.4, seasonalityTag: '过渡期·起量', competitionLevel: '中', stockAdvice: '高原气候早晚温差大，轻户外夹克热销' },
      { categoryName: '车载无线充支架 & 轮胎充气泵', categoryNameRu: 'Беспроводные держатели и насосы в авто', platform: 'Lotmi (原Ozon)', heatIndex: 88, momGrowthPct: 49, medianPriceRub: 1690, crossBorderSharePct: 39.5, returnCancelRatePct: 5.8, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '山地公路出行刚需' },
    ],
    signatureKeywords: [
      { keywordRu: 'кофеварка электрическая ереван', keywordCn: '埃里温家用电动咖啡壶', monthlySearchVolume: 18000, trendPct: 72, marketSpaceIndex: 234, avgPriceRub: 1950, conversionRatePct: 6.0, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'стабилизатор для телефона', keywordCn: '手机防抖云台稳定器', monthlySearchVolume: 16000, trendPct: 84, marketSpaceIndex: 226, avgPriceRub: 3200, conversionRatePct: 5.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'автокомпрессор беспроводной', keywordCn: '无线便携车载充气泵', monthlySearchVolume: 15000, trendPct: 64, marketSpaceIndex: 240, avgPriceRub: 2150, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'наушники с шумоподавлением', keywordCn: '主动降噪蓝牙耳机', monthlySearchVolume: 22000, trendPct: 59, marketSpaceIndex: 205, avgPriceRub: 2490, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подарочный набор для дома', keywordCn: '家居礼盒套装', monthlySearchVolume: 14000, trendPct: 68, marketSpaceIndex: 222, avgPriceRub: 1590, conversionRatePct: 5.9, platform: 'Wildberries' },
    ],
  },

  ge: {
    volumeScale: 0.12,
    priceScale: 0.96,
    signatureCategories: [
      { categoryName: '数字游民桌面数码（扩展坞/机械键盘/支架）', categoryNameRu: 'USB-C хабы, подставки для ноутбука (Laptop Accessories)', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 78, medianPriceRub: 2350, crossBorderSharePct: 48.2, returnCancelRatePct: 5.8, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '第比利斯/巴统汇聚大量远程办公与数字游民，英俄双语包装最佳' },
      { categoryName: '黑海 & 高加索山地轻户外徒步装备', categoryNameRu: 'Треккинговые палки и рюкзаки (Hiking Gear)', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 64, medianPriceRub: 2450, crossBorderSharePct: 36.4, returnCancelRatePct: 6.9, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '全年文旅与徒步需求活跃' },
      { categoryName: '红酒开瓶器礼盒 & 居家餐桌氛围灯', categoryNameRu: 'Электроштопоры для вина и декор', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 59, medianPriceRub: 1490, crossBorderSharePct: 41.0, returnCancelRatePct: 4.9, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '格鲁吉亚红酒文化极强，电动开瓶器是特色爆品' },
      { categoryName: '旅行分装收纳 & 防盗双肩包', categoryNameRu: 'Дорожные органайзеры и рюкзаки', platform: 'Lotmi (原Ozon)', heatIndex: 89, momGrowthPct: 54, medianPriceRub: 1850, crossBorderSharePct: 37.2, returnCancelRatePct: 6.2, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '适配国际旅客与短途出行' },
    ],
    signatureKeywords: [
      { keywordRu: 'usb c hub / док станция для ноутбука', keywordCn: '笔记本Type-C扩展坞(英俄双搜)', monthlySearchVolume: 22000, trendPct: 92, marketSpaceIndex: 244, avgPriceRub: 2150, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'электроштопор для вина', keywordCn: '电动红酒开瓶器礼盒', monthlySearchVolume: 18000, trendPct: 81, marketSpaceIndex: 248, avgPriceRub: 1590, conversionRatePct: 6.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'trekking backpack / рюкзак туристический', keywordCn: '山地徒步双肩包', monthlySearchVolume: 21000, trendPct: 74, marketSpaceIndex: 228, avgPriceRub: 2890, conversionRatePct: 5.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'подставка для ноутбука складная', keywordCn: '便携折叠笔记本电脑支架', monthlySearchVolume: 19000, trendPct: 88, marketSpaceIndex: 236, avgPriceRub: 1350, conversionRatePct: 6.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'travel organizer / органайзер в чемодан', keywordCn: '行李箱旅行分装收纳袋', monthlySearchVolume: 16000, trendPct: 65, marketSpaceIndex: 220, avgPriceRub: 950, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
    ],
  },

  kg: {
    volumeScale: 0.11,
    priceScale: 0.76,
    signatureCategories: [
      { categoryName: '高性价比汽车修理与五金工具', categoryNameRu: 'Автоинструменты и наборы ключей', platform: 'Lotmi (原Ozon)', heatIndex: 95, momGrowthPct: 72, medianPriceRub: 2150, crossBorderSharePct: 44.5, returnCancelRatePct: 5.1, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '新疆口岸直发比什凯克仅5-10天，运费优势极大' },
      { categoryName: '太阳能应急照明灯 & 大容量充电宝', categoryNameRu: 'Солнечные фонари и повербанки', platform: 'Lotmi (原Ozon)', heatIndex: 92, momGrowthPct: 68, medianPriceRub: 1450, crossBorderSharePct: 46.2, returnCancelRatePct: 5.4, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '山区户外与家庭应急刚需' },
      { categoryName: '加厚不锈钢厨房套锅 & 压力锅', categoryNameRu: 'Наборы кастрюль из нержавеющей стали', platform: 'Wildberries', heatIndex: 90, momGrowthPct: 54, medianPriceRub: 2890, crossBorderSharePct: 28.0, returnCancelRatePct: 6.2, seasonalityTag: '常青·弱季节', competitionLevel: '中', stockAdvice: '耐用高性价比厨具需求旺盛' },
      { categoryName: '山地防风保暖手套 & 户外徒步靴', categoryNameRu: 'Теплые перчатки и треккинговые ботинки', platform: 'Wildberries', heatIndex: 88, momGrowthPct: 58, medianPriceRub: 2190, crossBorderSharePct: 24.5, returnCancelRatePct: 14.5, seasonalityTag: '旺季·强季节', competitionLevel: '中', stockAdvice: '山地干燥寒冷，注重耐磨保暖' },
    ],
    signatureKeywords: [
      { keywordRu: 'набор ключей для авто бишкек', keywordCn: '比什凯克汽修套筒工具', monthlySearchVolume: 21000, trendPct: 86, marketSpaceIndex: 242, avgPriceRub: 2350, conversionRatePct: 6.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'фонарь на солнечной батарее', keywordCn: '太阳能充电应急照明灯', monthlySearchVolume: 18000, trendPct: 92, marketSpaceIndex: 248, avgPriceRub: 1190, conversionRatePct: 6.6, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'набор кастрюль подарочный', keywordCn: '礼盒不锈钢厨房套锅', monthlySearchVolume: 19000, trendPct: 64, marketSpaceIndex: 218, avgPriceRub: 3150, conversionRatePct: 5.4, platform: 'Wildberries' },
      { keywordRu: 'повербанк 30000 mah с фонариком', keywordCn: '3万毫安带照明充电宝', monthlySearchVolume: 24000, trendPct: 78, marketSpaceIndex: 226, avgPriceRub: 1890, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'чехлы на сиденья универсальные', keywordCn: '通用耐磨汽车座套', monthlySearchVolume: 16000, trendPct: 55, marketSpaceIndex: 212, avgPriceRub: 2650, conversionRatePct: 5.3, platform: 'Lotmi (原Ozon)' },
    ],
  },

  mn: {
    volumeScale: 0.09,
    priceScale: 0.85,
    signatureCategories: [
      { categoryName: '-35°C 极寒防风护膝 & 羊绒保暖内衣', categoryNameRu: 'Утепленные наколенники и термобелье (Extreme Cold Gear)', platform: 'Lotmi (原Ozon)', heatIndex: 98, momGrowthPct: 94, medianPriceRub: 1680, crossBorderSharePct: 49.0, returnCancelRatePct: 5.8, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '乌兰巴托全年7个月严寒，二连浩特口岸5-9天直达' },
      { categoryName: '大容量不锈钢保温茶壶 (2L-3L)', categoryNameRu: 'Термосы большой емкости 2-3л (Mongolian Tea Thermos)', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 78, medianPriceRub: 1550, crossBorderSharePct: 45.2, returnCancelRatePct: 4.6, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '蒙古奶茶日常刚需，长效保温36小时卖点极佳' },
      { categoryName: '汽车低温启动电源 & 车载逆变器', categoryNameRu: 'Пусковые устройства и инверторы 12V-220V', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 86, medianPriceRub: 3450, crossBorderSharePct: 47.6, returnCancelRatePct: 5.2, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '极寒自驾与草原出行刚需，高毛利蓝海' },
      { categoryName: '草原防风露营帐篷 & 车载保温箱', categoryNameRu: 'Ветрозащитные палатки и автохолодильники', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 82, medianPriceRub: 4800, crossBorderSharePct: 42.0, returnCancelRatePct: 6.4, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '夏季那达慕假期爆发，抗强风支架为关键卖点' },
      { categoryName: '室内空气净化器 & 加湿器', categoryNameRu: 'Очистители и увлажнители воздуха (Air Purifier)', platform: 'Lotmi (原Ozon)', heatIndex: 93, momGrowthPct: 76, medianPriceRub: 4200, crossBorderSharePct: 44.8, returnCancelRatePct: 6.1, seasonalityTag: '旺季·强季节', competitionLevel: '低', stockAdvice: '乌兰巴托冬季取暖烟尘与干燥双痛点，HEPA滤网复购强' },
    ],
    signatureKeywords: [
      { keywordRu: 'air purifier ulaanbaatar / очиститель воздуха', keywordCn: '乌兰巴托家用空气净化器', monthlySearchVolume: 18000, trendPct: 145, marketSpaceIndex: 256, avgPriceRub: 4600, conversionRatePct: 6.2, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'car jump starter -40 / пусковое устройство', keywordCn: '零下40度汽车应急启动电源', monthlySearchVolume: 15000, trendPct: 128, marketSpaceIndex: 252, avgPriceRub: 3550, conversionRatePct: 6.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'thermos 3 liter / термос для чая 3л', keywordCn: '3升大容量奶茶保温壶', monthlySearchVolume: 14000, trendPct: 88, marketSpaceIndex: 244, avgPriceRub: 1650, conversionRatePct: 6.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'winter thermal underwear / термобелье зимнее', keywordCn: '极寒加厚保暖内衣', monthlySearchVolume: 21000, trendPct: 96, marketSpaceIndex: 228, avgPriceRub: 1750, conversionRatePct: 5.9, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'цагаан сар бэлэг / gifts mongolia', keywordCn: '蒙古白月节实用拜年礼盒', monthlySearchVolume: 19000, trendPct: 165, marketSpaceIndex: 248, avgPriceRub: 1490, conversionRatePct: 6.4, platform: 'Lotmi (原Ozon)' },
    ],
  },

  tm: {
    volumeScale: 0.06,
    priceScale: 0.82,
    signatureCategories: [
      { categoryName: '耐高温汽车遮阳挡 & 户外防晒用品', categoryNameRu: 'Защита от солнца и шторки для авто', platform: 'Lotmi (原Ozon)', heatIndex: 96, momGrowthPct: 78, medianPriceRub: 980, crossBorderSharePct: 48.0, returnCancelRatePct: 4.8, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '干旱炎热气候，防晒隔热几乎贯穿3-10月' },
      { categoryName: '大容量静音加湿器 & 冷风扇', categoryNameRu: 'Увлажнители воздуха и охладители', platform: 'Lotmi (原Ozon)', heatIndex: 94, momGrowthPct: 72, medianPriceRub: 2650, crossBorderSharePct: 45.5, returnCancelRatePct: 6.1, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '沙漠干燥气候，室内加湿与降温常年刚需' },
      { categoryName: '金色/轻奢风餐桌摆件 & 礼盒茶具', categoryNameRu: 'Декор для стола и чайные наборы', platform: 'Lotmi (原Ozon)', heatIndex: 91, momGrowthPct: 61, medianPriceRub: 2150, crossBorderSharePct: 38.4, returnCancelRatePct: 5.9, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '阿什哈巴德家庭偏爱洁白与金色华丽家居风格' },
      { categoryName: '家用净水滤芯 & 厨房便携小家电', categoryNameRu: 'Фильтры для воды и кухонные гаджеты', platform: 'Lotmi (原Ozon)', heatIndex: 89, momGrowthPct: 55, medianPriceRub: 1890, crossBorderSharePct: 41.2, returnCancelRatePct: 5.5, seasonalityTag: '常青·弱季节', competitionLevel: '低', stockAdvice: '蓝海供给稀缺，竞品极少' },
    ],
    signatureKeywords: [
      { keywordRu: 'увлажнитель воздуха большой объем', keywordCn: '大容量静音空气加湿器', monthlySearchVolume: 9500, trendPct: 92, marketSpaceIndex: 254, avgPriceRub: 2550, conversionRatePct: 6.1, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'солнцезащитная шторка в авто', keywordCn: '汽车强效隔热遮阳帘', monthlySearchVolume: 8800, trendPct: 86, marketSpaceIndex: 250, avgPriceRub: 890, conversionRatePct: 6.5, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'чайный сервиз золотой подарочный', keywordCn: '轻奢金色礼盒茶具', monthlySearchVolume: 7400, trendPct: 74, marketSpaceIndex: 246, avgPriceRub: 2350, conversionRatePct: 5.8, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'фильтр для воды на кран', keywordCn: '水龙头家用净水过滤器', monthlySearchVolume: 6900, trendPct: 68, marketSpaceIndex: 248, avgPriceRub: 1290, conversionRatePct: 6.0, platform: 'Lotmi (原Ozon)' },
      { keywordRu: 'вентилятор охлаждающий с водой', keywordCn: '加水冷风便携空调扇', monthlySearchVolume: 8200, trendPct: 105, marketSpaceIndex: 252, avgPriceRub: 2790, conversionRatePct: 5.6, platform: 'Lotmi (原Ozon)' },
    ],
  },
};

/**
 * 按选定国家 + 月份生成真正差异化的「通用热卖品类榜 (14条)」与「热搜榜单 (18条)」
 * - 俄罗斯(ru) / 十国总览(all-10)：以俄罗斯大盘为核心（十国总览额外融合哈/乌/蒙热门品类）
 * - 其余 9 国：优先置顶该国专属 4-5 个高热类目 + 5-6 个本地热搜词，并对季节共性榜单按各国搜索规模与消费力校准
 */
export function getCountryDifferentiatedMarketData(
  countryId: LotmiCountryId,
  month: number
): { trends: CategoryTrendMetric[]; keywords: KeywordInsight[] } {
  const country = LOTMI_COUNTRIES.find((c) => c.id === countryId) || LOTMI_COUNTRIES[0];
  const primarySrc: DataSourceTag = country.dataSources[0] || 'Google Trends';
  const base = getSeasonalTrendsAndKeywords(month);

  if (countryId === 'ru') {
    return {
      trends: base.trends.map((t) => ({ ...t, source: primarySrc })),
      keywords: base.keywords.map((k) => ({ ...k, source: primarySrc })),
    };
  }

  if (countryId === 'all-10') {
    // 十国总览：融合 10 国跨境直发共性大盘 + 哈/乌/蒙高增长品类
    const crossCountryExtras: CategoryTrendMetric[] = [
      { ...COUNTRY_PROFILES.kz!.signatureCategories[0], source: 'Yandex Wordstat' },
      { ...COUNTRY_PROFILES.uz!.signatureCategories[0], source: 'Google Trends' },
      { ...COUNTRY_PROFILES.mn!.signatureCategories[1], source: 'Google Trends' },
    ];
    const crossKeywords: KeywordInsight[] = [
      { ...COUNTRY_PROFILES.kz!.signatureKeywords[0], source: 'Yandex Wordstat' },
      { ...COUNTRY_PROFILES.uz!.signatureKeywords[0], source: 'Google Trends' },
      { ...COUNTRY_PROFILES.ge!.signatureKeywords[0], source: 'Google Trends' },
    ];
    return {
      trends: [
        ...base.trends.slice(0, 6).map((t) => ({ ...t, source: 'Seerfar' as DataSourceTag })),
        ...crossCountryExtras,
        ...base.trends.slice(6, 11).map((t) => ({ ...t, source: 'Lotmi GLS' as DataSourceTag })),
      ],
      keywords: [
        ...base.keywords.slice(0, 8).map((k) => ({ ...k, source: 'Seerfar' as DataSourceTag })),
        ...crossKeywords,
        ...base.keywords.slice(8, 15).map((k) => ({ ...k, source: 'Yandex Wordstat' as DataSourceTag })),
      ],
    };
  }

  const profile = COUNTRY_PROFILES[countryId];
  if (!profile) {
    return {
      trends: base.trends.map((t) => ({ ...t, source: primarySrc })),
      keywords: base.keywords.map((k) => ({ ...k, source: primarySrc })),
    };
  }

  // 针对温暖/炎热国家过滤掉极寒滑雪/冰爪类目，避免气候违和
  const isWarmCountry = countryId === 'uz' || countryId === 'az' || countryId === 'ge' || countryId === 'tm';
  const filteredBaseTrends = base.trends.filter((t) =>
    isWarmCountry ? !/滑雪|冰爪|除雪|严寒/.test(t.categoryName) : true
  );
  const filteredBaseKeywords = base.keywords.filter((k) =>
    isWarmCountry ? !/滑雪|冰爪|除雪|严寒/.test(k.keywordCn) : true
  );

  const scaledBaseTrends: CategoryTrendMetric[] = filteredBaseTrends.map((t) => ({
    ...t,
    medianPriceRub: Math.round((t.medianPriceRub * profile.priceScale) / 10) * 10,
    source: primarySrc,
  }));

  const scaledBaseKeywords: KeywordInsight[] = filteredBaseKeywords.map((k) => ({
    ...k,
    monthlySearchVolume: Math.max(2500, Math.round((k.monthlySearchVolume * profile.volumeScale) / 500) * 500),
    avgPriceRub: Math.round((k.avgPriceRub * profile.priceScale) / 10) * 10,
    source: primarySrc,
  }));

  const sigTrends: CategoryTrendMetric[] = profile.signatureCategories.map((c) => ({
    ...c,
    source: primarySrc,
  }));

  const sigKeywords: KeywordInsight[] = profile.signatureKeywords.map((k) => ({
    ...k,
    source: primarySrc,
  }));

  return {
    trends: [...sigTrends, ...scaledBaseTrends].slice(0, 14),
    keywords: [...sigKeywords, ...scaledBaseKeywords].slice(0, 18),
  };
}
