import { Sun, Moon, Cpu } from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenLLMSettings: () => void;
}

export default function Header({ theme, onToggleTheme, onOpenLLMSettings }: HeaderProps) {
  return (
    <header className="pt-7 pb-4 px-6 text-center relative">
      <div className="absolute top-5 right-6 flex items-center gap-2">
        <button
          onClick={onOpenLLMSettings}
          className="glass-pill rounded-full px-3 py-2 flex items-center gap-1.5 transition-all duration-300"
          title="配置可选 LLM 标准化扩写接口"
        >
          <Cpu className="w-4 h-4" style={{ color: 'var(--lotmi-blue)' }} />
          <span className="text-xs hidden sm:inline" style={{ color: 'var(--text-secondary)' }}>AI 配置</span>
        </button>
        <button onClick={onToggleTheme}
          className="glass-pill rounded-full p-2.5 md:px-3.5 md:py-2 flex items-center gap-2 transition-all duration-300"
          title={theme === 'dark' ? '切换到白天模式' : '切换到夜晚模式'}>
          {theme === 'dark' ? (
            <><Sun className="w-4 h-4 text-amber-400" /><span className="text-xs text-white/70 hidden sm:inline">白天</span></>
          ) : (
            <><Moon className="w-4 h-4 text-[#005BFF]" /><span className="text-xs hidden sm:inline" style={{ color: 'var(--text-secondary)' }}>夜晚</span></>
          )}
        </button>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold mb-2.5 border"
        style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
        <span className="w-2 h-2 rounded-full lotmi-gradient-badge" />
        <span>Lotmi (原 Ozon 跨境) · 欧亚十国 GLS 直发经营系统</span>
      </div>

      <div className="flex items-center justify-center gap-2.5 md:gap-3 mb-1.5">
        <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl lotmi-gradient-badge flex items-center justify-center shadow-lg text-white font-extrabold text-sm md:text-base tracking-tight shrink-0">
          LM
        </div>
        <h1 className="text-xl md:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          Lotmi 欧亚十国跨境经营支持日历
        </h1>
      </div>

      <p className="text-[11px] md:text-sm max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
        十国气候与节庆 · 推荐类目专属热榜 · 多源数据(Seerfar / Yandex / Google) · 提前2–3个月选品预判
      </p>
    </header>
  );
}
