import type { LotmiCountryId, DataSourceTag } from './index';

/**
 * 多源欧亚十国市场数据中转接口标准 (Seerfar + Yandex Wordstat + Google Trends)
 * 后续在数据中转服务中按国家路由抓取：
 * - 俄罗斯/独联体：Seerfar + Yandex Wordstat
 * - 中亚/高加索/蒙古：Google Trends + Yandex Wordstat + Lotmi 平台热榜
 */
export interface CategoryTrendMetric {
  categoryName: string;
  categoryNameRu: string;
  platform: 'Lotmi (原Ozon)' | 'Wildberries' | 'Yandex Market' | 'All';
  heatIndex: number; // 0 - 100
  momGrowthPct: number; // 环比增长 %
  medianPriceRub: number; // 折合卢布中位数价格 (₽)
  crossBorderSharePct: number; // 跨境直发份额 (%)
  returnCancelRatePct: number; // 退货取消率 (%)
  seasonalityTag: '旺季·强季节' | '过渡期·起量' | '淡季·蓄水' | '常青·弱季节';
  competitionLevel: '低' | '中' | '高';
  stockAdvice: string;
  source?: DataSourceTag;
}

export interface KeywordInsight {
  keywordRu: string;
  keywordCn: string;
  monthlySearchVolume: number;
  trendPct: number;
  marketSpaceIndex: number;
  avgPriceRub: number;
  conversionRatePct: number;
  platform: 'Lotmi (原Ozon)' | 'Wildberries';
  source?: DataSourceTag;
  conversionHint?: string;
}

export interface LogisticsAlert {
  routeName: string;
  estimatedDays: string;
  status: '畅通' | '轻微拥堵' | '预警';
  note: string;
}

export interface MarketIntelligencePayload {
  sourceMode: 'mock' | 'live';
  providerName: string;
  dataSources: DataSourceTag[];
  updatedAt: string;
  countryId: LotmiCountryId;
  month: number;
  categoryTrends: CategoryTrendMetric[];
  risingKeywords: KeywordInsight[];
  logisticsAlerts: LogisticsAlert[];
}
