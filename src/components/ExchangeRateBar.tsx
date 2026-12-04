import { useState, useEffect } from 'react';
import { TrendingUp, Truck, Globe2 } from 'lucide-react';
import type { LotmiCountryInfo } from '@/types';
import { LOTMI_PLATFORMS } from '@/data/lotmiCountriesData';
import { fetchRateFor, formatRate, formatInverse } from '@/lib/exchangeRate';

export default function ExchangeRateBar({ country }: { country: LotmiCountryInfo }) {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchRateFor(country.currencyCode).then(r => {
      if (mounted) { setRate(r); setLoading(false); }
    });
    return () => { mounted = false; };
  }, [country.currencyCode]);

  const primaryPlatforms = LOTMI_PLATFORMS.filter(p => p.tier === 'primary');
  const supplementaryPlatforms = LOTMI_PLATFORMS.filter(p => p.tier === 'supplementary');

  return (
    <div className="flex flex-col xl:flex-row xl:items-center gap-3 xl:gap-4">
      {/* 当地货币实时汇率 + GLS 直发时效 */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl lotmi-gradient-badge flex items-center justify-center text-base md:text-xl font-bold text-white shrink-0 shadow-sm">
          {country.currencySymbol}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <div>
              <span className="text-[11px] md:text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>
                1 {country.currencyCode} ={' '}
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
                {loading ? '...' : `${formatInverse(rate || 1)} ${country.currencyCode}`}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            <span className="inline-flex items-center gap-1">
              <Truck className="w-3 h-3 shrink-0" style={{ color: 'var(--lotmi-blue)' }} />
              <span>{country.name} · {country.logisticsLeadDays}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
              <Globe2 className="w-3 h-3 shrink-0" style={{ color: 'var(--lotmi-magenta)' }} />
              <span>数据源：{country.dataSources.join(' · ')}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 平台主次分层展示 */}
      <div className="flex flex-wrap items-center gap-2 xl:pl-4 xl:border-l shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#005BFF]/10 text-[#005BFF] dark:text-blue-400 border border-[#005BFF]/25">
            主营
          </span>
          {primaryPlatforms.map(p => (
            <div key={p.id} title={p.description}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border shadow-sm"
              style={{ background: '#fff', borderColor: `${p.badgeColor}38` }}>
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="w-4 h-4 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              ) : (
                <span className="w-4 h-4 rounded-md lotmi-gradient-badge text-white text-[9px] font-extrabold flex items-center justify-center">
                  L
                </span>
              )}
              <span className="text-xs font-bold text-slate-900">{p.name}</span>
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
