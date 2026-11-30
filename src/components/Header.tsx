import { Sun, Moon, Cpu } from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenLLMSettings: () => void;
}

export default function Header({ theme, onToggleTheme, onOpenLLMSettings }: HeaderProps) {
  return (
    <header className="pt-8 pb-4 px-6 text-center relative">
      <div className="absolute top-5 right-6 flex items-center gap-2">
        <button
          onClick={onOpenLLMSettings}
          className="glass-pill rounded-full px-3 py-2 flex items-center gap-1.5 transition-all duration-300"
          title="配置可选 LLM 标准化扩写接口"
        >
          <Cpu className="w-4 h-4" style={{ color: 'var(--accent-purple)' }} />
          <span className="text-xs hidden sm:inline" style={{ color: 'var(--text-secondary)' }}>AI 配置</span>
        </button>
        <button onClick={onToggleTheme}
          className="glass-pill rounded-full p-2.5 md:px-3.5 md:py-2 flex items-center gap-2 transition-all duration-300"
          title={theme === 'dark' ? '切换到白天模式' : '切换到夜晚模式'}>
          {theme === 'dark' ? (
            <><Sun className="w-4 h-4 text-amber-400" /><span className="text-xs text-white/70 hidden sm:inline">白天</span></>
          ) : (
            <><Moon className="w-4 h-4 text-indigo-500" /><span className="text-xs hidden sm:inline" style={{ color: 'var(--text-secondary)' }}>夜晚</span></>
          )}
        </button>
      </div>
      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium mb-2 border"
        style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', borderColor: 'var(--tag-border)' }}>
        <span>🇷🇺</span>
        <span>Ozon · Wildberries 跨境经营决策系统</span>
      </div>
      <div className="flex items-center justify-center gap-2.5 md:gap-3 mb-1.5">
        <img src="./logo.png" alt="俄罗斯跨境电商日历" className="w-8 h-8 md:w-11 md:h-11 rounded-lg md:rounded-xl shadow-lg" style={{ objectFit: 'cover' }} />
        <h1 className="text-xl md:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          俄罗斯跨境电商经营支持日历
        </h1>
      </div>
      <p className="text-[11px] md:text-sm max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
        气候窗口 · 节庆视觉符号 · 俄语SEO词库 · 提前2–3个月选品备货预判
      </p>
    </header>
  );
}
