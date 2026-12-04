# Lotmi 欧亚十国跨境经营支持日历 — 改造说明文档

## 一、项目位置与访问口令
- **独立子工作区路径**：`d:\workbuddy storage\ozon智能化\russia-ecom-calendar`
- **访问口令**：`XZG20260506`（首次访问需输入口令验证，验证通过后缓存在浏览器 `localStorage`）
- **构建命令**：`npm run build`（`tsc -b && vite build`）

---

## 二、核心升级内容（Lotmi 品牌焕新 + 欧亚十国 + 推荐类目专属热榜）

### 1. Ozon 跨境更名 Lotmi：视觉色彩与品牌体系重构
- 依据 Ozon / Lotmi 官方视觉基因重构全站色彩系统（[src/index.css](src/index.css)）：
  - 主品牌色：**Lotmi Electric Blue `#005BFF`**
  - 副强调色：**Lotmi Magenta `#F91155`**
  - 正向/增长色：**Emerald `#00A859`**
  - 浅色模式采用高净度云灰白底 `#F4F7FC` + 立体白卡；深色模式采用欧亚科技深海蓝 `#090E1A`。
- 头部与门禁页升级为 **Lotmi 欧亚十国跨境经营支持日历**，主次平台分层：**主营** `Lotmi (原Ozon跨境)`、`Wildberries`；**补充** `Yandex Market`、`Kaspi / Uzum`、`AliExpress CIS`。

### 2. 扩展至 Lotmi 欧亚十国直发体系（多币种 + 多数据源 + 特色节庆）
- 顶部导航支持 **十国总览** + 完整欧亚十国一键切换：
  - 🇷🇺 俄罗斯 (`RUB`) · 🇰🇿 哈萨克斯坦 (`KZT`) · 🇧🇾 白俄罗斯 (`BYN`) · 🇺🇿 乌兹别克斯坦 (`UZS`) · 🇦🇿 阿塞拜疆 (`AZN`) · 🇦🇲 亚美尼亚 (`AMD`) · 🇬🇪 格鲁吉亚 (`GEL`) · 🇰🇬 吉尔吉斯斯坦 (`KGS`) · 🇲🇳 蒙古 (`MNT`) · 🇹🇲 土库曼斯坦 (`TMT`)
- 切换国家自动联动：当地实时汇率、**Lotmi 官方 GLS 跨境直发时效与国内口岸路径**、国家专属传统节庆（如哈/乌/阿/吉 3 月**纳吾肉孜节 Наурыз/Novruz**、蒙古 2 月**白月节**与 7 月**那达慕**等）。
- **多数据源架构**：由于 Seerfar 主要覆盖俄区，新版本按国家自动标注多数据源组合（`Seerfar` + `Yandex Wordstat` + `Google Trends` + `Lotmi GLS`），便于后续多源中转接口路由。

### 3. 推荐类目与热榜深度联动（专属细分品类榜 + 专属热搜词榜）
- 新增 [src/data/categoryRankingsEngine.ts](src/data/categoryRankingsEngine.ts)，彻底打通「月度推荐品类 / 提前 2–3 个月选品建议」与「细分榜单/热搜词」的联动：
  - 点击任意**当下热销**或**选品开发建议 (提前2–3月)**条目，默认首屏直达 **Tab 1「推荐类目专属榜」**（未来选品自动切换为目标爆发月份 `M+2`/`M+3` 的**专属预测榜**）。
  - 同屏并列展示：**6 个细分推荐品类榜**（含中俄双语、中位价、跨境份额、退货率、选品建议） + **10 个专属中俄双语热搜词榜**（点击单条或一键复制全部）。
  - 支持在弹窗内一键切换对比 **「推荐类目专属榜」 vs 「目标月通用大盘榜」**。

### 4. 其余核心能力保留与增强
- **未来月份自动切换「预测」标签**：起始月份调至未来时，大盘与榜单标题自动加上「预测」。
- **视觉示意图 + 配色板 + 3 套双语标题公式 + 可勾选 Checklist + 可选 LLM 标准化扩写**。

---

## 三、主要文件清单
- **核心新增/重构**：
  - `src/data/lotmiCountriesData.ts`（欧亚十国档案、货币、GLS 时效、特色节庆）
  - `src/data/categoryRankingsEngine.ts`（推荐类目专属细分品类榜与专属热搜词榜引擎）
  - `src/data/seasonalMarketData.ts`（1–12 月 14 类目 + 18 俄语热搜词大盘池）
  - `src/components/MarketIntelligencePanel.tsx`（多源大盘热榜与预测面板）
  - `src/components/DetailDrawer.tsx`（4 标签页决策台：专属热榜 / 视觉符号 / SEO 词库公式 / 时间轴清单）
  - `src/components/VisualReferenceCard.tsx`（俄/欧亚文化符号矢量示意图与配色板）
  - `src/components/PasscodeGate.tsx`（访问口令门禁：`XZG20260506`）
  - `src/components/LLMSettingsModal.tsx` & `src/services/llmEnrichService.ts`（可选 LLM 标准化扩写）
  - `src/services/marketDataService.ts` & `src/types/marketData.ts`（多源中转接口标准）
