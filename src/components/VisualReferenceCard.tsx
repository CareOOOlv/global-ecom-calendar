import React from 'react';

interface VisualSpec {
  id: string;
  ruLabel: string;
  cnLabel: string;
  caption: string;
  palette: { hex: string; name: string }[];
  svg: React.ReactNode;
}

const CULTURAL_VISUALS: { match: RegExp; spec: VisualSpec }[] = [
  {
    match: /勿忘我|母亲节|Незабудка/i,
    spec: {
      id: 'forget-me-not',
      ruLabel: 'Незабудка',
      cnLabel: '勿忘我（俄母亲节官方象征）',
      caption: '主图/贺卡建议采用天蓝五瓣花+暖金花蕊，传递温情与感恩',
      palette: [
        { hex: '#60A5FA', name: '天蓝花瓣' },
        { hex: '#FACC15', name: '暖金花蕊' },
        { hex: '#FDF2F8', name: '柔粉礼盒底' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <radialGradient id="fmn-bg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="100%" stopColor="#DBEAFE" />
            </radialGradient>
          </defs>
          <rect width="120" height="120" rx="18" fill="url(#fmn-bg)" />
          <path d="M60 98 Q62 76 60 62" stroke="#16A34A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="48" cy="84" rx="10" ry="5" transform="rotate(-25 48 84)" fill="#22C55E" opacity="0.85" />
          <ellipse cx="72" cy="80" rx="10" ry="5" transform="rotate(25 72 80)" fill="#22C55E" opacity="0.85" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={60 + 16 * Math.cos((deg * Math.PI) / 180)}
              cy={50 + 16 * Math.sin((deg * Math.PI) / 180)}
              r="11"
              fill="#60A5FA"
              stroke="#3B82F6"
              strokeWidth="1.2"
            />
          ))}
          <circle cx="60" cy="50" r="8" fill="#FACC15" stroke="#EAB308" strokeWidth="1.2" />
          <circle cx="60" cy="50" r="3" fill="#FEF9C3" />
        </svg>
      ),
    },
  },
  {
    match: /严寒老人|雪姑娘|新年|圣诞|Дед Мороз|Новый год/i,
    spec: {
      id: 'ded-moroz',
      ruLabel: 'Дед Мороз и Ёлка',
      cnLabel: '严寒老人与新年冷杉树',
      caption: '俄新年主角为蓝/红长袍严寒老人（非美式短袄圣诞老人），配冷杉与雪花',
      palette: [
        { hex: '#1D4ED8', name: '冰霜蓝' },
        { hex: '#DC2626', name: '庆典红' },
        { hex: '#FDE047', name: '星芒金' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect width="120" height="120" rx="18" fill="#0F172A" />
          <circle cx="25" cy="24" r="1.8" fill="#E2E8F0" />
          <circle cx="95" cy="22" r="2.2" fill="#E2E8F0" />
          <circle cx="18" cy="60" r="1.5" fill="#93C5FD" />
          <polygon points="60,22 34,62 46,62 28,88 92,88 74,62 86,62" fill="#15803D" />
          <rect x="54" y="88" width="12" height="12" rx="2" fill="#78350F" />
          <polygon points="60,12 63,20 71,20 65,25 67,33 60,28 53,33 55,25 49,20 57,20" fill="#FACC15" />
          <circle cx="50" cy="56" r="3.5" fill="#EF4444" />
          <circle cx="68" cy="68" r="3.5" fill="#60A5FA" />
          <circle cx="46" cy="78" r="3.5" fill="#FACC15" />
          <circle cx="72" cy="80" r="3.5" fill="#F472B6" />
        </svg>
      ),
    },
  },
  {
    match: /2\.23|祖国保卫者|男士|23 февраля/i,
    spec: {
      id: 'defender-day',
      ruLabel: '23 Февраля',
      cnLabel: '祖国保卫者日（男士节勋章）',
      caption: '深蓝/黑金/军绿硬朗视觉，突出五角星徽与礼盒高级感',
      palette: [
        { hex: '#1E293B', name: '玄铁深蓝' },
        { hex: '#D97706', name: '勋章金' },
        { hex: '#B91C1C', name: '荣誉红' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect width="120" height="120" rx="18" fill="#1E293B" />
          <circle cx="60" cy="60" r="36" fill="none" stroke="#D97706" strokeWidth="2.5" strokeDasharray="5 3" />
          <polygon
            points="60,26 69,48 93,48 74,62 81,86 60,72 39,86 46,62 27,48 51,48"
            fill="#DC2626"
            stroke="#FBBF24"
            strokeWidth="2.5"
          />
        </svg>
      ),
    },
  },
  {
    match: /3\.8|妇女节|含羞草|郁金香|8 марта|Мимоза/i,
    spec: {
      id: 'womens-day',
      ruLabel: '8 Марта и Мимоза',
      cnLabel: '3.8 国际妇女节 · 含羞草与郁金香',
      caption: '俄罗斯3.8标志花卉为金黄含羞草(Мимоза)与郁金香，柔粉+金黄最吸睛',
      palette: [
        { hex: '#F472B6', name: '柔玫粉' },
        { hex: '#FACC15', name: '含羞草黄' },
        { hex: '#A855F7', name: '丁香紫' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect width="120" height="120" rx="18" fill="#FDF2F8" />
          <path d="M44 96 L44 54" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M44 42 C34 42 32 58 44 60 C56 58 54 42 44 42 Z" fill="#EC4899" />
          <path d="M74 96 L64 50" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          {[
            [64, 42], [74, 48], [60, 54], [72, 60], [80, 38],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#FACC15" stroke="#EAB308" strokeWidth="1" />
          ))}
        </svg>
      ),
    },
  },
  {
    match: /谢肉节|薄饼|Масленица|Блины/i,
    spec: {
      id: 'maslenitsa',
      ruLabel: 'Масленица и Блины',
      cnLabel: '谢肉节 · 太阳薄饼',
      caption: '金黄色圆形薄饼象征太阳回归，搭配霍赫洛马(Хохлома)红金彩绘厨具风',
      palette: [
        { hex: '#F59E0B', name: '太阳金黄' },
        { hex: '#B91C1C', name: '民俗朱红' },
        { hex: '#1F2937', name: '漆器黑底' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect width="120" height="120" rx="18" fill="#FEF3C7" />
          <circle cx="60" cy="46" r="22" fill="#F59E0B" />
          <ellipse cx="60" cy="84" rx="34" ry="10" fill="#D97706" />
          <ellipse cx="60" cy="78" rx="34" ry="10" fill="#FBBF24" />
          <ellipse cx="60" cy="72" rx="34" ry="10" fill="#FDE047" stroke="#D97706" strokeWidth="1.2" />
        </svg>
      ),
    },
  },
  {
    match: /复活节|彩蛋|Пасха|Кулич/i,
    spec: {
      id: 'easter',
      ruLabel: 'Пасха и Кулич',
      cnLabel: '东正教复活节 · 彩蛋与库利奇蛋糕',
      caption: '高顶白糖霜蛋糕(Кулич)搭配红金彩蛋，标签常见 "ХВ" 缩写',
      palette: [
        { hex: '#DC2626', name: '圣洁红' },
        { hex: '#F8FAFC', name: '糖霜白' },
        { hex: '#EAB308', name: '箔金' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect width="120" height="120" rx="18" fill="#FFFBEB" />
          <ellipse cx="45" cy="68" rx="18" ry="25" fill="#DC2626" />
          <path d="M29 66 Q45 58 61 66" stroke="#FACC15" strokeWidth="3" fill="none" />
          <ellipse cx="78" cy="72" rx="15" ry="21" fill="#3B82F6" />
          <path d="M64 72 Q78 80 92 72" stroke="#F8FAFC" strokeWidth="3" fill="none" />
        </svg>
      ),
    },
  },
  {
    match: /开学|书包|知识节|Школа|знаний/i,
    spec: {
      id: 'back-to-school',
      ruLabel: 'День знаний (1 Сентября)',
      cnLabel: '9.1 知识节 · 返校季',
      caption: '经典深蓝/酒红学院风，突出护脊、反光条与俄罗斯儿童安全认证',
      palette: [
        { hex: '#1E3A8A', name: '学院藏青' },
        { hex: '#991B1B', name: '校服酒红' },
        { hex: '#FACC15', name: '安全反光黄' },
      ],
      svg: (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect width="120" height="120" rx="18" fill="#EFF6FF" />
          <rect x="34" y="34" width="52" height="58" rx="14" fill="#1E3A8A" />
          <path d="M46 34 C46 22 74 22 74 34" stroke="#1E3A8A" strokeWidth="5" fill="none" />
          <rect x="42" y="58" width="36" height="22" rx="6" fill="#2563EB" />
          <rect x="45" y="47" width="30" height="4" rx="2" fill="#FACC15" />
        </svg>
      ),
    },
  },
];

const FALLBACK_VISUAL: VisualSpec = {
  id: 'russia-market',
  ruLabel: 'Российский рынок',
  cnLabel: '俄罗斯跨境消费节点',
  caption: '注重本地化俄语主图卖点、欧规插头/俄码标准与礼盒包装体验',
  palette: [
    { hex: '#2563EB', name: 'Ozon 蓝' },
    { hex: '#C026D3', name: 'WB 紫' },
    { hex: '#16A34A', name: '利润绿' },
  ],
  svg: (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      <rect width="120" height="120" rx="18" fill="#F1F5F9" />
      <rect x="24" y="28" width="72" height="18" rx="4" fill="#FFFFFF" />
      <rect x="24" y="48" width="72" height="18" rx="4" fill="#2563EB" />
      <rect x="24" y="68" width="72" height="18" rx="4" fill="#DC2626" />
    </svg>
  ),
};

export function matchVisualSpec(text: string): VisualSpec {
  for (const entry of CULTURAL_VISUALS) {
    if (entry.match.test(text)) return entry.spec;
  }
  return FALLBACK_VISUAL;
}

export default function VisualReferenceCard({ titleText }: { titleText: string }) {
  const spec = matchVisualSpec(titleText);

  return (
    <div className="rounded-2xl border p-3.5 flex flex-col sm:flex-row items-center gap-4"
      style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
      <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden shadow-sm border" style={{ borderColor: 'var(--glass-border)' }}>
        {spec.svg}
      </div>
      <div className="flex-1 min-w-0 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
          <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{spec.cnLabel}</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full font-medium"
            style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}>
            {spec.ruLabel}
          </span>
        </div>
        <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {spec.caption}
        </p>
        <div className="flex items-center justify-center sm:justify-start gap-2.5 mt-2.5 flex-wrap">
          {spec.palette.map((c) => (
            <div key={c.hex} className="inline-flex items-center gap-1.5 text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
              <span className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0" style={{ background: c.hex }} />
              <span>{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
