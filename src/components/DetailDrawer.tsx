import { useState, useEffect, useMemo } from 'react';
import {
  X, Tag, Sparkles, Search, Copy, Check, Lightbulb,
  CalendarClock, Truck, Megaphone, CheckSquare, Square, Cpu, AlertTriangle, BarChart3,
} from 'lucide-react';
import type { DetailDrawerItem, KeywordRef } from '@/types';
import VisualReferenceCard from '@/components/VisualReferenceCard';
import { getSeasonalTrendsAndKeywords } from '@/data/seasonalMarketData';
import {
  enrichNodeWithLLM,
  loadLLMConfig,
  type StandardizedNodeEnrichment,
} from '@/services/llmEnrichService';

interface DetailDrawerProps {
  detail: DetailDrawerItem | null;
  onClose: () => void;
  onOpenLLMSettings: () => void;
}

type InspectorTab = 'overview' | 'seo' | 'timeline';

function getTitle(detail: DetailDrawerItem): string {
  return detail.kind === 'promo'
    ? `${detail.item.platform} · ${detail.item.promoName}`
    : detail.item.name;
}

function getSummaryText(detail: DetailDrawerItem): string {
  switch (detail.kind) {
    case 'holiday':
      return detail.item.summary || `${detail.monthName}俄罗斯重点节庆节点`;
    case 'activity':
      return detail.item.description;
    case 'promo':
      return detail.item.prepWindow || `${detail.item.platform} 平台大促档期：${detail.item.date}`;
    case 'procurement':
      return detail.item.reason;
  }
}

