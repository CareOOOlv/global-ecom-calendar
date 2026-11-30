import type { RussiaZoneId } from './index';

/**
 * Seerfar (www.seerfar.cn) 对齐的外部市场数据中转接口标准
 * 后续在数据中转服务中抓取 Seerfar 的「热销类目 / 市场热词 / 物流时效」接口后，
 * 按此结构输出即可实现 1:1 无缝对接。
 */
export interface CategoryTrendMetric {
  categoryName: string;
  categoryNameRu: string;
  platform: 'Ozon' | 'Wildberries' | 'Yandex Market' | 'All';
  heatIndex: number; // 0 - 100
  momGrowthPct: number; // 销售额/销量环比增长 %
  medianPriceRub: number; // 中位数价格 (₽)
  crossBorderSharePct: number; // 跨境商品份额 (%) - 对齐 Seerfar 类目榜单
  returnCancelRatePct: number; // 退货取消率 (%) - 对齐 Seerfar 选品风险指标
  seasonalityTag: '旺季·强季节' | '过渡期·起量' | '淡季·蓄水' | '常青·弱季节';
  competitionLevel: '低' | '中' | '高';
  stockAdvice: string;
}

export interface KeywordInsight {
  keywordRu: string;
  keywordCn: string;
  monthlySearchVolume: number; // 月搜热度
  trendPct: number; // 搜索增长 %
  marketSpaceIndex: number; // 市场空间(供需比) - 对齐 Seerfar 市场热词
  avgPriceRub: number; // Top100 平均价格 (₽)
  conversionRatePct: number; // 转化率 (%)
  platform: 'Ozon' | 'Wildberries';
  conversionHint?: string;
}

export interface LogisticsAlert {
  routeName: string; // 如：满洲里陆运 / 中欧班列 / 空运专线
  estimatedDays: string;
  status: '畅通' | '轻微拥堵' | '预警';
  note: string;
}

export interface MarketIntelligencePayload {
  sourceMode: 'mock' | 'live';
  providerName: 'Seerfar Relay' | 'Built-in Seasonal Engine';
  updatedAt: string;
  zoneId: RussiaZoneId;
  month: number;
  categoryTrends: CategoryTrendMetric[];
  risingKeywords: KeywordInsight[];
  logisticsAlerts: LogisticsAlert[];
}
