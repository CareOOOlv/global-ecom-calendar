import type { RussiaZoneId } from '@/types';
import type { MarketIntelligencePayload, LogisticsAlert } from '@/types/marketData';
import { getSeasonalTrendsAndKeywords } from '@/data/seasonalMarketData';

const MARKET_API_BASE = import.meta.env.VITE_MARKET_API_BASE as string | undefined;

const BASE_LOGISTICS_ALERTS: Record<number, LogisticsAlert[]> = {
  1: [
    { routeName: '陆运/卡航 (满洲里→莫斯科)', estimatedDays: '16–22 天', status: '轻微拥堵', note: '俄新年长假(1.1–1.8)清关效率偏低，建议避开节前集中到港' },
    { routeName: '铁路集装箱 (中欧班列)', estimatedDays: '24–32 天', status: '畅通', note: '适合春季防雨/家居大件提前补库' },
    { routeName: '空运专线 (Ozon Global)', estimatedDays: '7–11 天', status: '畅通', note: '适合2.23/3.8礼盒急单补货' },
  ],
  2: [
    { routeName: '陆运/卡航 (满洲里→莫斯科)', estimatedDays: '15–20 天', status: '轻微拥堵', note: '叠加中国春节复工与俄2.23/3.8备货，舱位需提前锁定' },
    { routeName: '铁路集装箱 (中欧班列)', estimatedDays: '22–28 天', status: '畅通', note: '4–5月春耕/园艺大件需本月发运' },
    { routeName: '空运专线', estimatedDays: '6–10 天', status: '畅通', note: '3.8妇女节高客单饰品/美妆工具最后冲刺窗口' },
  ],
  3: [
    { routeName: '陆运/卡航 (西部/远东)', estimatedDays: '18–26 天', status: '预警', note: '俄多地"春融期"公路限重(Просушка дорог)，大件重货易延误' },
    { routeName: '铁路集装箱', estimatedDays: '22–28 天', status: '畅通', note: '不受公路春融限重影响，春夏大件优先走铁运' },
    { routeName: '空运专线', estimatedDays: '7–10 天', status: '畅通', note: '轻小件服饰/户外配饰稳妥补货' },
  ],
  4: [
    { routeName: '陆运/卡航', estimatedDays: '18–25 天', status: '轻微拥堵', note: '部分州春融限重持续至4月下旬，提前核对目的仓路径' },
    { routeName: '铁路集装箱', estimatedDays: '21–27 天', status: '畅通', note: '夏季露营/泳池/防晒主力货盘发运窗口' },
    { routeName: '远东海铁联运', estimatedDays: '18–24 天', status: '畅通', note: '远东仓补货性价比高' },
  ],
  5: [
    { routeName: '陆运/卡航', estimatedDays: '14–19 天', status: '畅通', note: '春融限重结束，全俄干线恢复常态时效' },
    { routeName: '铁路集装箱', estimatedDays: '20–26 天', status: '畅通', note: '8–9月返校季(Back to School)首批备货启动' },
    { routeName: '空运专线', estimatedDays: '6–9 天', status: '畅通', note: '夏季爆品快速追单' },
  ],
  6: [
    { routeName: '陆运/卡航', estimatedDays: '14–18 天', status: '畅通', note: '夏季路况最佳，FBO大仓周转顺畅' },
    { routeName: '铁路集装箱', estimatedDays: '20–25 天', status: '畅通', note: '9.1开学季文具/书包/童装集中发运' },
    { routeName: '空运专线', estimatedDays: '6–9 天', status: '畅通', note: '轻量高毛利夏装/防晒补单' },
  ],
  7: [
    { routeName: '陆运/卡航', estimatedDays: '14–19 天', status: '畅通', note: '8月换季前常规补库窗口' },
    { routeName: '铁路集装箱', estimatedDays: '21–27 天', status: '畅通', note: '9–10月早秋外套/保暖家居提前入仓' },
    { routeName: '空运专线', estimatedDays: '6–9 天', status: '畅通', note: '开学季急单测试' },
  ],
  8: [
    { routeName: '陆运/卡航', estimatedDays: '15–20 天', status: '畅通', note: '开学季末班补货，莫斯科仓入库预约开始趋紧' },
    { routeName: '铁路集装箱', estimatedDays: '22–28 天', status: '轻微拥堵', note: '11月黑五/双十一核心大货开始发运' },
    { routeName: '空运专线', estimatedDays: '7–10 天', status: '畅通', note: '秋装新款测款窗口' },
  ],
  9: [
    { routeName: '陆运/卡航', estimatedDays: '16–22 天', status: '轻微拥堵', note: '秋冬季重货（取暖器/羽绒服）发运量攀升' },
    { routeName: '铁路集装箱', estimatedDays: '23–30 天', status: '轻微拥堵', note: '11.11 / 黑五 / 12月新年大货关键发运月' },
    { routeName: '空运专线', estimatedDays: '7–10 天', status: '畅通', note: '适合高客单冬季爆款测款' },
  ],
  10: [
    { routeName: '陆运/卡航', estimatedDays: '18–25 天', status: '预警', note: '11月大促集中入仓，Ozon/WB核心仓排队卸货周期拉长' },
    { routeName: '铁路集装箱', estimatedDays: '25–34 天', status: '预警', note: '新年礼品/圣诞装饰最后铁运发运窗口' },
    { routeName: '空运专线', estimatedDays: '7–11 天', status: '轻微拥堵', note: '运费季节性上浮，适合高毛利急货' },
  ],
  11: [
    { routeName: '陆运/卡航', estimatedDays: '20–28 天', status: '预警', note: '暴雪天气+黑五/新年叠加，口岸与干线时效波动大' },
    { routeName: '铁路集装箱', estimatedDays: '26–35 天', status: '预警', note: '主要承接次年1–2月冬季延续品与2.23早鸟备货' },
    { routeName: '空运专线', estimatedDays: '8–12 天', status: '轻微拥堵', note: '新年礼盒/派对装饰最后直邮窗口' },
  ],
  12: [
    { routeName: '陆运/卡航', estimatedDays: '20–30 天', status: '预警', note: '临近俄新年假期(1.1停摆)，本月下旬清关与派送放缓' },
    { routeName: '铁路集装箱', estimatedDays: '25–33 天', status: '轻微拥堵', note: '提前发运2.23祖国保卫者日及3.8妇女节货盘' },
    { routeName: '空运专线', estimatedDays: '8–12 天', status: '轻微拥堵', note: '跨年礼盒最后补单' },
  ],
};