export default function DetailDrawer({ detail, onClose, onOpenLLMSettings }: DetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [aiResult, setAiResult] = useState<StandardizedNodeEnrichment | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    if (!detail) return;
    setActiveTab('overview');
    setAiResult(null);
    setAiError(null);
    const key = `checklist_${detail.month}_${getTitle(detail)}`;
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
  }, [detail, onClose]);

  const monthMarket = useMemo(() => {
    if (!detail) return { trends: [], keywords: [] };
    return getSeasonalTrendsAndKeywords(detail.month);
  }, [detail]);

  if (!detail) return null;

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
      localStorage.setItem(`checklist_${detail.month}_${title}`, JSON.stringify(next));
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

  // 程序化扩充：合并节点核心词 + 俄语长尾修饰词 + 当月同频热搜词（12-16个）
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
  if (baseKeywords[0]) {
    pushKw({
      ru: `${baseKeywords[0].ru} подарочный набор`,
      cn: `${baseKeywords[0].cn} 礼盒装`,
      intent: '送礼',
    });
    pushKw({
      ru: `${baseKeywords[0].ru} недорого с доставкой`,
      cn: `${baseKeywords[0].cn} 高性价比包邮款`,
      intent: '长尾',
    });
  }
  if (baseKeywords[1]) {
    pushKw({
      ru: `${baseKeywords[1].ru} для дома и семьи`,
      cn: `${baseKeywords[1].cn} 家用款`,
      intent: '长尾',
    });
  }
  monthMarket.keywords.slice(0, 10).forEach((mk) => {
    pushKw({ ru: mk.keywordRu, cn: mk.keywordCn, intent: '热搜' });
  });
  if (aiResult) {
    aiResult.seoTitleTemplate.extraKeywords.forEach((k) => {
      pushKw({ ru: k.ru, cn: k.cn, intent: k.intent as KeywordRef['intent'] });
    });
  }

  // 3套中俄对照标题公式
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
          label: '主推爆款公式（高搜词前置）',
          ru: primaryKw
            ? `${primaryKw.ru} — премиум качество, хит продаж на Ozon и Wildberries`
            : `${title} — популярный товар, быстрая доставка`,
          cn: primaryKw
            ? `【核心词】${primaryKw.cn} — 精选高品质，Ozon/WB 热卖爆款`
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
        { id: 'c1', text: `【${detail.month}月全月】完成 Seerfar 竞品价格带核对与工厂打样下单` },
        { id: 'c2', text: `【${detail.month}月末】核对俄规插头(Type C/F)、俄语说明书与包装礼盒` },
        { id: 'c3', text: `【${nextMonth}月】安排中俄头程物流（铁运/卡航）发往莫斯科/叶卡捷琳堡 FBO 仓` },
        { id: 'c4', text: `【上架前】部署俄语 SEO 标题词库与 Ozon/WB 站内关键词广告` },
      ]
    : [
        { id: 'c1', text: '核对 FBO/FBS 现货库存，确保大促或节前 7–10 天不断货' },
        { id: 'c2', text: '主图植入对应俄语节日/场景卖点与本地化配色（避免文化禁忌）' },
        { id: 'c3', text: '将俄语热搜词埋入商品标题前 60 字符与搜索属性栏' },
        { id: 'c4', text: '检查活动折扣门槛与毛利率，避免大促亏本冲量' },
      ];

  const checklistItems = aiResult
    ? aiResult.actionChecklist.map((t, idx) => ({ id: `ai_${idx}`, text: t }))
    : defaultChecklist;

  const visualQueryText = `${title} ${culturalElements.join(' ')} ${baseCategories.join(' ')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-3xl max-h-[90vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--glass-border)' }}
      >
        {/* Top Header */}
        <div className="px-5 py-4 border-b flex items-start justify-between gap-3 shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}>
                {detail.monthName} · {
                  detail.kind === 'holiday' ? '节日与文化节点' :
                  detail.kind === 'activity' ? '市场消费活动' :
                  detail.kind === 'promo' ? '平台大促节奏' :
                  detail.isFuture ? '选品开发预判 (提前2–3月)' : '当下热销品类'
                }
              </span>
              {detail.kind === 'holiday' && (
                <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                  {detail.item.date} {detail.item.ruName ? `· ${detail.item.ruName}` : ''}
                </span>
              )}
              {detail.kind === 'promo' && (
                <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                  {detail.item.date} · {detail.item.tier === 'primary' ? '主营主力平台' : '补充渠道'}
                </span>
              )}
            </div>
            <h3 className="text-lg md:text-xl font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleRunAI}
              disabled={aiLoading}
              className="px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
              style={{ borderColor: 'var(--tag-border)', color: 'var(--tag-text)', background: 'var(--tag-bg)' }}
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

        {/* Navigation Tabs */}
        <div className="px-5 pt-2.5 border-b flex items-center gap-2 shrink-0 overflow-x-auto" style={{ borderColor: 'var(--glass-border)' }}>
          {[
            { id: 'overview', label: '视觉符号 & 选品矩阵' },
            { id: 'seo', label: `俄语 SEO 词库 (${expandedKeywords.length}) & 标题公式` },
            { id: 'timeline', label: '备货时间轴 & 执行清单' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as InspectorTab)}
              className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-purple-600 text-purple-600 dark:text-purple-400 dark:border-purple-400'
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
            <div className="p-3 rounded-xl border text-xs flex items-center gap-2 bg-red-500/10 border-red-500/25 text-red-600 dark:text-red-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{aiError}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <>
              <VisualReferenceCard titleText={visualQueryText} />

              <div className="p-3.5 rounded-xl border text-xs leading-relaxed"
                style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
                {summary}
              </div>

              {/* 适配商品类别 */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                  <Tag className="w-3.5 h-3.5" style={{ color: 'var(--accent-blue)' }} />
                  <span>节点适配品类</span>
                </div>

                {aiResult ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {aiResult.bilingualCategories.map((c, idx) => (
                      <div key={idx} className="p-3 rounded-xl border space-y-1.5"
                        style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                        <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{c.cnName}</div>
                        <div className="text-[11px] font-medium" style={{ color: 'var(--accent-purple)' }}>{c.ruName}</div>
                        <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>建议价：{c.priceRangeRub}</div>
                        <div className="text-[10px] leading-snug" style={{ color: 'var(--text-secondary)' }}>履约：{c.fulfillmentTip}</div>
                        <div className="text-[10px] text-amber-600 dark:text-amber-400 leading-snug">避坑：{c.riskWarning}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {baseCategories.map((cat, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl text-xs font-medium border"
                        style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* 当月关联热卖类目指标参考（程序化自动关联） */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                  <BarChart3 className="w-3.5 h-3.5" style={{ color: 'var(--accent-green)' }} />
                  <span>{detail.monthName}关联热卖类目指标参考（中俄双语）</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {monthMarket.trends.slice(0, 4).map((t, idx) => (
                    <div key={idx} className="p-3 rounded-xl border space-y-1"
                      style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>{t.categoryName}</span>
                        <span className="shrink-0 text-[10px] font-semibold px-1.5 py-0 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          +{t.momGrowthPct}%
                        </span>
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--accent-purple)' }}>{t.categoryNameRu}</div>
                      <div className="flex flex-wrap gap-x-2 text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
                        <span>{t.platform}</span>
                        <span>中位价 ₽{t.medianPriceRub.toLocaleString()}</span>
                        <span>跨境 {t.crossBorderSharePct}%</span>
                        <span>退货 {t.returnCancelRatePct}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 文化元素与避坑 */}
              {(culturalElements.length > 0 || aiResult?.culturalDesignRules) && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
                    <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-red)' }} />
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
                          <div className="text-[10px] text-red-500">禁忌：{r.tabooWarning}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-1.5">
                      {culturalElements.map((el, i) => (
                        <li key={i} className="text-xs leading-relaxed flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--accent-red)' }} />
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {((detail.kind === 'holiday' || detail.kind === 'promo') && detail.item.operationTip) && (
                <div className="p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2"
                  style={{ background: 'rgba(22,163,74,0.08)', borderColor: 'rgba(22,163,74,0.25)', color: 'var(--text-primary)' }}>
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
                  <span>{detail.item.operationTip}</span>
                </div>
              )}
            </>
          )}

          {activeTab === 'seo' && (
            <>
              {/* 3套双语标题公式 */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Ozon / Wildberries 俄语标题公式参考（含中文逐段对照）
                </div>
                {titleFormulas.map((tf, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border space-y-1.5" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold" style={{ color: 'var(--accent-purple)' }}>{tf.label}</span>
                      <button
                        onClick={() => copyText(tf.ru)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium"
                        style={{ color: 'var(--accent-purple)' }}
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

              {/* 12-16个双语关键词列表 */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    <Search className="w-3.5 h-3.5" style={{ color: 'var(--accent-purple)' }} />
                    <span>俄语热搜词与中文翻译对照 ({expandedKeywords.length} 条)</span>
                  </div>
                  <button
                    onClick={() => copyText(expandedKeywords.map(k => k.ru).join('\n'))}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium border flex items-center gap-1 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                    style={{ borderColor: 'var(--glass-border)', color: 'var(--accent-purple)' }}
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
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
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
                      <span className="shrink-0 text-[11px]" style={{ color: 'var(--accent-purple)' }}>
                        {copiedKey === kw.ru ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'timeline' && (
            <>
              {detail.kind === 'procurement' && detail.isFuture && detail.item.targetOffsetMonths && (
                <div className="p-4 rounded-xl border space-y-3"
                  style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
                  <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    <CalendarClock className="w-4 h-4" style={{ color: 'var(--accent-green)' }} />
                    <span>跨境选品与头程节奏（提前 {detail.item.targetOffsetMonths} 个月 · 持续 1 个月）</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                    <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--accent-green)', background: 'rgba(22,163,74,0.08)' }}>
                      <div className="font-bold" style={{ color: 'var(--accent-green)' }}>{detail.month}月全月</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>选品/打样/下单</div>
                    </div>
                    <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--glass-border)' }}>
                      <div className="font-bold" style={{ color: 'var(--text-primary)' }}>{nextMonth}月</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>头程发运/入FBO</div>
                    </div>
                    <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--accent-red)', background: 'rgba(220,38,38,0.08)' }}>
                      <div className="font-bold" style={{ color: 'var(--accent-red)' }}>
                        {((detail.month + detail.item.targetOffsetMonths - 1) % 12) + 1}月
                      </div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>节点起量爆发</div>
                    </div>
                  </div>
                  {detail.item.logisticsTip && (
                    <div className="flex items-start gap-2 text-xs pt-1" style={{ color: 'var(--text-secondary)' }}>
                      <Truck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-blue)' }} />
                      <span>{detail.item.logisticsTip}</span>
                    </div>
                  )}
                </div>
              )}

              {detail.kind === 'promo' && detail.item.prepWindow && (
                <div className="p-3.5 rounded-xl border text-xs flex items-start gap-2"
                  style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}>
                  <Megaphone className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                  <div>
                    <div className="font-semibold mb-0.5">大促备货与提报窗口</div>
                    <div style={{ color: 'var(--text-secondary)' }}>{detail.item.prepWindow}</div>
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs font-semibold mb-2.5" style={{ color: 'var(--text-primary)' }}>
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
