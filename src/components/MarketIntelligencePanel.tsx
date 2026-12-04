import { useEffect, useState, useMemo } from 'react';
import { BarChart3, Search, Truck, Copy, Check, ChevronDown, ChevronUp, Database } from 'lucide-react';
import type { LotmiCountryId } from '@/types';
import type { MarketIntelligencePayload } from '@/types/marketData';
import { fetchMarketIntelligence } from '@/services/marketDataService';

interface MarketIntelligencePanelProps {
  countryId: LotmiCountryId;
  countryName: string;
  month: number;
  monthLabel: string;
  isFutureMonth?: boolean;
}

export default function MarketIntelligencePanel({
  countryId,
  countryName,
  month,
  monthLabel,
  isFutureMonth = false,
}: MarketIntelligencePanelProps) {
  const [data, setData] = useState<MarketIntelligencePayload | null>(null);
  const [expanded, setExpanded] = useState(true);
  const [copiedKw, setCopiedKw] = useState<string | null>(null);
  const [platformFilter, setPlatformFilter] = useState<'All' | 'Lotmi (原Ozon)' | 'Wildberries'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchMarketIntelligence(countryId, month).then((res) => {
      if (!cancelled) setData(res);
    });
    return () => { cancelled = true; };
  }, [countryId, month]);

  const filteredTrends = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.categoryTrends.filter((t) => {
      const matchPlat = platformFilter === 'All' || t.platform === platformFilter || t.platform === 'All';
      const matchQ = !q || t.categoryName.toLowerCase().includes(q) || t.categoryNameRu.toLowerCase().includes(q);
      return matchPlat && matchQ;
    });
  }, [data, platformFilter, searchQuery]);

  const filteredKeywords = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.risingKeywords.filter((k) => {
      const matchPlat = platformFilter === 'All' || k.platform === platformFilter;
      const matchQ = !q || k.keywordRu.toLowerCase().includes(q) || k.keywordCn.toLowerCase().includes(q);
      return matchPlat && matchQ;
    });
  }, [data, platformFilter, searchQuery]);

  const handleCopy = (kw: string) => {
    navigator.clipboard?.writeText(kw);
    setCopiedKw(kw);
    setTimeout(() => setCopiedKw(null), 1500);
  };

  const handleCopyAllKeywords = () => {
    const allRu = filteredKeywords.map(k => k.keywordRu).join('\n');
    navigator.clipboard?.writeText(allRu);
    setCopiedKw('__ALL__');
    setTimeout(() => setCopiedKw(null), 1500);
  };

  if (!data) return null;

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center justify-between text-left transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
      >
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="w-7 h-7 rounded-lg lotmi-gradient-badge flex items-center justify-center text-white shrink-0">
            <Database className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs md:text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {monthLabel} · {countryName} {isFutureMonth ? '通用大盘趋势预测' : '通用大盘热榜'}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}>
              {data.categoryTrends.length} {isFutureMonth ? '预测类目' : '热卖类目'} · {data.risingKeywords.length} {isFutureMonth ? '预测热搜词' : '俄语热搜词'}
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
              data.sourceMode === 'live'
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                : 'bg-[#005BFF]/10 text-[#005BFF] dark:text-blue-400 border-[#005BFF]/25'
            }`}>
              {data.sourceMode === 'live'
                ? `实时多源中转 (${data.dataSources.join(' / ')})`
                : `多源标准: ${data.dataSources.join(' + ')}`}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs shrink-0" style={{ color: 'var(--text-tertiary)' }}>
          <span className="hidden sm:inline">{expanded ? '收起' : '展开'}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-2 border-t space-y-3" style={{ borderColor: 'var(--glass-border)' }}>
          {/* 筛选工具栏 */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(['All', 'Lotmi (原Ozon)', 'Wildberries'] as const).map((plat) => (
                <button
                  key={plat}
                  onClick={() => setPlatformFilter(plat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    platformFilter === plat
                      ? 'border-[#005BFF] bg-[#005BFF] text-white shadow-sm'
                      : 'border-transparent hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                  style={platformFilter !== plat ? { color: 'var(--text-secondary)' } : undefined}
                >
                  {plat === 'All' ? '全部平台' : plat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-tertiary)' }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="过滤类目或俄语/中文词..."
                  className="pl-7 pr-2.5 py-1 rounded-lg text-[11px] border w-44 sm:w-52 focus:outline-none focus:border-[#005BFF]"
                  style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
                />
              </div>
              <button
                onClick={handleCopyAllKeywords}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-colors hover:bg-[#005BFF]/10"
                style={{ borderColor: 'var(--tag-border)', color: 'var(--lotmi-blue)' }}
              >
                {copiedKw === '__ALL__' ? <><Check className="w-3 h-3" />已复制全部</> : <><Copy className="w-3 h-3" />复制全部词</>}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {/* 1. 通用大盘热卖品类榜 (5列) */}
            <div className="lg:col-span-5 rounded-xl p-3 border" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center justify-between text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                <div className="flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5" style={{ color: 'var(--lotmi-blue)' }} />
                  <span>{isFutureMonth ? '通用热卖品类预测榜' : '通用热卖品类 / 类目榜'} ({filteredTrends.length})</span>
                </div>
                <span className="text-[10px] font-normal" style={{ color: 'var(--text-tertiary)' }}>中位价 · 跨境 · 退货</span>
              </div>
              <div className="space-y-2 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
                {filteredTrends.map((t, i) => (
                  <div key={i} className="p-2 rounded-lg border space-y-1 transition-colors hover:border-[#005BFF]/30" style={{ borderColor: 'var(--glass-border)' }}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className={`w-4 h-4 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                          i < 3 ? 'bg-[#005BFF]/15 text-[#005BFF] dark:text-blue-400' : 'bg-black/5 dark:bg-white/10 text-gray-500'
                        }`}>
                          {i + 1}
                        </span>
                        <span className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{t.categoryName}</span>
                      </div>
                      <span className="shrink-0 text-[10px] font-bold px-1.5 py-0 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        +{t.momGrowthPct}%
                      </span>
                    </div>
                    <div className="text-[10px] truncate pl-5" style={{ color: 'var(--lotmi-blue)' }}>{t.categoryNameRu}</div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] pl-5" style={{ color: 'var(--text-tertiary)' }}>
                      <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>{t.platform}</span>
                      <span>₽{t.medianPriceRub.toLocaleString()}</span>
                      <span>跨境 {t.crossBorderSharePct}%</span>
                      <span className={t.returnCancelRatePct > 25 ? 'text-[#F91155] font-semibold' : ''}>
                        退货 {t.returnCancelRatePct}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. 通用大盘热搜词榜 (4列) */}
            <div className="lg:col-span-4 rounded-xl p-3 border" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center justify-between text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                <div className="flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5" style={{ color: 'var(--lotmi-magenta)' }} />
                  <span>{isFutureMonth ? '俄语热搜预测榜' : '俄语热搜榜单'} ({filteredKeywords.length})</span>
                </div>
                <span className="text-[10px] font-normal" style={{ color: 'var(--text-tertiary)' }}>点击单条复制</span>
              </div>
              <div className="space-y-1.5 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
                {filteredKeywords.map((kw, i) => (
                  <button
                    key={i}
                    onClick={() => handleCopy(kw.keywordRu)}
                    className="w-full text-left p-2 rounded-lg border transition-colors hover:border-[#F91155]/35 hover:bg-black/[0.02] dark:hover:bg-white/[0.04]"
                    style={{ borderColor: 'var(--glass-border)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className={`w-4 h-4 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                          i < 3 ? 'bg-[#F91155]/15 text-[#F91155]' : 'bg-black/5 dark:bg-white/10 text-gray-500'
                        }`}>
                          {i + 1}
                        </span>
                        <span className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{kw.keywordRu}</span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold" style={{ color: 'var(--lotmi-magenta)' }}>
                        {copiedKw === kw.keywordRu ? <><Check className="w-3 h-3" />已复制</> : <><Copy className="w-3 h-3" />+{kw.trendPct}%</>}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] mt-0.5 gap-1 pl-5" style={{ color: 'var(--text-tertiary)' }}>
                      <span className="truncate">{kw.keywordCn}</span>
                      <span className="shrink-0">{(kw.monthlySearchVolume / 1000).toFixed(0)}k · 空间{kw.marketSpaceIndex}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Lotmi GLS 跨境直发与物流时效 (3列) */}
            <div className="lg:col-span-3 rounded-xl p-3 border" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center gap-1.5 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                <Truck className="w-3.5 h-3.5" style={{ color: 'var(--accent-green)' }} />
                <span>GLS 跨境直发与头程时效</span>
              </div>
              <div className="space-y-2.5">
                {data.logisticsAlerts.map((l, i) => (
                  <div key={i} className="text-[11px] space-y-1 pb-2 last:pb-0 border-b last:border-b-0" style={{ borderColor: 'var(--glass-border)' }}>
                    <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>{l.routeName}</div>
                    <div>
                      <span className={`inline-block text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        l.status === '畅通'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : l.status === '轻微拥堵'
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                            : 'bg-[#F91155]/10 text-[#F91155]'
                      }`}>
                        {l.estimatedDays} · {l.status}
                      </span>
                    </div>
                    <p className="text-[10px] leading-snug" style={{ color: 'var(--text-tertiary)' }}>{l.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
