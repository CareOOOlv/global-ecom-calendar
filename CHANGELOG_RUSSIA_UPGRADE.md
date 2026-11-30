# 俄罗斯跨境电商经营支持日历 — 改造说明文档

## 一、项目位置与访问口令
- **独立子工作区路径**：`d:\workbuddy storage\ozon智能化\russia-ecom-calendar`
- **访问口令**：`XZG20260506`（首次访问需输入口令验证，验证通过后缓存在浏览器 `localStorage`）
- **构建命令**：`npm run build`（`tsc -b && vite build`）

---

## 二、核心改造内容总览

### 1. 聚焦俄罗斯全境与 6 大联邦区视角
- 将原全球 9 大区切换重构为俄罗斯 6 大运营视角：**全俄综合、莫斯科与中央区、圣彼得堡与西北、乌拉尔与西伯利亚、远东地区、南部与北高加索**。
- 顶部联动展示卢布实时汇率（`RUB ⇄ CNY`）、对应联邦区头程参考时效，以及主次分明的平台徽标（**主营**：`Ozon`、`Wildberries`；**补充**：`Yandex Market`、`AliExpress RU`、`Avito`）。

### 2. Seerfar 对齐的市场数据与热搜榜单（支持未来月份自动切换「预测」）
- 调研 `www.seerfar.cn` 平台后，在 `MarketIntelligencePayload` 中对齐了 Seerfar 的核心字段（中位数价格 `₽`、跨境商品份额 `%`、退货取消率 `%`、季节性标签、市场空间、转化率 `%`）。
- 每月内置 **14 个热卖品类/类目** 与 **18 个俄语热搜词**（中俄双语对照），支持按平台（`全部 / Ozon / Wildberries`）过滤、关键词搜索及一键复制全部词。
- 当起始月份切换至**未来月份**（如 `2027年02月`）时，面板与榜单标题自动切换为「**市场趋势预测与热搜预判** / **热卖品类/类目预测榜** / **俄语热搜预测榜**」。
- **预留中转接口**：配置环境变量 `VITE_MARKET_API_BASE` 后，前端会自动请求 `${VITE_MARKET_API_BASE}/market-intelligence?zone=...&month=...` 切换为实时数据。

### 3. 节点下钻决策台：示意图 + 3 套标题公式 + 14+ 俄语 SEO 词库
- 点击任意**节日与文化节点、市场活动、平台大促、热销/选品条目**，弹出居中 3 标签页决策台：
  1. **视觉符号 & 选品矩阵**：内置矢量示意图与主图配色板（覆盖母亲节勿忘我、新年严寒老人与冷杉、2.23 男士节勋章、3.8 含羞草与郁金香、谢肉节太阳薄饼、复活节彩蛋、9.1 书包等），并自动关联当月 4 个热卖类目数据卡片。
  2. **俄语 SEO 词库 & 标题公式**：程序化生成 **3 套中俄对照 Ozon/WB 标题公式**（主推爆款/礼赠溢价/长尾精准）及 **14 条左右去重后的中俄双语 SEO 词**，支持单条与一键全部复制。
  3. **备货时间轴 & 执行清单**：针对提前 2–3 个月的选品节点展示 **3 阶段时间轴**（当月 1 个月开发期 → 次月头程发运 → 2–3 个月后爆发），并提供可勾选、自动本地保存的运营 Checklist。

### 4. 程序化首选 + 可选 LLM 标准化增强引擎
- 默认全功能由本地程序化引擎与知识库驱动（零成本）。
- 右上角提供 **`AI 配置`** 按钮，可选配置任意 OpenAI 兼容接口（仅保存在本地 `localStorage`），并通过固定 4 段 JSON Schema 约束输出，确保不同模型生成结构稳定一致的中俄双语方案。

### 5. 访问口令门禁 & 线上小瑕疵修复
- 新增 `PasscodeGate` 口令验证页（口令：`XZG20260506`）。
- 修复 `NewsTicker.tsx` 在 GitHub Pages 子路径下请求 `/news.json` 404 的问题（改为 `./news.json`），并清理 `weatherCities.ts` 重复键。

---

## 三、文件变更清单

### 新增文件
| 文件路径 | 说明 |
| :--- | :--- |
| `src/components/PasscodeGate.tsx` | 访问口令门禁组件（密码：`XZG20260506`） |
| `src/components/MarketIntelligencePanel.tsx` | 市场数据与热搜榜单面板（含平台筛选、搜索、复制、未来月份「预测」标签） |
| `src/components/DetailDrawer.tsx` | 3 标签页节点决策弹窗（视觉符号、双语 SEO 词库与公式、时间轴与 Checklist） |
| `src/components/VisualReferenceCard.tsx` | 俄罗斯文化符号与品类矢量示意图 + 配色板组件 |
| `src/components/LLMSettingsModal.tsx` | 可选 LLM 接口配置弹窗 |
| `src/data/russiaCalendarData.ts` | 俄罗斯 6 大联邦区与主次平台元数据及按区过滤逻辑 |
| `src/data/russiaMonths1to6.ts` | 1–6 月俄罗斯气候、物流窗口、节庆、大促与选品知识库 |
| `src/data/russiaMonths7to12.ts` | 7–12 月俄罗斯气候、物流窗口、节庆、大促与选品知识库 |
| `src/data/seasonalMarketData.ts` | 1–12 月 14 个热卖类目 + 18 个俄语热搜词数据池 |
| `src/types/marketData.ts` | 对齐 Seerfar 指标的外部数据中转接口类型定义 |
| `src/services/marketDataService.ts` | 市场数据服务（支持内置引擎与 `VITE_MARKET_API_BASE` 自动切换） |
| `src/services/llmEnrichService.ts` | 锁定 JSON Schema 的可选 LLM 标准化扩写服务 |
| `src/vite-env.d.ts` | Vite 环境变量类型声明 |
| `CHANGELOG_RUSSIA_UPGRADE.md` | 本升级说明文档 |

### 修改与移除文件
| 文件路径 | 变更类型 | 说明 |
| :--- | :--- | :--- |
| `index.html` | 修改 | 更新页面标题为「俄罗斯跨境电商经营支持日历」 |
| `src/App.tsx` | 修改 | 接入 `PasscodeGate`、联邦区状态、`MarketIntelligencePanel`、决策弹窗与 `AI 配置` 弹窗 |
| `src/types/index.ts` | 修改 | 重构为俄区专属类型（`RussiaZoneId`、`KeywordRef`、文化元素、2–3 个月偏移等） |
| `src/components/Header.tsx` | 修改 | 更新俄区标题副标题并新增 `AI 配置` 入口 |
| `src/components/RegionSelector.tsx` | 修改 | 替换为俄罗斯 6 大联邦区切换标签 |
| `src/components/ExchangeRateBar.tsx` | 修改 | 聚焦卢布汇率、联邦区头程天数及主次平台分层展示 |
| `src/components/MonthSection.tsx` | 修改 | 升级 5 张月度卡片（气候物流窗口、可点击节庆/大促、2–3 月选品窗口标识） |
| `src/components/NewsTicker.tsx` | 修改 | 修复 `./news.json` 相对路径问题 |
| `src/data/weatherCities.ts` | 修改 | 移除重复的 `japan` 键 |
| `src/data/regionData.ts` | 删除 | 移除原全球 9 大区静态数据文件 |
