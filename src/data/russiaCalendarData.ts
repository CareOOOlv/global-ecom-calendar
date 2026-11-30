import type { MonthlyData, PlatformMeta, RussiaZoneId, RussiaZoneInfo } from '@/types';
import { RUSSIA_MONTHS_1_TO_6 } from './russiaMonths1to6';
import { RUSSIA_MONTHS_7_TO_12 } from './russiaMonths7to12';

export const RUSSIA_PLATFORMS: PlatformMeta[] = [
  {
    id: 'Ozon',
    name: 'Ozon',
    tier: 'primary',
    logo: './logos/ozon.png',
    badgeColor: '#005BFF',
    description: '核心主力平台 · 跨境/FBO全覆盖',
  },
  {
    id: 'Wildberries',
    name: 'Wildberries',
    tier: 'primary',
    logo: './logos/wildberries.png',
    badgeColor: '#CB11AB',
    description: '核心主力平台 · 服饰/标品流量王',
  },
  {
    id: 'Yandex Market',
    name: 'Yandex Market',
    tier: 'supplementary',
    badgeColor: '#FFCC00',
    description: '补充平台 · 3C家电/搜索生态',
  },
  {
    id: 'AliExpress',
    name: 'AliExpress RU',
    tier: 'supplementary',
    logo: './logos/aliexpress.png',
    badgeColor: '#FF4747',
    description: '补充平台 · 跨境直邮性价比',
  },
  {
    id: 'Avito',
    name: 'Avito',
    tier: 'supplementary',
    badgeColor: '#00AAFF',
    description: '补充平台 · 本地现货/汽配工具',
  },
];

export const RUSSIA_ZONES: RussiaZoneInfo[] = [
  {
    id: 'all-russia',
    name: '全俄综合',
    shortName: '全俄综合',
    flag: '🇷🇺',
    description: '覆盖俄罗斯全境 11 个时区，统筹 Ozon / WB 全盘运营节奏与头程备货',
    logisticsLeadDays: '陆运 16–24 天 · 铁运 22–30 天',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
  },
  {
    id: 'central',
    name: '莫斯科与中央区',
    shortName: '莫斯科/中央区',
    flag: '🏛️',
    description: '全俄消费力与FBO核心仓群中心，时尚、美妆、3C、家居礼赠需求最集中',
    logisticsLeadDays: '陆运 16–22 天 · 空运 7–10 天',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
  },
  {
    id: 'northwest',
    name: '圣彼得堡与西北',
    shortName: '圣彼得堡/西北',
    flag: '⚓',
    description: '湿冷多风且白夜明显，防雨风衣、户外轻奢、文旅遮光用品表现突出',
    logisticsLeadDays: '陆运 18–25 天 · 莫斯科调拨 2–3 天',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
  },
  {
    id: 'ural-siberia',
    name: '乌拉尔与西伯利亚',
    shortName: '乌拉尔/西伯利亚',
    flag: '❄️',
    description: '冬季超长且极寒(-35°C)，入秋提前3周，极寒保暖、汽配防冻刚需极高',
    logisticsLeadDays: '陆运 12–18 天 · 铁运 16–22 天',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
  },
  {
    id: 'far-east',
    name: '远东地区',
    shortName: '远东地区',
    flag: '🚢',
    description: '距中国口岸最近，陆运/海铁时效最快，户外渔猎、汽配与实用家居接受度高',
    logisticsLeadDays: '陆运 7–12 天 · 补货周转最快',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
  },
  {
    id: 'south',
    name: '南部与北高加索',
    shortName: '南部/高加索',
    flag: '☀️',
    description: '春早夏长、气候温和，园艺、防晒、泳池与轻薄服饰窗口比全俄提前约1个月',
    logisticsLeadDays: '陆运 18–24 天 · 克拉斯诺达尔仓辐射',
    currency: '俄罗斯卢布',
    currencyCode: 'RUB',
    currencySymbol: '₽',
  },
];

const ALL_MONTHS: Record<number, MonthlyData> = {
  ...RUSSIA_MONTHS_1_TO_6,
  ...RUSSIA_MONTHS_7_TO_12,
};

const ZONE_SUBREGION_MATCH: Record<RussiaZoneId, string | null> = {
  'all-russia': null,
  central: '莫斯科与中央区',
  northwest: '圣彼得堡与西北',
  'ural-siberia': '乌拉尔与西伯利亚',
  'far-east': '远东地区',
  south: '南部与高加索',
};

/**
 * 按选定的俄罗斯联邦区返回当月数据：
 * 全俄综合展示 5 大区对比；单区视角优先突出该区气候、温带与物流窗口。
 */
export function getRussiaZoneMonthData(zoneId: RussiaZoneId, month: number): MonthlyData | null {
  const base = ALL_MONTHS[month];
  if (!base) return null;
  if (zoneId === 'all-russia') return base;

  const targetName = ZONE_SUBREGION_MATCH[zoneId];
  const matchedSub = base.subRegions?.find(s => s.name === targetName);
  if (!matchedSub) return base;

  const otherSubs = base.subRegions?.filter(s => s.name !== targetName) || [];
  return {
    ...base,
    climate: `${matchedSub.name} · ${matchedSub.climate}`,
    temperature: matchedSub.temperature,
    logisticsWindow: matchedSub.logisticsNote
      ? `【${matchedSub.name}提示】${matchedSub.logisticsNote}。${base.logisticsWindow}`
      : base.logisticsWindow,
    subRegions: [matchedSub, ...otherSubs],
  };
}
