import { useState } from 'react';
import { X, Cpu, Check, ShieldCheck } from 'lucide-react';
import { loadLLMConfig, saveLLMConfig, type LLMConfig } from '@/services/llmEnrichService';

interface LLMSettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LLMSettingsModal({ open, onClose }: LLMSettingsModalProps) {
  const [config, setConfig] = useState<LLMConfig>(() => loadLLMConfig());
  const [saved, setSaved] = useState(false);

  if (!open) return null;

  const handleSave = () => {
    saveLLMConfig(config);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border p-5 shadow-2xl space-y-4"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--glass-border)' }}
      >
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--glass-border)' }}>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4" style={{ color: 'var(--accent-purple)' }} />
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              可选 LLM 标准化增强配置
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10" style={{ color: 'var(--text-tertiary)' }}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          默认优先使用本地程序化知识库与数据中转接口（零成本）。如需在节点详情中点击「AI 标准化扩写」，可在此配置任意 OpenAI 兼容接口；系统已锁定严格 JSON Schema，确保不同模型输出稳定一致。
        </p>

        <label className="flex items-center justify-between p-2.5 rounded-xl border cursor-pointer"
          style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
          <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>启用 AI 标准化扩写按钮</span>
          <input
            type="checkbox"
            checked={config.enabled}
            onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
            className="w-4 h-4 accent-purple-600"
          />
        </label>

        <div className="space-y-2.5 text-xs">
          <div>
            <label className="block mb-1 font-medium" style={{ color: 'var(--text-secondary)' }}>API Base URL</label>
            <input
              type="text"
              value={config.baseUrl}
              onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
              placeholder="https://api.openai.com/v1"
              className="w-full rounded-xl px-3 py-2 border focus:outline-none"
              style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium" style={{ color: 'var(--text-secondary)' }}>API Key（仅保存在本地浏览器）</label>
            <input
              type="password"
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              placeholder="sk-..."
              className="w-full rounded-xl px-3 py-2 border focus:outline-none"
              style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium" style={{ color: 'var(--text-secondary)' }}>Model 名称</label>
            <input
              type="text"
              value={config.model}
              onChange={(e) => setConfig({ ...config, model: e.target.value })}
              placeholder="gpt-4o-mini / deepseek-chat / qwen-plus"
              className="w-full rounded-xl px-3 py-2 border focus:outline-none"
              style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1 text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
            <ShieldCheck className="w-3.5 h-3.5" /> 仅本地 localStorage 存储
          </span>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 transition-opacity hover:opacity-90"
            style={{ background: 'var(--accent-purple)' }}
          >
            {saved ? <><Check className="w-3.5 h-3.5" /> 已保存</> : '保存配置'}
          </button>
        </div>
      </div>
    </div>
  );
}
