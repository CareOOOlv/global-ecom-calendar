import { useState, useEffect } from 'react';
import { TrendingUp, Truck } from 'lucide-react';
import type { RussiaZoneInfo } from '@/types';
import { RUSSIA_PLATFORMS } from '@/data/russiaCalendarData';
import { fetchRateFor, formatRate, formatInverse } from '@/lib/exchangeRate';

export default function ExchangeRateBar({ zone }: { zone: RussiaZoneInfo }) {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchRateFor(zone.currencyCode).then(r => {
      if (mounted) { setRate(r); setLoading(false); }
    });
    return () => { mounted = false; };
  }, [zone.currencyCode]);

  const primaryPlatforms = RUSSIA_PLATFORMS.filter(p => p.tier === 'primary');
  const supplementaryPlatforms = RUSSIA_PLATFORMS.filter(p => p.tier === 'supplementary');

  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
      {/* 卢布实时汇率 */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-lg md:text-2xl font-bold shrink-0"
          style={{ background: 'var(--accent-purple)', color: '#fff' }}>
          {zone.currencySymbol}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <div>
              <span className="text-[11px] md:text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>
                1 {zone.currencyCode} ={' '}
              </span>
              <span className="text-base md:text-xl font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                {loading ? '...' : `¥${formatRate(rate || 0)}`}
              </span>
            </div>
            <TrendingUp className="w-3.5 h-3.5 hidden sm:inline" style={{ color: 'var(--accent-green)' }} />
            <div>
              <span className="text-[11px] md:text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>
                1 CNY ={' '}
              </span>
              <span className="text-base md:text-xl font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                {loading ? '...' : `${formatInverse(rate || 1)} ${zone.currencyCode}`}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            <Truck className="w-3 h-3 shrink-0" style={{ color: 'var(--accent-blue)' }} />
            <span className="truncate">{zone.name} · {zone.logisticsLeadDays}</span>
          </div>
        </div>
      </div>

      {/* 平台主次分层展示 */}
      <div className="flex flex-wrap items-center gap-2 lg:pl-4 lg:border-l shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            主营
          </span>
          {primaryPlatforms.map(p => (
            <div key={p.id} title={p.description}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border shadow-sm"
              style={{ background: '#fff', borderColor: `${p.badgeColor}33` }}>
              {p.logo && (
                <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              )}
              <span className="text-xs font-bold text-slate-800">{p.name}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 pl-1">
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded border"
            style={{ background: 'var(--glass-bg)', color: 'var(--text-tertiary)', borderColor: 'var(--glass-border)' }}>
            补充
          </span>
          {supplementaryPlatforms.map(p => (
            <div key={p.id} title={p.description}
              className="flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-medium"
              style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-secondary)' }}>
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.badgeColor }} />
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
