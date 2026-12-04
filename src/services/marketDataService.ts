import type { LotmiCountryId } from '@/types';
import type { MarketIntelligencePayload, LogisticsAlert } from '@/types/marketData';
import { getSeasonalTrendsAndKeywords } from '@/data/seasonalMarketData';
import { LOTMI_COUNTRIES } from '@/data/lotmiCountriesData';

const MARKET_API_BASE = import.meta.env.VITE_MARKET_API_BASE as string | undefined;

function buildCountryLogisticsAlerts(countryId: LotmiCountryId, month: number): LogisticsAlert[] {
  const country = LOTMI_COUNTRIES.find((c) => c.id === countryId) || LOTMI_COUNTRIES[0];
  const isPeak = month === 11 || month === 12 || month === 10;
  const isSpringThaw = (month === 3 || month === 4) && (countryId === 'ru' || countryId === 'by' || countryId === 'all-10');

  return [
    {
      routeName: `Lotmi 官方 GLS 跨境直发 (${country.shortName})`,
      estimatedDays: country.logisticsLeadDays.split('·')[0].trim(),
      status: isPeak ? '轻微拥堵' : '畅通',
      note: `${country.portRoute}；支持国内主要城区上门揽收或入 Lotmi 国内履约仓直发十国。`,
    },
    {
      routeName: isSpringThaw ? '陆运/卡航干线 (春融限重期)' : '中亚/欧亚陆运与铁路集装箱',
      estimatedDays: isPeak ? '22–32 天' : '16–26 天',
      status: isSpringThaw || isPeak ? '预警' : '畅通',
      note: isSpringThaw
        ? '3–4月俄/独联体公路春融限重，大件重货建议改走中欧班列铁路集装箱'
        : '适合高动销标品及季节大件提前2个月备货至区域仓',
    },
    {
      routeName: '空运快线 (高客单/节庆急单)',
      estimatedDays: isPeak ? '8–12 天' : '6–9 天',
      status: isPeak ? '轻微拥堵' : '畅通',
      note: '适合 2.23 / 3.8 / 纳吾肉孜节 / 新年礼盒等短周期爆发品快速补单',
    },
  ];
}

/**
 * 获取欧亚十国多源市场洞察数据（Seerfar + Yandex Wordstat + Google Trends + Lotmi GLS）
 * 配置 VITE_MARKET_API_BASE 后可自动切换至自建多源数据中转服务。
 */
export async function fetchMarketIntelligence(
  countryId: LotmiCountryId,
  month: number
): Promise<MarketIntelligencePayload> {
  const country = LOTMI_COUNTRIES.find((c) => c.id === countryId) || LOTMI_COUNTRIES[0];

  if (MARKET_API_BASE) {
    try {
      const url = `${MARKET_API_BASE.replace(/\/$/, '')}/market-intelligence?country=${encodeURIComponent(countryId)}&month=${month}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const remote = (await res.json()) as Partial<MarketIntelligencePayload>;
        if (remote.categoryTrends && remote.risingKeywords && remote.logisticsAlerts) {
          return {
            sourceMode: 'live',
            providerName: remote.providerName || 'Lotmi Multi-Source Relay',
            dataSources: remote.dataSources || country.dataSources,
            updatedAt: remote.updatedAt || new Date().toISOString(),
            countryId,
            month,
            categoryTrends: remote.categoryTrends,
            risingKeywords: remote.risingKeywords,
            logisticsAlerts: remote.logisticsAlerts,
          };
        }
      }
    } catch {
      // Fall back to built-in multi-source engine
    }
  }

  const seasonal = getSeasonalTrendsAndKeywords(month);
  const primarySrc = country.dataSources[0] || 'Google Trends';

  return {
    sourceMode: 'mock',
    providerName: `${country.dataSources.join(' + ')} 融合引擎`,
    dataSources: country.dataSources,
    updatedAt: new Date().toISOString(),
    countryId,
    month,
    categoryTrends: seasonal.trends.map((t) => ({ ...t, source: primarySrc })),
    risingKeywords: seasonal.keywords.map((k) => ({ ...k, source: primarySrc })),
    logisticsAlerts: buildCountryLogisticsAlerts(countryId, month),
  };
}
