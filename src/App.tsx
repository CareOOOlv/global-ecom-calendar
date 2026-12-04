import { useState, useEffect, useCallback, useRef } from 'react';
import { format, addMonths } from 'date-fns';
import { LOTMI_COUNTRIES, getLotmiCountryMonthData } from '@/data/lotmiCountriesData';
import type { LotmiCountryId, MonthlyData, DetailDrawerItem } from '@/types';
import NebulaBackground from '@/components/NebulaBackground';
import Header from '@/components/Header';
import RegionSelector from '@/components/RegionSelector';
import ExchangeRateBar from '@/components/ExchangeRateBar';
import MarketIntelligencePanel from '@/components/MarketIntelligencePanel';
import MonthSection from '@/components/MonthSection';
import NewsTicker from '@/components/NewsTicker';
import DetailDrawer from '@/components/DetailDrawer';
import LLMSettingsModal from '@/components/LLMSettingsModal';
import PasscodeGate from '@/components/PasscodeGate';

interface LoadedMonth {
  date: Date;
  data: MonthlyData;
  isStartMonth: boolean;
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), 'yyyy-MM'));
  const [selectedCountry, setSelectedCountry] = useState<LotmiCountryId>('all-10');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [loadedMonths, setLoadedMonths] = useState<LoadedMonth[]>([]);
  const [detailItem, setDetailItem] = useState<DetailDrawerItem | null>(null);
  const [showLLMSettings, setShowLLMSettings] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  const currentCountry = LOTMI_COUNTRIES.find(c => c.id === selectedCountry) || LOTMI_COUNTRIES[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const loadMonthData = useCallback((date: Date, countryId: LotmiCountryId, isStartMonth: boolean): LoadedMonth | null => {
    const monthIdx = date.getMonth() + 1;
    const data = getLotmiCountryMonthData(countryId, monthIdx);
    if (!data) return null;
    return { date: new Date(date), data, isStartMonth };
  }, []);

  const initializeData = useCallback(() => {
    const startDate = new Date(selectedDate + '-01');
    const months: LoadedMonth[] = [];
    for (let i = 0; i < 6; i++) {
      const targetDate = addMonths(startDate, i);
      const item = loadMonthData(targetDate, selectedCountry, i === 0);
      if (item) months.push(item);
    }
    setLoadedMonths(months);
  }, [selectedDate, selectedCountry, loadMonthData]);

  useEffect(() => { initializeData(); }, [initializeData]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (datePickerRef.current && !datePickerRef.current.contains(e.target as Node)) {
        setShowDatePicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const startDateObj = new Date(selectedDate + '-01');
  const startMonthNum = startDateObj.getMonth() + 1;
  const startMonthLabel = format(startDateObj, 'yyyy年MM月');
  const now = new Date();
  const isFutureMonth =
    startDateObj.getFullYear() > now.getFullYear() ||
    (startDateObj.getFullYear() === now.getFullYear() && startDateObj.getMonth() > now.getMonth());

  return (
    <PasscodeGate>
      <div className="relative min-h-screen">
        <NebulaBackground theme={theme} />

        <div className="relative z-10 min-h-screen flex flex-col" style={{
          background: theme === 'light' ? 'rgba(244,247,252,0.88)' : 'transparent',
          backdropFilter: theme === 'light' ? 'blur(2px)' : 'none'
        }}>
          <Header
            theme={theme}
            onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            onOpenLLMSettings={() => setShowLLMSettings(true)}
          />

          <RegionSelector
            selectedDate={selectedDate}
            selectedCountry={selectedCountry}
            showDatePicker={showDatePicker}
            onDateChange={setSelectedDate}
            onCountryChange={setSelectedCountry}
            onToggleDatePicker={() => setShowDatePicker(!showDatePicker)}
            datePickerRef={datePickerRef}
          />

          <div className="px-3 md:px-6 max-w-6xl mx-auto w-full mb-3">
            <div className="glass-card rounded-2xl px-3.5 py-3 md:px-5 md:py-3.5">
              <ExchangeRateBar country={currentCountry} />
            </div>
          </div>

          {/* 欧亚十国多源市场数据与通用热榜 */}
          <div className="px-3 md:px-6 max-w-6xl mx-auto w-full mb-3">
            <MarketIntelligencePanel
              countryId={selectedCountry}
              countryName={currentCountry.shortName}
              month={startMonthNum}
              monthLabel={startMonthLabel}
              isFutureMonth={isFutureMonth}
            />
          </div>

          {/* 跨境资讯滚动条 */}
          <div className="px-3 md:px-6 max-w-6xl mx-auto w-full mb-4">
            <NewsTicker />
          </div>

          <div className="flex-1 px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              {loadedMonths.map((item) => (
                <MonthSection
                  key={`${selectedCountry}-${format(item.date, 'yyyy-MM')}`}
                  item={item}
                  countryName={currentCountry.name}
                  countryId={selectedCountry}
                  theme={theme}
                  onSelectDetail={setDetailItem}
                />
              ))}
              {loadedMonths.length > 0 && (
                <div className="py-6 text-center text-sm" style={{ color: 'var(--text-tertiary)' }}>
                  已显示未来 6 个月 Lotmi 欧亚十国经营支持视图
                </div>
              )}
            </div>
          </div>

          <footer className="py-4 text-center text-xs" style={{ color: 'var(--text-tertiary)' }}>
            <p>Lotmi 欧亚十国跨境经营支持日历 · 原 Ozon 跨境升级 · GLS 直发决策工具</p>
          </footer>
        </div>

        <DetailDrawer
          detail={detailItem}
          countryId={selectedCountry}
          onClose={() => setDetailItem(null)}
          onOpenLLMSettings={() => setShowLLMSettings(true)}
        />

        <LLMSettingsModal
          open={showLLMSettings}
          onClose={() => setShowLLMSettings(false)}
        />
      </div>
    </PasscodeGate>
  );
}
