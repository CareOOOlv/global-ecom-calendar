import { useState, useEffect } from 'react';
import { format, endOfMonth } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import {
  Thermometer, CloudRain, Droplets, Wind, Sun, Star,
  Megaphone, Flame, Clock, CalendarDays, AlertCircle, Truck, ChevronRight, Sparkles,
} from 'lucide-react';
import DataCard from '@/components/DataCard';
import { ScrollArea } from '@/components/ScrollArea';
import { getIcon, getImportanceColor } from '@/lib/icons';
import { getCountdown, type CountdownResult } from '@/lib/countdown';
import { fetchWeatherForCity, type CityWeather } from '@/lib/weather';
import { WEATHER_CITIES } from '@/data/weatherCities';
import type { DetailDrawerItem, LotmiCountryId, MonthlyData } from '@/types';

interface LoadedMonth {
  date: Date;
  data: MonthlyData;
  isStartMonth: boolean;
}

interface MonthSectionProps {
  item: LoadedMonth;
  countryName: string;
  countryId: LotmiCountryId;
  theme: string;
  onSelectDetail: (detail: DetailDrawerItem) => void;
}

function urgencyColors(urgency: CountdownResult['urgency'], isPast: boolean) {
  if (isPast) return 'bg-gray-100 text-gray-400 border-gray-200 dark:bg-white/5 dark:text-white/40 dark:border-white/10';
  switch (urgency) {
    case 0: return 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-white/5 dark:text-white/50 dark:border-white/10';
    case 1: return 'bg-[#F91155]/10 text-[#F91155] border-[#F91155]/25';
    case 2: return 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30';
    case 3: default: return 'bg-slate-50 text-slate-500 border-slate-200 dark:bg-white/5 dark:text-white/60 dark:border-white/10';
  }
}

function CountdownBadge({ cd }: { cd: CountdownResult }) {
  if (!cd.isExact && cd.label === '当月') return null;
  if (cd.isPast && cd.daysLeft !== null && cd.daysLeft < -30) return null;

  return (
    <span className={`inline-flex items-center gap-0.5 px-1.5 py-0 rounded-[4px] text-[10px] font-medium border shrink-0 ${urgencyColors(cd.urgency, cd.isPast)}`}>
      <CalendarDays className="w-2.5 h-2.5" />
      {cd.label}
    </span>
  );
}

