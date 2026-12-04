export type LotmiCountryId =
  | 'all-10'
  | 'ru'
  | 'kz'
  | 'by'
  | 'uz'
  | 'az'
  | 'am'
  | 'ge'
  | 'kg'
  | 'mn'
  | 'tm';

export type PlatformTier = 'primary' | 'supplementary';

export type DataSourceTag = 'Seerfar' | 'Yandex Wordstat' | 'Google Trends' | 'Lotmi GLS';

export interface PlatformMeta {
  id: string;
  name: string;
  tier: PlatformTier;
  logo?: string;
  badgeColor: string;
  description: string;
}

export interface KeywordRef {
  ru: string;
  cn: string;
  intent?: '热搜' | '长尾' | '送礼' | '刚需';
  source?: DataSourceTag;
  monthlySearchVolume?: number;
  trendPct?: number;
}

export interface Holiday {
  name: string;
  ruName?: string;
  date: string;
  importance: 'S' | 'A' | 'B';
  summary?: string;
  /** 适配商品类别 */
  categories: string[];
  /** 文化元素与设计参考 */
  culturalElements?: string[];
  /** 热搜词 / SEO 关键词支撑 */
  keywords: KeywordRef[];
  /** 运营与备货提示 */
  operationTip?: string;
}

export interface Activity {
  name: string;
  type: string;
  description: string;
  categories?: string[];
  culturalElements?: string[];
  keywords?: KeywordRef[];
}

export interface ProcurementItem {
  name: string;
  icon: string;
  reason: string;
  categories?: string[];
  keywords?: KeywordRef[];
  /** 仅用于选品开发建议：目标爆发月份偏移（2 或 3 个月后） */
  targetOffsetMonths?: 2 | 3;
  targetEvent?: string;
  logisticsTip?: string;
}

export interface PlatformPromo {
  platform: string;
  tier: PlatformTier;
  promoName: string;
  date: string;
  importance: 'S' | 'A' | 'B';
  prepWindow?: string;
  categories?: string[];
  operationTip?: string;
}

export interface SubRegionClimate {
  name: string;
  climate: string;
  temperature: string;
  logisticsNote?: string;
}

export interface MonthlyData {
  month: number;
  monthName: string;
  climate: string;
  temperature: string;
  climateIcon: string;
  weatherDetail: string;
  humidity: string;
  precipitation: string;
  wind: string;
  daylight: string;
  /** 气候与跨境直发物流窗口提示 */
  logisticsWindow: string;
  holidays: Holiday[];
  activities: Activity[];
  promos: PlatformPromo[];
  procurement: ProcurementItem[];
  futureProcurement: ProcurementItem[];
  subRegions?: SubRegionClimate[];
}

export interface LotmiCountryInfo {
  id: LotmiCountryId;
  name: string;
  shortName: string;
  flag: string;
  regionGroup: '欧亚十国' | '独联体核心' | '中亚市场' | '高加索市场' | '东亚邻国';
  description: string;
  logisticsLeadDays: string;
  portRoute: string;
  currency: string;
  currencyCode: string;
  currencySymbol: string;
  dataSources: DataSourceTag[];
  localPlatforms: string[];
  climateOffsetNote: string;
}

export type DetailDrawerItem =
  | { kind: 'holiday'; item: Holiday; month: number; monthName: string }
  | { kind: 'activity'; item: Activity; month: number; monthName: string }
  | { kind: 'promo'; item: PlatformPromo; month: number; monthName: string }
  | { kind: 'procurement'; item: ProcurementItem; month: number; monthName: string; isFuture: boolean };