/**
 * 获取市场洞察数据（支持内置引擎与 Seerfar 数据中转 API 自动切换）
 */
export async function fetchMarketIntelligence(
  zoneId: RussiaZoneId,
  month: number
): Promise<MarketIntelligencePayload> {
  if (MARKET_API_BASE) {
    try {
      const url = `${MARKET_API_BASE.replace(/\/$/, '')}/market-intelligence?zone=${encodeURIComponent(zoneId)}&month=${month}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const remote = (await res.json()) as Partial<MarketIntelligencePayload>;
        if (remote.categoryTrends && remote.risingKeywords && remote.logisticsAlerts) {
          return {
            sourceMode: 'live',
            providerName: 'Seerfar Relay',
            updatedAt: remote.updatedAt || new Date().toISOString(),
            zoneId,
            month,
            categoryTrends: remote.categoryTrends,
            risingKeywords: remote.risingKeywords,
            logisticsAlerts: remote.logisticsAlerts,
          };
        }
      }
    } catch {
      // Fall back to built-in engine when relay is unreachable
    }
  }

  const seasonal = getSeasonalTrendsAndKeywords(month);
  const logistics = BASE_LOGISTICS_ALERTS[month] || BASE_LOGISTICS_ALERTS[1];

  return {
    sourceMode: 'mock',
    providerName: 'Built-in Seasonal Engine',
    updatedAt: new Date().toISOString(),
    zoneId,
    month,
    categoryTrends: seasonal.trends,
    risingKeywords: seasonal.keywords,
    logisticsAlerts: logistics,
  };
}
