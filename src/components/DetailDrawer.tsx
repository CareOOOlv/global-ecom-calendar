import { useState, useEffect, useMemo } from 'react';
import {
  X, Tag, Sparkles, Search, Copy, Check, Lightbulb,
  CalendarClock, Truck, Megaphone, CheckSquare, Square, Cpu, AlertTriangle, BarChart3, Flame,
} from 'lucide-react';
import type { DetailDrawerItem, KeywordRef, LotmiCountryId } from '@/types';
import VisualReferenceCard from '@/components/VisualReferenceCard';
import { getLinkedRecommendationRankings } from '@/data/categoryRankingsEngine';
import {
  enrichNodeWithLLM,
  loadLLMConfig,
  type StandardizedNodeEnrichment,
} from '@/services/llmEnrichService';

interface DetailDrawerProps {
  detail: DetailDrawerItem | null;
  countryId: LotmiCountryId;
  onClose: () => void;
  onOpenLLMSettings: () => void;
}

type InspectorTab = 'niche_rank' | 'overview' | 'seo' | 'timeline';

function getTitle(detail: DetailDrawerItem): string {
  return detail.kind === 'promo'
    ? `${detail.item.platform} · ${detail.item.promoName}`
    : detail.item.name;
}

function getSummaryText(detail: DetailDrawerItem): string {
  switch (detail.kind) {
    case 'holiday':
      return detail.item.summary || `${detail.monthName}欧亚重点节庆节点`;
    case 'activity':
      return detail.item.description;
    case 'promo':
      return detail.item.prepWindow || `${detail.item.platform} 平台大促档期：${detail.item.date}`;
    case 'procurement':
      return detail.item.reason;
  }
}

