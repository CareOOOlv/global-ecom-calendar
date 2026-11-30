export interface LLMConfig {
  enabled: boolean;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface StandardizedNodeEnrichment {
  /** 1. 适配品类矩阵 (必须中俄双语) */
  bilingualCategories: {
    cnName: string;
    ruName: string;
    priceRangeRub: string;
    fulfillmentTip: string;
    riskWarning: string;
  }[];
  /** 2. 文化符号与主图设计规范 */
  culturalDesignRules: {
    symbolCn: string;
    symbolRu: string;
    visualSpec: string;
    tabooWarning: string;
  }[];
  /** 3. Ozon / WB 俄语标题公式与 SEO 关键词 (中俄对照) */
  seoTitleTemplate: {
    formulaRu: string;
    formulaCn: string;
    extraKeywords: { ru: string; cn: string; intent: string }[];
  };
  /** 4. 运营执行清单 */
  actionChecklist: string[];
}

const STORAGE_KEY = 'russia_ecom_llm_config_v1';

export function loadLLMConfig(): LLMConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as LLMConfig;
  } catch { /* ignore */ }
  return {
    enabled: false,
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-4o-mini',
  };
}

export function saveLLMConfig(cfg: LLMConfig) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
}

/**
 * 固定搜索与生成规范（不依赖特定模型自由发挥，严格锁定 4 段 JSON Schema + 中俄双语对照）
 */
const STRICT_SYSTEM_PROMPT = `你是俄罗斯跨境电商（Ozon / Wildberries）资深选品与本地化运营专家。
你必须严格按照以下 JSON Schema 输出，不得输出任何 Markdown 代码块以外的多余解释文字。
所有俄语字段必须提供准确的中文翻译对照，禁止只写俄语不给中文。

输出 JSON 结构：
{
  "bilingualCategories": [
    {
      "cnName": "中文品类名",
      "ruName": "对应俄语类目/搜索词",
      "priceRangeRub": "建议客单价区间，如 1500-2800 ₽",
      "fulfillmentTip": "FBO/FBS 建议与包装提示",
      "riskWarning": "退货率/认证/插头/尺码避坑"
    }
  ],
  "culturalDesignRules": [
    {
      "symbolCn": "文化符号中文名",
      "symbolRu": "俄语原名",
      "visualSpec": "主图配色与元素建议",
      "tabooWarning": "文化或平台合规禁忌"
    }
  ],
  "seoTitleTemplate": {
    "formulaRu": "Ozon/WB 俄语标准标题示例",
    "formulaCn": "对应中文逐段翻译",
    "extraKeywords": [
      { "ru": "俄语长尾/热搜词", "cn": "中文翻译", "intent": "热搜/送礼/长尾/刚需" }
    ]
  },
  "actionChecklist": [
    "可执行运营动作1（含时间节点）",
    "可执行运营动作2",
    "可执行运营动作3"
  ]
}`;

export async function enrichNodeWithLLM(
  config: LLMConfig,
  nodeTitle: string,
  monthName: string,
  contextSummary: string
): Promise<StandardizedNodeEnrichment> {
  if (!config.enabled || !config.apiKey || !config.baseUrl) {
    throw new Error('请先在右上角「AI 配置」中填写有效的 API Base URL 与 API Key');
  }

  const endpoint = `${config.baseUrl.replace(/\/$/, '')}/chat/completions`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.2,
      messages: [
        { role: 'system', content: STRICT_SYSTEM_PROMPT },
        {
          role: 'user',
          content: `请为俄罗斯跨境电商节点【${monthName} · ${nodeTitle}】生成标准化选品、文化视觉与SEO扩写。\n背景信息：${contextSummary}\n请输出3个适配品类、2条文化设计规范、1套俄语标题公式+4个中俄对照SEO词、3条执行Checklist。`,
        },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`LLM 接口请求失败 (${res.status})`);
  }

  const json = await res.json();
  const content: string = json.choices?.[0]?.message?.content || '';
  const cleaned = content.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned) as StandardizedNodeEnrichment;

  if (!parsed.bilingualCategories || !parsed.seoTitleTemplate) {
    throw new Error('模型返回结构不符合预设 Schema，请检查模型设置');
  }
  return parsed;
}
