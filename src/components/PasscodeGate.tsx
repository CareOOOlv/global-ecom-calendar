import { useState, useEffect } from 'react';
import { Lock, ArrowRight, AlertCircle } from 'lucide-react';
import NebulaBackground from '@/components/NebulaBackground';

const ACCESS_CODE = 'XZG20260506';
const STORAGE_KEY = 'russia_ecom_passcode_verified_v1';

interface PasscodeGateProps {
  children: React.ReactNode;
}

export default function PasscodeGate({ children }: PasscodeGateProps) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  if (unlocked) {
    return <>{children}</>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === ACCESS_CODE) {
      try {
        localStorage.setItem(STORAGE_KEY, '1');
      } catch { /* ignore */ }
      setError(false);
      setUnlocked(true);
    } else {
      setError(true);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <NebulaBackground theme="light" />
      <div
        className="relative z-10 w-full max-w-sm rounded-2xl border p-6 md:p-7 shadow-2xl backdrop-blur-xl"
        style={{ background: 'rgba(255, 255, 255, 0.85)', borderColor: 'rgba(0, 0, 0, 0.08)' }}
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 shadow-md"
            style={{ background: '#7C3AED', color: '#fff' }}
          >
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">俄罗斯跨境电商经营支持日历</h1>
          <p className="text-xs text-slate-500 mt-1">内部运营决策工具 · 请输入访问口令</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="password"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError(false);
              }}
              placeholder="请输入访问口令"
              autoFocus
              className="w-full rounded-xl px-4 py-2.5 text-sm border bg-white/90 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
              style={{ borderColor: error ? '#EF4444' : 'rgba(0,0,0,0.12)' }}
            />
            {error && (
              <div className="flex items-center gap-1 text-xs text-red-600 mt-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>口令错误，请重试</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
            style={{ background: '#7C3AED' }}
          >
            <span>进入系统</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