export default function DetailDrawer({ detail, countryId, onClose, onOpenLLMSettings }: DetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('niche_rank');
  const [rankScope, setRankScope] = useState<'niche' | 'general'>('niche');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [aiResult, setAiResult] = useState<StandardizedNodeEnrichment | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    if (!detail) return;
    // 点击热销品类/未来选品建议时默认首屏进入「推荐类目专属榜」，节日节点默认「视觉符号 & 文化」
    setActiveTab(detail.kind === 'procurement' ? 'niche_rank' : 'overview');
    setRankScope('niche');
    setAiResult(null);
    setAiError(null);
    const key = `checklist_${countryId}_${detail.month}_${getTitle(detail)}`;
    try {
      const saved = localStorage.getItem(key);
      setCheckedSteps(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedSteps({});
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detail, countryId, onClose]);

  const linkedRankings = useMemo(() => {
    if (!detail) return null;
    return getLinkedRecommendationRankings(detail, countryId);
  }, [detail, countryId]);

  if (!detail || !linkedRankings) return null;

  const title = getTitle(detail);
  const summary = getSummaryText(detail);
  const nextMonth = (detail.month % 12) + 1;

  const copyText = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(text);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const toggleChecklistItem = (id: string) => {
    const next = { ...checkedSteps, [id]: !checkedSteps[id] };
    setCheckedSteps(next);
    try {
      localStorage.setItem(`checklist_${countryId}_${detail.month}_${title}`, JSON.stringify(next));
    } catch { /* ignore */ }
  };

  const handleRunAI = async () => {
    const cfg = loadLLMConfig();
    if (!cfg.enabled || !cfg.apiKey) {
      onOpenLLMSettings();
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await enrichNodeWithLLM(cfg, title, detail.monthName, summary);
      setAiResult(res);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI 扩写失败');
    } finally {
      setAiLoading(false);
    }
  };

  const baseCategories =
    detail.kind === 'holiday' || detail.kind === 'activity' || detail.kind === 'promo' || detail.kind === 'procurement'
      ? detail.item.categories || []
      : [];

  const baseKeywords: KeywordRef[] =
    detail.kind === 'holiday' || detail.kind === 'activity' || detail.kind === 'procurement'
      ? detail.item.keywords || []
      : [];

  const culturalElements =
    detail.kind === 'holiday' || detail.kind === 'activity'
      ? detail.item.culturalElements || []
      : [];

  // 合并「节点核心词 + 推荐类目专属热搜词 + 俄语长尾修饰词」形成 14-18 个精准 SEO 词
  const expandedKeywords: KeywordRef[] = [];
  const seenRu = new Set<string>();
  const pushKw = (kw: KeywordRef) => {
    const norm = kw.ru.trim().toLowerCase();
    if (!seenRu.has(norm)) {
      seenRu.add(norm);
      expandedKeywords.push(kw);
    }
  };

  baseKeywords.forEach(pushKw);
  linkedRankings.recommendedKeywords.forEach((rk) => {
    pushKw({
      ru: rk.keywordRu,
      cn: rk.keywordCn,
      intent: '热搜',
      source: rk.source,
      monthlySearchVolume: rk.monthlySearchVolume,
      trendPct: rk.trendPct,
    });
  });
  if (baseKeywords[0]) {
    pushKw({ ru: `${baseKeywords[0].ru} подарочный набор`, cn: `${baseKeywords[0].cn} 礼盒装`, intent: '送礼' });
    pushKw({ ru: `${baseKeywords[0].ru} с доставкой`, cn: `${baseKeywords[0].cn} 跨境直发款`, intent: '长尾' });
  }
  if (aiResult) {
    aiResult.seoTitleTemplate.extraKeywords.forEach((k) => {
      pushKw({ ru: k.ru, cn: k.cn, intent: k.intent as KeywordRef['intent'] });
    });
  }

  const primaryKw = expandedKeywords[0];
  const secondaryKw = expandedKeywords[1] || expandedKeywords[0];
  const titleFormulas = aiResult
    ? [
        {
          label: 'AI 定制标题公式',
          ru: aiResult.seoTitleTemplate.formulaRu,
          cn: aiResult.seoTitleTemplate.formulaCn,
        },
      ]
    : [
        {
          label: 'Lotmi / WB 主推爆款公式（高搜词前置）',
          ru: primaryKw
            ? `${primaryKw.ru} — премиум качество, хит продаж на Lotmi и Wildberries`
            : `${title} — популярный товар, быстрая доставка`,
          cn: primaryKw
            ? `【核心词】${primaryKw.cn} — 精选高品质，Lotmi / WB 热卖爆款`
            : `【核心词】${title}热销款 — 快速配送`,
        },
        {
          label: '礼赠高转化公式（节庆溢价）',
          ru: primaryKw
            ? `Подарочный набор: ${primaryKw.ru} в красивой упаковке с открыткой`
            : `Подарочный набор на праздник — ${title}`,
          cn: primaryKw
            ? `【礼赠装】${primaryKw.cn} 精美礼盒包装+附赠贺卡`
            : `【礼赠装】节日定制礼盒 — ${title}`,
        },
        {
          label: '长尾精准引流公式（属性词组合）',
          ru: secondaryKw
            ? `${secondaryKw.ru} универсальный для дома, дачи и подарка близким`
            : `${title} для дома и семьи, универсальный размер`,
          cn: secondaryKw
            ? `【长尾词】${secondaryKw.cn} 家居/郊区别墅/亲友送礼通用款`
            : `【长尾词】${title} 家庭通用款`,
        },
      ];

  const defaultChecklist = detail.kind === 'procurement' && detail.isFuture
    ? [
        { id: 'c1', text: `【${detail.month}月全月】结合专属细分榜核对目标国价格带，完成工厂打样下单` },
        { id: 'c2', text: `【${detail.month}月末】核对欧规插头(Type C/F)、俄语说明书与防摔礼盒包装` },
        { id: 'c3', text: `【${nextMonth}月】通过 Lotmi GLS 跨境直发测款，爆品同步发大货至区域仓` },
        { id: 'c4', text: `【上架前】埋入专属俄语热搜词与 3 套标题公式，开启站内广告` },
      ]
    : [
        { id: 'c1', text: '核对 Lotmi GLS 直发库存与本地仓现货，确保节前 7–10 天不断货' },
        { id: 'c2', text: '主图植入目标国文化符号与高对比配色（避开宗教/政治禁忌）' },
        { id: 'c3', text: '将专属热搜词埋入商品标题前 60 字符与搜索属性栏' },
        { id: 'c4', text: '检查十国多币种定价与退货率风控，守住毛利底线' },
      ];

  const checklistItems = aiResult
    ? aiResult.actionChecklist.map((t, idx) => ({ id: `ai_${idx}`, text: t }))
    : defaultChecklist;

  const visualQueryText = `${title} ${culturalElements.join(' ')} ${baseCategories.join(' ')}`;

  const activeCategoryList =
    rankScope === 'niche' ? linkedRankings.recommendedCategories : linkedRankings.generalCategories;
  const activeKeywordList =
    rankScope === 'niche' ? linkedRankings.recommendedKeywords : linkedRankings.generalKeywords;

  const forecastSuffix = linkedRankings.isForecast ? '预测' : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-4xl max-h-[90vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--glass-border)' }}
      >
        {/* Top Header */}
        <div className="px-5 py-4 border-b flex items-start justify-between gap-3 shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white"
                style={{ background: 'var(--lotmi-blue)' }}>
                {detail.monthName} · {
                  detail.kind === 'holiday' ? '节日与文化节点' :
                  detail.kind === 'activity' ? '市场消费活动' :
                  detail.kind === 'promo' ? '平台大促节奏' :
                  detail.isFuture ? `选品开发预判 (瞄准 ${linkedRankings.targetMonth}月爆发)` : '当下热销品类'
                }
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full border font-medium"
                style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
                数据源：{linkedRankings.dataSources.join(' · ')}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-extrabold leading-snug" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleRunAI}
              disabled={aiLoading}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors hover:bg-[#005BFF]/10"
              style={{ borderColor: 'var(--tag-border)', color: 'var(--lotmi-blue)', background: 'var(--tag-bg)' }}
              title="使用已配置的 LLM 按固定 Schema 生成深度中俄双语方案"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{aiLoading ? 'AI 生成中...' : aiResult ? '重新生成 AI 方案' : 'AI 标准化扩写'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
              aria-label="关闭详情"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4 Navigation Tabs */}
        <div className="px-5 pt-2 border-b flex items-center gap-1.5 shrink-0 overflow-x-auto no-scrollbar" style={{ borderColor: 'var(--glass-border)' }}>
          {[
            { id: 'niche_rank', label: `推荐类目专属${forecastSuffix}榜 (${linkedRankings.recommendedCategories.length}类/${linkedRankings.recommendedKeywords.length}词)` },
            { id: 'overview', label: '视觉符号 & 文化避坑' },
            { id: 'seo', label: `SEO 词库 (${expandedKeywords.length}) & 标题公式` },
            { id: 'timeline', label: '备货时间轴 & 执行清单' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as InspectorTab)}
              className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[#005BFF] text-[#005BFF] dark:text-blue-400 dark:border-blue-400'
                  : 'border-transparent hover:opacity-80'
              }`}
              style={activeTab !== tab.id ? { color: 'var(--text-tertiary)' } : undefined}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {aiError && (
            <div className="p-3 rounded-xl border text-xs flex items-center gap-2 bg-[#F91155]/10 border-[#F91155]/25 text-[#F91155]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{aiError}</span>
            </div>
          )}

          {/* TAB 1: 推荐类目专属品类榜 & 热搜词榜（可一键切换通用大盘榜对比） */}
          {activeTab === 'niche_rank' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border"
                style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    <Flame className="w-4 h-4 shrink-0" style={{ color: 'var(--lotmi-magenta)' }} />
                    <span>关联类目簇：{linkedRankings.clusterName}</span>
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                    {linkedRankings.isForecast
                      ? `已自动对齐目标爆发月份（${linkedRankings.targetMonth}月）的细分品类预测榜与精准热搜预测词`
                      : `已深度匹配当前推荐节点的细分热卖品类榜与精准俄语热搜词`}
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-xl border shrink-0" style={{ borderColor: 'var(--glass-border)', background: 'var(--bg-base)' }}>
                  <button
                    onClick={() => setRankScope('niche')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      rankScope === 'niche' ? 'bg-[#005BFF] text-white shadow-sm' : ''
                    }`}
                    style={rankScope !== 'niche' ? { color: 'var(--text-secondary)' } : undefined}
                  >
                    推荐类目专属{forecastSuffix}榜
                  </button>
                  <button
                    onClick={() => setRankScope('general')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      rankScope === 'general' ? 'bg-[#005BFF] text-white shadow-sm' : ''
                    }`}
                    style={rankScope !== 'general' ? { color: 'var(--text-secondary)' } : undefined}
                  >
                    {linkedRankings.targetMonth}月通用大盘{forecastSuffix}榜
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* 左侧：细分品类榜单 */}
                <div className="rounded-xl p-3.5 border space-y-2.5" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                  <div className="flex items-center justify-between text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    <span className="flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4" style={{ color: 'var(--lotmi-blue)' }} />
                      {rankScope === 'niche' ? `推荐细分品类${forecastSuffix}榜` : `${linkedRankings.targetMonth}月通用类目${forecastSuffix}榜`} ({activeCategoryList.length})
                    </span>
                    <span className="text-[10px] font-normal" style={{ color: 'var(--text-tertiary)' }}>中位价 · 跨境 · 退货</span>
                  </div>
                  <div className="space-y-2 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
                    {activeCategoryList.map((cat, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl border space-y-1" style={{ borderColor: 'var(--glass-border)' }}>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className={`w-4 h-4 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                              idx < 3 ? 'bg-[#005BFF]/15 text-[#005BFF] dark:text-blue-400' : 'bg-black/5 dark:bg-white/10 text-gray-500'
                            }`}>{idx + 1}</span>
                            <span className="font-bold truncate" style={{ color: 'var(--text-primary)' }}>{cat.categoryName}</span>
                          </div>
                          <span className="shrink-0 text-[10px] font-bold px-1.5 py-0 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            +{cat.momGrowthPct}%
                          </span>
                        </div>
                        <div className="text-[10px] pl-5 truncate" style={{ color: 'var(--lotmi-blue)' }}>{cat.categoryNameRu}</div>
                        <div className="flex flex-wrap gap-x-2 text-[10px] pl-5" style={{ color: 'var(--text-tertiary)' }}>
                          <span>{cat.platform}</span>
                          <span>₽{cat.medianPriceRub.toLocaleString()}</span>
                          <span>跨境 {cat.crossBorderSharePct}%</span>
                          <span className={cat.returnCancelRatePct > 25 ? 'text-[#F91155] font-semibold' : ''}>退货 {cat.returnCancelRatePct}%</span>
                        </div>
                        <div className="text-[10px] pl-5 leading-snug" style={{ color: 'var(--text-secondary)' }}>
                          💡 {cat.stockAdvice}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 右侧：专属热搜词榜单 */}
                <div className="rounded-xl p-3.5 border space-y-2.5" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                  <div className="flex items-center justify-between text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    <span className="flex items-center gap-1.5">
                      <Search className="w-4 h-4" style={{ color: 'var(--lotmi-magenta)' }} />
                      {rankScope === 'niche' ? `推荐类目专属热搜${forecastSuffix}榜` : `${linkedRankings.targetMonth}月通用热搜${forecastSuffix}榜`} ({activeKeywordList.length})
                    </span>
                    <button
                      onClick={() => copyText(activeKeywordList.map(k => k.keywordRu).join('\n'))}
                      className="text-[10px] font-semibold flex items-center gap-1"
                      style={{ color: 'var(--lotmi-blue)' }}
                    >
                      {copiedKey === activeKeywordList.map(k => k.keywordRu).join('\n')
                        ? <><Check className="w-3 h-3" />已复制全部</>
                        : <><Copy className="w-3 h-3" />复制全部词</>}
                    </button>
                  </div>
                  <div className="space-y-1.5 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
                    {activeKeywordList.map((kw, idx) => (
                      <button
                        key={idx}
                        onClick={() => copyText(kw.keywordRu)}
                        className="w-full text-left p-2.5 rounded-xl border transition-colors hover:border-[#F91155]/35 hover:bg-black/[0.02] dark:hover:bg-white/[0.04]"
                        style={{ borderColor: 'var(--glass-border)' }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className={`w-4 h-4 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                              idx < 3 ? 'bg-[#F91155]/15 text-[#F91155]' : 'bg-black/5 dark:bg-white/10 text-gray-500'
                            }`}>{idx + 1}</span>
                            <span className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{kw.keywordRu}</span>
                          </div>
                          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold" style={{ color: 'var(--lotmi-magenta)' }}>
                            {copiedKey === kw.keywordRu ? <><Check className="w-3 h-3" />已复制</> : <><Copy className="w-3 h-3" />+{kw.trendPct}%</>}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] mt-0.5 gap-2 pl-5" style={{ color: 'var(--text-tertiary)' }}>
                          <span className="truncate">{kw.keywordCn}</span>
                          <span className="shrink-0">{(kw.monthlySearchVolume / 1000).toFixed(0)}k/月 · 空间{kw.marketSpaceIndex} · 转化{kw.conversionRatePct}%</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: 视觉符号 & 文化避坑 */}
          {activeTab === 'overview' && (
            <>
              <VisualReferenceCard titleText={visualQueryText} />

              <div className="p-3.5 rounded-xl border text-xs leading-relaxed"
                style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
                {summary}
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                  <Tag className="w-3.5 h-3.5" style={{ color: 'var(--lotmi-blue)' }} />
                  <span>节点适配品类</span>
                </div>
                {aiResult ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {aiResult.bilingualCategories.map((c, idx) => (
                      <div key={idx} className="p-3 rounded-xl border space-y-1.5"
                        style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                        <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{c.cnName}</div>
                        <div className="text-[11px] font-medium" style={{ color: 'var(--lotmi-blue)' }}>{c.ruName}</div>
                        <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>建议价：{c.priceRangeRub}</div>
                        <div className="text-[10px] leading-snug" style={{ color: 'var(--text-secondary)' }}>履约：{c.fulfillmentTip}</div>
                        <div className="text-[10px] text-amber-600 dark:text-amber-400 leading-snug">避坑：{c.riskWarning}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {baseCategories.map((cat, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl text-xs font-semibold border"
                        style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {(culturalElements.length > 0 || aiResult?.culturalDesignRules) && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                    <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--lotmi-magenta)' }} />
                    <span>文化元素与设计参考</span>
                  </div>
                  {aiResult ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {aiResult.culturalDesignRules.map((r, i) => (
                        <div key={i} className="p-3 rounded-xl border space-y-1"
                          style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                          <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                            {r.symbolCn} <span className="font-normal opacity-70">({r.symbolRu})</span>
                          </div>
                          <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{r.visualSpec}</div>
                          <div className="text-[10px] text-[#F91155]">禁忌：{r.tabooWarning}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-1.5">
                      {culturalElements.map((el, i) => (
                        <li key={i} className="text-xs leading-relaxed flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--lotmi-magenta)' }} />
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {((detail.kind === 'holiday' || detail.kind === 'promo') && detail.item.operationTip) && (
                <div className="p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2"
                  style={{ background: 'rgba(0,168,89,0.08)', borderColor: 'rgba(0,168,89,0.25)', color: 'var(--text-primary)' }}>
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
                  <span>{detail.item.operationTip}</span>
                </div>
              )}
            </>
          )}

          {/* TAB 3: SEO 词库 & 标题公式 */}
          {activeTab === 'seo' && (
            <>
              <div className="space-y-2.5">
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  Lotmi / Wildberries 俄语标题公式参考（含中文逐段对照）
                </div>
                {titleFormulas.map((tf, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border space-y-1.5" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold" style={{ color: 'var(--lotmi-blue)' }}>{tf.label}</span>
                      <button
                        onClick={() => copyText(tf.ru)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold"
                        style={{ color: 'var(--lotmi-blue)' }}
                      >
                        {copiedKey === tf.ru ? <><Check className="w-3.5 h-3.5" />已复制</> : <><Copy className="w-3.5 h-3.5" />复制俄语标题</>}
                      </button>
                    </div>
                    <div className="text-xs font-semibold p-2 rounded-lg bg-black/[0.03] dark:bg-white/[0.04]" style={{ color: 'var(--text-primary)' }}>
                      {tf.ru}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      中文对照：{tf.cn}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    <Search className="w-3.5 h-3.5" style={{ color: 'var(--lotmi-magenta)' }} />
                    <span>中俄双语 SEO 关键词库 ({expandedKeywords.length} 条)</span>
                  </div>
                  <button
                    onClick={() => copyText(expandedKeywords.map(k => k.ru).join('\n'))}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-colors hover:bg-[#005BFF]/10"
                    style={{ borderColor: 'var(--tag-border)', color: 'var(--lotmi-blue)' }}
                  >
                    {copiedKey === expandedKeywords.map(k => k.ru).join('\n')
                      ? <><Check className="w-3 h-3" />已复制全部</>
                      : <><Copy className="w-3 h-3" />复制全部词</>}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {expandedKeywords.map((kw, i) => (
                    <button
                      key={i}
                      onClick={() => copyText(kw.ru)}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left transition-colors hover:border-[#005BFF]/35 hover:bg-black/[0.02] dark:hover:bg-white/[0.04]"
                      style={{ borderColor: 'var(--glass-border)', background: 'var(--glass-bg)' }}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{kw.ru}</div>
                        <div className="text-[11px] mt-0.5 flex items-center gap-1.5" style={{ color: 'var(--text-tertiary)' }}>
                          <span className="truncate">{kw.cn}</span>
                          {kw.intent && (
                            <span className="px-1.5 py-0 rounded text-[10px] shrink-0" style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}>
                              {kw.intent}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px]" style={{ color: 'var(--lotmi-blue)' }}>
                        {copiedKey === kw.ru ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 4: 备货时间轴 & 执行清单 */}
          {activeTab === 'timeline' && (
            <>
              {detail.kind === 'procurement' && detail.isFuture && detail.item.targetOffsetMonths && (
                <div className="p-4 rounded-xl border space-y-3"
                  style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                  <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                    <CalendarClock className="w-4 h-4" style={{ color: 'var(--accent-green)' }} />
                    <span>Lotmi 跨境选品与 GLS 备货节奏（提前 {detail.item.targetOffsetMonths} 个月 · 持续 1 个月）</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                    <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--accent-green)', background: 'rgba(0,168,89,0.08)' }}>
                      <div className="font-bold" style={{ color: 'var(--accent-green)' }}>{detail.month}月全月</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>选品/打样/下单</div>
                    </div>
                    <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--lotmi-blue)', background: 'rgba(0,91,255,0.06)' }}>
                      <div className="font-bold" style={{ color: 'var(--lotmi-blue)' }}>{nextMonth}月</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>GLS直发测款/大货入仓</div>
                    </div>
                    <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--lotmi-magenta)', background: 'rgba(249,17,85,0.08)' }}>
                      <div className="font-bold" style={{ color: 'var(--lotmi-magenta)' }}>{linkedRankings.targetMonth}月</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>节点起量爆发</div>
                    </div>
                  </div>
                  {detail.item.logisticsTip && (
                    <div className="flex items-start gap-2 text-xs pt-1" style={{ color: 'var(--text-secondary)' }}>
                      <Truck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--lotmi-blue)' }} />
                      <span>{detail.item.logisticsTip}</span>
                    </div>
                  )}
                </div>
              )}

              {detail.kind === 'promo' && detail.item.prepWindow && (
                <div className="p-3.5 rounded-xl border text-xs flex items-start gap-2"
                  style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}>
                  <Megaphone className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--lotmi-magenta)' }} />
                  <div>
                    <div className="font-bold mb-0.5">大促备货与提报窗口</div>
                    <div style={{ color: 'var(--text-secondary)' }}>{detail.item.prepWindow}</div>
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs font-bold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                  运营执行清单 Checklist（勾选自动保存在本地）
                </div>
                <div className="space-y-2">
                  {checklistItems.map((c) => {
                    const checked = !!checkedSteps[c.id];
                    return (
                      <button
                        key={c.id}
                        onClick={() => toggleChecklistItem(c.id)}
                        className="w-full text-left flex items-start gap-2.5 p-3 rounded-xl border transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                        style={{ borderColor: 'var(--glass-border)', background: 'var(--glass-bg)' }}
                      >
                        {checked
                          ? <CheckSquare className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
                          : <Square className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--text-tertiary)' }} />}
                        <span className={`text-xs leading-relaxed ${checked ? 'line-through opacity-55' : ''}`} style={{ color: 'var(--text-primary)' }}>
                          {c.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