export default function MonthSection({ item, countryName, theme, onSelectDetail }: MonthSectionProps) {
  const { data, date, isStartMonth } = item;
  const [weatherMap, setWeatherMap] = useState<Record<string, CityWeather>>({});

  useEffect(() => {
    const cities = WEATHER_CITIES['russia'];
    if (!cities || cities.length === 0) return;
    let cancelled = false;
    (async () => {
      const results = await Promise.all(cities.map(fetchWeatherForCity));
      if (cancelled) return;
      const map: Record<string, CityWeather> = {};
      for (const r of results) map[r.city.locationId] = r;
      setWeatherMap(map);
    })();
    return () => { cancelled = true; };
  }, []);

  if (!data) return null;

  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();
  const itemYear = date.getFullYear();
  const itemMonth = date.getMonth();

  const monthDiff = (itemYear - curYear) * 12 + (itemMonth - curMonth);
  let relativeLabel: string;
  if (monthDiff === 0) relativeLabel = '当月';
  else if (monthDiff === 1) relativeLabel = '下个月';
  else if (monthDiff === -1) relativeLabel = '上个月';
  else if (monthDiff > 1) relativeLabel = `${monthDiff}个月后`;
  else relativeLabel = `${Math.abs(monthDiff)}个月前`;

  const monthEndDay = format(endOfMonth(date), 'MM.dd');
  const monthStartDay = format(date, 'MM.01');
  const m2 = ((data.month + 1) % 12) + 1;
  const m3 = ((data.month + 2) % 12) + 1;

  const holidaysWithCd = data.holidays.map(h => ({
    ...h,
    cd: getCountdown(h.date, itemYear, itemMonth + 1),
  }));

  const promosWithCd = data.promos.map(p => ({
    ...p,
    cd: getCountdown(p.date, itemYear, itemMonth + 1),
  }));

  const sortedHolidays = [...holidaysWithCd].sort((a, b) => {
    if (a.cd.isExact && b.cd.isExact) return (a.cd.daysLeft ?? 999) - (b.cd.daysLeft ?? 999);
    if (a.cd.isExact) return -1;
    if (b.cd.isExact) return 1;
    return a.cd.urgency - b.cd.urgency;
  });

  const sortedPromos = [...promosWithCd].sort((a, b) => {
    if (a.tier !== b.tier) return a.tier === 'primary' ? -1 : 1;
    if (a.cd.isExact && b.cd.isExact) return (a.cd.daysLeft ?? 999) - (b.cd.daysLeft ?? 999);
    return a.cd.urgency - b.cd.urgency;
  });

  return (
    <section className="mb-8">
      {/* 月份标题 */}
      <div className="flex items-center justify-between gap-3 mb-3.5 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full text-xs font-bold border"
            style={{
              background: isStartMonth ? 'rgba(249,17,85,0.12)' : 'rgba(0,91,255,0.10)',
              color: isStartMonth ? 'var(--lotmi-magenta)' : 'var(--lotmi-blue)',
              borderColor: isStartMonth ? 'rgba(249,17,85,0.28)' : 'rgba(0,91,255,0.25)',
            }}>
            {relativeLabel}
          </div>
          <h2 className="text-lg font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {format(date, 'yyyy年MM月', { locale: zhCN })} · {countryName}
          </h2>
        </div>
        <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
          点击任意节点或推荐品类，直接查看「推荐类目专属热榜」与「双语 SEO 词库」
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
        {/* 1. 气候与 GLS 物流窗口 */}
        <DataCard title="气候与物流窗口" icon={<Thermometer className="w-5 h-5" />} delay={0}>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {getIcon(data.climateIcon)}
              <span className="font-semibold text-xs leading-snug" style={{ color: 'var(--text-primary)' }}>{data.climate}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-tertiary)' }}>
              <Thermometer className="w-3.5 h-3.5 shrink-0" />
              <span>{data.temperature}</span>
            </div>
            <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{data.weatherDetail}</p>

            <div className="p-2 rounded-lg border text-[10px] leading-relaxed flex items-start gap-1.5"
              style={{ background: 'rgba(0,91,255,0.06)', borderColor: 'rgba(0,91,255,0.2)', color: 'var(--text-secondary)' }}>
              <Truck className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--lotmi-blue)' }} />
              <span>{data.logisticsWindow}</span>
            </div>

            {data.subRegions && data.subRegions.length > 0 && (
              <div className="space-y-1 pt-2 border-t" style={{ borderColor: 'var(--glass-border)' }}>
                {data.subRegions.slice(0, 4).map((sub, idx) => {
                  const cities = WEATHER_CITIES['russia'] || [];
                  const wCity = cities.find(c => sub.name.includes('莫斯科') && c.city === '莫斯科');
                  const w = wCity ? weatherMap[wCity.locationId]?.weather : undefined;
                  return (
                    <div key={idx} className="flex items-center gap-1.5 text-[10px]">
                      <span className="shrink-0 px-1.5 py-0.5 rounded border font-medium truncate max-w-[92px]"
                        style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
                        {sub.name}
                      </span>
                      {w && (
                        <span className="inline-flex items-center gap-0.5 shrink-0 px-1 rounded text-[10px]"
                          style={{ background: 'rgba(0,91,255,0.1)', color: 'var(--lotmi-blue)' }}>
                          {w.icon}{w.temp}°
                        </span>
                      )}
                      <span className="flex-1 text-right truncate tabular-nums" style={{ color: 'var(--text-tertiary)' }}>{sub.temperature}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-2 border-t text-[10px]" style={{ borderColor: 'var(--glass-border)', color: 'var(--text-tertiary)' }}>
              <div className="flex items-center gap-1"><Droplets className="w-3 h-3" />{data.humidity}</div>
              <div className="flex items-center gap-1"><CloudRain className="w-3 h-3" />{data.precipitation}</div>
              <div className="flex items-center gap-1"><Wind className="w-3 h-3" />{data.wind}</div>
              <div className="flex items-center gap-1"><Sun className="w-3 h-3" />{data.daylight}</div>
            </div>
          </div>
        </DataCard>

        {/* 2. 节日与文化节点 */}
        <DataCard title="节日与文化节点" icon={<Star className="w-5 h-5" />} delay={1}>
          <ScrollArea className="h-[275px] custom-scrollbar pr-2">
            <div className="space-y-1.5">
              {sortedHolidays.map((holiday, idx) => (
                <button
                  key={`h-${idx}`}
                  onClick={() => onSelectDetail({ kind: 'holiday', item: holiday, month: data.month, monthName: data.monthName })}
                  className="w-full text-left group flex items-start gap-2 p-2 rounded-lg border border-transparent transition-all hover:border-[#005BFF]/30 hover:bg-[#005BFF]/[0.03]"
                >
                  <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-bold border shrink-0 mt-0.5 ${getImportanceColor(holiday.importance, theme)}`}>
                    {holiday.importance}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>{holiday.name}</span>
                      <CountdownBadge cd={holiday.cd} />
                    </div>
                    <div className="text-[10px] mt-0.5 flex items-center justify-between gap-1" style={{ color: 'var(--text-tertiary)' }}>
                      <span>{holiday.date}</span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold opacity-80 group-hover:opacity-100" style={{ color: 'var(--lotmi-blue)' }}>
                        <Sparkles className="w-2.5 h-2.5" />
                        热榜/词库
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}

              {sortedHolidays.length > 0 && data.activities.length > 0 && (
                <div className="border-t my-1.5" style={{ borderColor: 'var(--glass-border)' }} />
              )}

              {data.activities.map((activity, idx) => (
                <button
                  key={`a-${idx}`}
                  onClick={() => onSelectDetail({ kind: 'activity', item: activity, month: data.month, monthName: data.monthName })}
                  className="w-full text-left group flex items-start gap-2 p-2 rounded-lg transition-colors hover:bg-[#005BFF]/[0.03]"
                >
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border mt-0.5 shrink-0"
                    style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
                    {activity.type}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium leading-tight flex items-center justify-between gap-1" style={{ color: 'var(--text-primary)' }}>
                      <span className="truncate">{activity.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-40 group-hover:opacity-100" />
                    </div>
                    <div className="text-[10px] mt-0.5 line-clamp-2" style={{ color: 'var(--text-tertiary)' }}>{activity.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </DataCard>

        {/* 3. 平台大促节奏 */}
        <DataCard title="平台大促节奏" icon={<Megaphone className="w-5 h-5" />} delay={2}>
          <ScrollArea className="h-[275px] custom-scrollbar pr-2">
            <div className="space-y-2">
              {sortedPromos.length === 0 && (
                <div className="flex flex-col items-center gap-1.5 py-6" style={{ color: 'var(--text-tertiary)' }}>
                  <AlertCircle className="w-6 h-6 opacity-30" />
                  <span className="text-xs">本月暂无大型促销</span>
                </div>
              )}
              {sortedPromos.map((promo, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectDetail({ kind: 'promo', item: promo, month: data.month, monthName: data.monthName })}
                  className="w-full text-left group p-2 rounded-lg border transition-all hover:shadow-sm hover:border-[#005BFF]/40"
                  style={{
                    borderColor: promo.tier === 'primary' ? 'rgba(0,91,255,0.22)' : 'var(--glass-border)',
                    background: promo.tier === 'primary' ? 'rgba(0,91,255,0.03)' : 'transparent',
                  }}
                >
                  <div className="flex items-start gap-2">
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-bold border shrink-0 mt-0.5 ${getImportanceColor(promo.importance, theme)}`}>
                      {promo.importance}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{promo.platform}</span>
                        <span className={`text-[9px] px-1 py-0 rounded font-semibold ${
                          promo.tier === 'primary'
                            ? 'bg-[#005BFF]/15 text-[#005BFF] dark:text-blue-400'
                            : 'bg-gray-500/10 text-gray-500 dark:text-gray-400'
                        }`}>
                          {promo.tier === 'primary' ? '主力' : '补充'}
                        </span>
                        <CountdownBadge cd={promo.cd} />
                      </div>
                      <div className="text-[11px] font-medium mt-0.5" style={{ color: 'var(--text-secondary)' }}>{promo.promoName}</div>
                      <div className="text-[10px] flex items-center justify-between mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                        <span>{promo.date}</span>
                        <ChevronRight className="w-3 h-3 opacity-40 group-hover:opacity-100" />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </DataCard>

        {/* 4. 当下热销 & 专属热榜入口 */}
        <DataCard title="当下热销 & 专属热榜" icon={<Flame className="w-5 h-5" />} delay={3}>
          <ScrollArea className="h-[275px] custom-scrollbar pr-2">
            <div className="space-y-2">
              {data.procurement.map((proc, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectDetail({ kind: 'procurement', item: proc, month: data.month, monthName: data.monthName, isFuture: false })}
                  className="w-full text-left group flex items-start gap-2 p-2 rounded-lg border border-transparent transition-all hover:border-[#F91155]/30 hover:bg-[#F91155]/[0.03]"
                >
                  <div className="mt-0.5 shrink-0" style={{ color: 'var(--lotmi-magenta)' }}>{getIcon(proc.icon)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{proc.name}</div>
                    <div className="text-[10px] mt-0.5 leading-snug" style={{ color: 'var(--text-tertiary)' }}>{proc.reason}</div>
                    <div className="mt-1 flex items-center justify-end text-[10px] font-semibold opacity-80 group-hover:opacity-100" style={{ color: 'var(--lotmi-magenta)' }}>
                      查看专属品类/热搜榜 <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </DataCard>

        {/* 5. 选品开发建议 (提前2-3个月，持续1个月) */}
        <DataCard title="选品开发建议 (提前2–3月)" icon={<Clock className="w-5 h-5" />} delay={4}>
          <div className="mb-2 px-2 py-1 rounded-lg border text-[10px] flex items-center justify-between gap-1"
            style={{ background: 'rgba(0,168,89,0.08)', borderColor: 'rgba(0,168,89,0.25)', color: 'var(--accent-green)' }}>
            <span className="font-bold">{monthStartDay}–{monthEndDay} 开发期</span>
            <span className="opacity-90">瞄准 {m2}月 / {m3}月</span>
          </div>
          <ScrollArea className="h-[238px] custom-scrollbar pr-2">
            <div className="space-y-2">
              {data.futureProcurement.map((fp, idx) => {
                const targetM = fp.targetOffsetMonths
                  ? ((data.month + fp.targetOffsetMonths - 1) % 12) + 1
                  : m2;
                return (
                  <button
                    key={idx}
                    onClick={() => onSelectDetail({ kind: 'procurement', item: fp, month: data.month, monthName: data.monthName, isFuture: true })}
                    className="w-full text-left group flex items-start gap-2 p-2 rounded-lg border border-transparent transition-all hover:border-emerald-500/35 hover:bg-emerald-500/[0.04]"
                  >
                    <div className="mt-0.5 shrink-0" style={{ color: 'var(--accent-green)' }}>{getIcon(fp.icon)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>{fp.name}</div>
                      <div className="text-[10px] mt-0.5 leading-snug" style={{ color: 'var(--text-tertiary)' }}>{fp.reason}</div>
                      <div className="mt-1 flex items-center justify-between text-[10px]">
                        <span className="px-1.5 py-0 rounded font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          备战 {targetM}月
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-semibold opacity-80 group-hover:opacity-100" style={{ color: 'var(--accent-green)' }}>
                          专属预测榜 <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </DataCard>
      </div>
    </section>
  );
}
