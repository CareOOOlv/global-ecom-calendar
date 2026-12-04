import type { Holiday, LotmiCountryId, LotmiCountryInfo, MonthlyData, PlatformMeta } from '@/types';
import { RUSSIA_MONTHS_1_TO_6 } from './russiaMonths1to6';
import { RUSSIA_MONTHS_7_TO_12 } from './russiaMonths7to12';
import { applyCountryClimate } from './countryClimateProfiles';

/**
 * Lotmi 生态主次平台分层（Ozon 国际跨境业务已更名为 Lotmi，覆盖欧亚十国直发）
 */
export const LOTMI_PLATFORMS: PlatformMeta[] = [
  {
    id: 'Lotmi',
    name: 'Lotmi (原Ozon跨境)',
    tier: 'primary',
    badgeColor: '#005BFF',
    description: '核心主力平台 · 一店卖欧亚十国 · GLS 官方跨境直发',
  },
  {
    id: 'Wildberries',
    name: 'Wildberries',
    tier: 'primary',
    logo: './logos/wildberries.png',
    badgeColor: '#CB11AB',
    description: '核心主力平台 · 俄/白/哈/亚/吉/乌多国流量王',
  },
  {
    id: 'Yandex Market',
    name: 'Yandex Market',
    tier: 'supplementary',
    badgeColor: '#FFCC00',
    description: '补充平台 · 3C家电与 Yandex 搜索生态',
  },
  {
    id: 'Kaspi / Uzum',
    name: 'Kaspi / Uzum',
    tier: 'supplementary',
    badgeColor: '#F91155',
    description: '区域补充 · 哈萨克斯坦(Kaspi)与乌兹别克斯坦(Uzum)本土龙头',
  },
  {
    id: 'AliExpress CIS',
    name: 'AliExpress CIS',
    tier: 'supplementary',
    logo: './logos/aliexpress.png',
    badgeColor: '#FF4747',
    description: '补充平台 · 独联体跨境直邮渠道',
  },
];

/**
 * Lotmi 欧亚十国市场档案（含货币、GLS直发时效、多源数据支持）
 */
export const LOTMI_COUNTRIES: LotmiCountryInfo[] = [
  {
    id: 'all-10',
    name: '欧亚十国总览 (Lotmi)',
    shortName: '十国总览',
    flag: '🌍',
    regionGroup: '欧亚十国',
    description: 'Lotmi 一店直发欧亚 10 国（触达 2.5 亿消费者），统筹 GLS 跨境直发与多国节庆节奏',
    logisticsLeadDays: 'GLS 直发 9–18 天 · 铁运/大货 20–28 天',
    portRoute: '深圳/义乌/东莞国内揽收 → 满洲里/霍尔果斯/二连浩特多口岸分发',
    currency: '俄罗斯卢布 (基准)',
    currencyCode: 'RUB',
    currencySymbol: '₽',
    dataSources: ['Seerfar', 'Yandex Wordstat', 'Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Wildberries', 'Yandex Market'],
    climateOffsetNote: '跨 11 个时区与寒温干热多气候带，建议按目标国气候分批测款',
  },
  {
    id: 'ru',
    name: '俄罗斯',
    shortName: '俄罗斯',
    flag: '🇷🇺',
    regionGroup: '独联体核心',
    description: '欧亚最大单一电商市场，Lotmi(原Ozon跨境)与WB核心流量池，冬长严寒、节庆礼赠强',
    logisticsLeadDays: 'GLS 跨境直发 12–18 天 · FBO 陆运 16–22 天',
    portRoute: '满洲里 / 绥芬河 / 莫斯科空陆联运',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
    dataSources: ['Seerfar', 'Yandex Wordstat', 'Lotmi GLS'],
    localPlatforms: ['Lotmi (Ozon)', 'Wildberries', 'Yandex Market'],
    climateOffsetNote: '全境严寒长冬，3–4月春融期注意公路限重',
  },
  {
    id: 'kz',
    name: '哈萨克斯坦',
    shortName: '哈萨克斯坦',
    flag: '🇰🇿',
    regionGroup: '中亚市场',
    description: '中亚第一大电商市场，俄语通用度极高；3月纳吾肉孜节(Наурыз)与冬季保暖双高峰',
    logisticsLeadDays: 'GLS 直发 7–13 天（距新疆口岸极近）',
    portRoute: '霍尔果斯 / 阿拉山口直达阿拉木图、阿斯塔纳',
    currency: '哈萨克斯坦坚戈',
    currencyCode: 'KZT',
    currencySymbol: '₸',
    dataSources: ['Yandex Wordstat', 'Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Kaspi.kz', 'Wildberries'],
    climateOffsetNote: '大陆性草原气候，北部阿斯塔纳极寒(-30°C)，南部阿拉木图较温和',
  },
  {
    id: 'by',
    name: '白俄罗斯',
    shortName: '白俄罗斯',
    flag: '🇧🇾',
    regionGroup: '独联体核心',
    description: '消费习惯与俄罗斯高度一致，俄语无缝复用，家居日用、母婴与3C配件转化率高',
    logisticsLeadDays: 'GLS 直发 13–19 天',
    portRoute: '中欧班列 / 经莫斯科枢纽转明斯克',
    currency: '白俄罗斯卢布',
    currencyCode: 'BYN',
    currencySymbol: 'Br',
    dataSources: ['Yandex Wordstat', 'Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Wildberries', '21vek.by'],
    climateOffsetNote: '温和大陆性湿润气候，秋冬多雨雪，防雨保暖标品稳健',
  },
  {
    id: 'uz',
    name: '乌兹别克斯坦',
    shortName: '乌兹别克斯坦',
    flag: '🇺🇿',
    regionGroup: '中亚市场',
    description: '中亚人口最多(3600万+)、年轻消费爆发最快；手机配件、家居小家电与轻服饰需求旺',
    logisticsLeadDays: 'GLS 直发 9–15 天',
    portRoute: '喀什 / 霍尔果斯陆空联运至塔什干',
    currency: '乌兹别克斯坦苏姆',
    currencyCode: 'UZS',
    currencySymbol: 'soʻm',
    dataSources: ['Google Trends', 'Yandex Wordstat', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Uzum Market', 'Wildberries'],
    climateOffsetNote: '夏长酷热(40°C+)冬短温和，防晒、降温与夏季家居窗口比俄提前1.5个月',
  },
  {
    id: 'az',
    name: '阿塞拜疆',
    shortName: '阿塞拜疆',
    flag: '🇦🇿',
    regionGroup: '高加索市场',
    description: '高加索经济领头羊，巴库消费力强；3月诺鲁孜节(Novruz)大促与时尚美妆/3C需求突出',
    logisticsLeadDays: 'GLS 直发 12–18 天',
    portRoute: '跨里海走廊 / 航空直发巴库',
    currency: '阿塞拜疆马纳特',
    currencyCode: 'AZN',
    currencySymbol: '₼',
    dataSources: ['Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Umico', 'Trendyol AZ'],
    climateOffsetNote: '里海沿岸温和少雪，春暖早、夏季炎热多风',
  },
  {
    id: 'am',
    name: '亚美尼亚',
    shortName: '亚美尼亚',
    flag: '🇦🇲',
    regionGroup: '高加索市场',
    description: '欧亚经济联盟成员，俄语普及度高，埃里温年轻群体偏爱3C数码、汽车配件与家居好物',
    logisticsLeadDays: 'GLS 直发 13–19 天',
    portRoute: '航空专线 / 经格鲁吉亚或俄罗斯转运至埃里温',
    currency: '亚美尼亚德拉姆',
    currencyCode: 'AMD',
    currencySymbol: '֏',
    dataSources: ['Google Trends', 'Yandex Wordstat', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Wildberries', 'List.am'],
    climateOffsetNote: '高原大陆性气候，夏季干热、冬季寒冷昼夜温差大',
  },
  {
    id: 'ge',
    name: '格鲁吉亚',
    shortName: '格鲁吉亚',
    flag: '🇬🇪',
    regionGroup: '高加索市场',
    description: '黑海旅游与数字游民聚集地，对英语/俄语双语商品接受度高，户外文旅与3C活跃',
    logisticsLeadDays: 'GLS 直发 12–18 天',
    portRoute: '乌鲁木齐空运 / 跨里海通道至第比利斯',
    currency: '格鲁吉亚拉里',
    currencyCode: 'GEL',
    currencySymbol: '₾',
    dataSources: ['Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Veli.store', 'Extra.ge'],
    climateOffsetNote: '气候温和湿润（黑海亚热带+山地），四季旅游与轻户外需求强',
  },
  {
    id: 'kg',
    name: '吉尔吉斯斯坦',
    shortName: '吉尔吉斯斯坦',
    flag: '🇰🇬',
    regionGroup: '中亚市场',
    description: '紧邻中国新疆，陆运成本最低、跨境直发时效最快，性价比日用百货与汽配需求旺盛',
    logisticsLeadDays: 'GLS 直发 5–10 天（新疆口岸直达）',
    portRoute: '吐尔尕特 / 伊尔克什坦口岸直达比什凯克',
    currency: '吉尔吉斯斯坦索姆',
    currencyCode: 'KGS',
    currencySymbol: 'с',
    dataSources: ['Google Trends', 'Yandex Wordstat', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Wildberries', 'Lalafo'],
    climateOffsetNote: '山地大陆性气候，冬季寒冷干燥，户外保暖与五金汽配刚需',
  },
  {
    id: 'mn',
    name: '蒙古',
    shortName: '蒙古',
    flag: '🇲🇳',
    regionGroup: '东亚邻国',
    description: '距中国最近且极寒超长冬季(-35°C)；2月白月节(Tsagaan Sar)与7月那达慕(Naadam)爆发',
    logisticsLeadDays: 'GLS 直发 5–9 天（二连浩特口岸直通）',
    portRoute: '二连浩特 → 扎门乌德 → 乌兰巴托铁路/公路',
    currency: '蒙古图格里克',
    currencyCode: 'MNT',
    currencySymbol: '₮',
    dataSources: ['Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Shoppy.mn', 'Toki'],
    climateOffsetNote: '全年近7个月供暖期，极寒保暖、防风户外与汽车低温启动刚需极强',
  },
  {
    id: 'tm',
    name: '土库曼斯坦',
    shortName: '土库曼斯坦',
    flag: '🇹🇲',
    regionGroup: '中亚市场',
    description: '中亚新兴蓝海市场，跨境直发供给稀缺，家居装饰、厨房小家电与夏季防晒刚需明显',
    logisticsLeadDays: 'GLS 直发 14–22 天',
    portRoute: '霍尔果斯经哈/乌陆空通道至阿什哈巴德',
    currency: '土库曼斯坦马纳特',
    currencyCode: 'TMT',
    currencySymbol: 'm',
    dataSources: ['Google Trends', 'Lotmi GLS'],
    localPlatforms: ['Lotmi', 'Ynamdar'],
    climateOffsetNote: '典型干旱荒漠气候，夏季酷热(42°C+)，降温、遮阳与加湿需求常年偏高',
  },
];

/**
 * 各国特色增补节日（按国家注入对应月份，凸显十国差异化机会）
 */
const COUNTRY_SPECIAL_HOLIDAYS: Partial<Record<LotmiCountryId, Record<number, Holiday[]>>> = {
  kz: {
    3: [
      {
        name: '纳吾肉孜节 (Наурыз · 哈萨克斯坦春节)',
        ruName: 'Наурыз мейрамы',
        date: '03-21 ~ 03-23',
        importance: 'S',
        summary: '中亚最隆重的传统新年，连休多日，家庭宴客、传统礼赠、厨具餐具与家居焕新全面爆发。',
        categories: ['中亚宴客大托盘/茶具礼盒', '民族风刺绣桌布/抱枕', '儿童节庆礼服', '家用小家电礼盒'],
        culturalElements: ['哈萨克传统几何纹样(Ою-өрнек)', '青绿/金黄春回大地配色', '清真饮食与茶文化礼仪'],
        keywords: [
          { ru: 'подарок на наурыз', cn: '纳吾肉孜节礼物', intent: '送礼', source: 'Yandex Wordstat' },
          { ru: 'посуда для бешбармака', cn: '手抓肉宴客大盘', intent: '刚需', source: 'Google Trends' },
          { ru: 'чайный сервиз подарочный', cn: '礼盒茶具套装', intent: '送礼', source: 'Yandex Wordstat' },
        ],
        operationTip: '3月1日–18日为黄金备货直发窗口，GLS 走霍尔果斯口岸7–12天可达阿拉木图。',
      },
    ],
    12: [
      {
        name: '哈萨克斯坦独立日',
        ruName: 'День Независимости Казахстана',
        date: '12-16',
        importance: 'A',
        summary: '衔接12月新年采购高峰，带动冬装、数码与家庭聚会消费提前释放。',
        categories: ['冬季加厚羽绒服', '聚会投影仪/音箱', '新年礼盒'],
        keywords: [{ ru: 'подарки на новый год алматы', cn: '阿拉木图新年礼物', intent: '热搜', source: 'Google Trends' }],
      },
    ],
  },
  uz: {
    3: [
      {
        name: '纳吾肉孜节 (Navroʻz · 乌兹别克春分新年)',
        ruName: 'Навруз (Navroʻz)',
        date: '03-21',
        importance: 'S',
        summary: '乌兹别克斯坦全年最大传统节日，家庭焕新、服饰鞋履、厨具与美妆礼赠集中爆发。',
        categories: ['高颜值茶具/咖啡具', '春季轻薄连衣裙/童装', '居家收纳/香薰礼盒'],
        culturalElements: ['传统伊卡特(Ikat)民族花纹', '春绿色与金色庆典元素'],
        keywords: [
          { ru: 'подарки на навруз ташкент', cn: '塔什干纳吾肉孜节礼物', intent: '送礼', source: 'Google Trends' },
          { ru: 'весеннее платье женское', cn: '女士春季连衣裙', intent: '热搜', source: 'Yandex Wordstat' },
        ],
      },
    ],
  },
  az: {
    3: [
      {
        name: '诺鲁孜节 (Novruz Bayramı)',
        ruName: 'Новруз Байрам',
        date: '03-20 ~ 03-24',
        importance: 'S',
        summary: '阿塞拜疆最重要法定长假，家家户户大扫除、烘焙甜点并互赠礼盒。',
        categories: ['烘焙模具/甜点礼盒', '高颜值家居装饰', '春季时尚配饰/太阳镜'],
        culturalElements: ['麦苗(Səməni)嫩绿色元素', '火焰与春分庆典意象'],
        keywords: [
          { ru: 'формы для выпечки пахлавы', cn: '巴克拉瓦甜点烘焙模', intent: '刚需', source: 'Google Trends' },
          { ru: 'подарки на новруз баку', cn: '巴库诺鲁孜节礼物', intent: '送礼', source: 'Google Trends' },
        ],
      },
    ],
  },
  mn: {
    2: [
      {
        name: '蒙古白月节 (Цагаан сар · 蒙古农历新年)',
        ruName: 'Цагаан сар (White Moon)',
        date: '02月 (农历正月初一)',
        importance: 'S',
        summary: '蒙古全年最大传统节日！家家户户拜年互赠实用礼盒、保暖服饰与茶具厨具。',
        categories: ['极寒羊绒/保暖内衣礼盒', '保温壶/茶具套装', '居家毛毯/地毯'],
        culturalElements: ['洁白与天蓝(Хадaг哈达)吉祥配色', '实用体面的多件装拜年礼'],
        keywords: [
          { ru: 'цагаан сар бэлэг (gifts)', cn: '白月节拜年礼物', intent: '送礼', source: 'Google Trends' },
          { ru: 'термос для чая монголия', cn: '大容量茶保温壶', intent: '刚需', source: 'Google Trends' },
        ],
        operationTip: '二连浩特口岸直通乌兰巴托仅 5–9 天，极寒期保暖与拜年礼盒动销极快。',
      },
    ],
    7: [
      {
        name: '那达慕大会 (Наадам · 蒙古国庆盛典)',
        ruName: 'Наадам (Naadam)',
        date: '07-11 ~ 07-15',
        importance: 'S',
        summary: '蒙古盛夏全民狂欢假期，自驾草原露营、户外遮阳与传统节庆穿搭迎来全年夏季峰值。',
        categories: ['户外露营帐篷/折叠椅', '草原防晒帽/墨镜', '车载冰箱/保温箱'],
        culturalElements: ['蓝天草原与骏马图腾', '轻户外防风防晒功能'],
        keywords: [
          { ru: 'camping tent mongolia naadam', cn: '那达慕露营帐篷', intent: '热搜', source: 'Google Trends' },
          { ru: 'палатка туристическая', cn: '户外露营帐篷', intent: '热搜', source: 'Google Trends' },
        ],
      },
    ],
  },
  kg: {
    3: [
      {
        name: '诺鲁孜节 (Нооруз)',
        ruName: 'Нооруз',
        date: '03-21',
        importance: 'S',
        summary: '吉尔吉斯斯坦全民迎春大节，带动家居厨房、服饰与礼品直发增长。',
        categories: ['厨房不锈钢锅具/餐具', '春季外套/童装', '实用礼盒'],
        keywords: [{ ru: 'подарок на нооруз бишкек', cn: '比什凯克诺鲁孜节礼物', intent: '送礼', source: 'Google Trends' }],
      },
    ],
  },
};

const ALL_MONTHS: Record<number, MonthlyData> = {
  ...RUSSIA_MONTHS_1_TO_6,
  ...RUSSIA_MONTHS_7_TO_12,
};

/**
 * 将原 Ozon 平台名统一映射为 Lotmi (原Ozon跨境)，并按所选国家叠加国家特色节点与气候/物流提示
 */
export function getLotmiCountryMonthData(countryId: LotmiCountryId, month: number): MonthlyData | null {
  const base = ALL_MONTHS[month];
  if (!base) return null;

  const country = LOTMI_COUNTRIES.find((c) => c.id === countryId) || LOTMI_COUNTRIES[0];
  const specialHolidays = COUNTRY_SPECIAL_HOLIDAYS[countryId]?.[month] || [];

  const updatedPromos = base.promos.map((p) => ({
    ...p,
    platform: p.platform === 'Ozon' ? 'Lotmi (原Ozon)' : p.platform,
    promoName: p.promoName.replace(/Ozon/gi, 'Lotmi'),
  }));

  const mergedHolidays = [...specialHolidays, ...base.holidays];

  const climateAdjusted = applyCountryClimate(countryId, month, base);

  if (countryId === 'ru') {
    return {
      ...climateAdjusted,
      holidays: mergedHolidays,
      promos: updatedPromos,
    };
  }

  if (countryId === 'all-10') {
    return {
      ...climateAdjusted,
      holidays: mergedHolidays,
      promos: updatedPromos,
      logisticsWindow: `【Lotmi 十国直发】${country.logisticsLeadDays}（${country.portRoute}）。`,
    };
  }

  return {
    ...climateAdjusted,
    logisticsWindow: `【${country.name} GLS 直发】${country.logisticsLeadDays}（${country.portRoute}）。支持国内主要城区上门揽收直发，大件重货建议提前 2 个月走陆运/铁运入区域仓。`,
    holidays: mergedHolidays,
    promos: updatedPromos,
  };
}
