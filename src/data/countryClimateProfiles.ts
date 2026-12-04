import type { LotmiCountryId, MonthlyData, SubRegionClimate } from '@/types';

interface CityOffset {
  name: string;
  deltaMin: number;
  deltaMax: number;
  note: string;
}

interface CountryClimateModel {
  /** 1-12月 [低温, 高温] °C */
  monthlyTemp: Record<number, [number, number]>;
  /** 4季气候描述 [冬(12,1,2), 春(3,4,5), 夏(6,7,8), 秋(9,10,11)] */
  seasonDesc: [string, string, string, string];
  /** 4季天气与消费细节 */
  seasonDetail: [string, string, string, string];
  humidityRange: [string, string, string, string];
  precipRange: [string, string, string, string];
  windBase: string;
  cities: CityOffset[];
}

const CLIMATE_MODELS: Partial<Record<LotmiCountryId, CountryClimateModel>> = {
  kz: {
    monthlyTemp: {
      1: [-18, -8], 2: [-16, -6], 3: [-8, 3], 4: [3, 15], 5: [10, 23], 6: [15, 29],
      7: [18, 32], 8: [16, 30], 9: [9, 23], 10: [2, 13], 11: [-7, 2], 12: [-15, -5],
    },
    seasonDesc: ['大陆性严寒干燥，北部暴雪大风', '春季回暖快，3月纳吾肉孜节消费爆发', '盛夏干热日照强，昼夜温差大', '秋凉风大，10月下旬北部迎初雪'],
    seasonDetail: [
      '阿斯塔纳可达 -30°C 极寒，汽车防冻与羽绒保暖刚需极强；阿拉木图相对温和。',
      '全境解冻回暖，纳吾肉孜节带动宴客餐具、春装与园艺户外起量。',
      '干燥高温，防晒遮阳、车载降温与家庭饮茶/露营装备热销。',
      '早晚温差拉大，10月起北部迅速入冬，保暖内衣与冬季汽配提前起量。',
    ],
    humidityRange: ['湿度 72%', '湿度 58%', '湿度 42%', '湿度 60%'],
    precipRange: ['降雪 28mm', '降雨 38mm', '降雨 25mm', '雨雪 30mm'],
    windBase: '风速 5.2m/s',
    cities: [
      { name: '阿斯塔纳(北)', deltaMin: -8, deltaMax: -6, note: '极寒多风' },
      { name: '阿拉木图(南)', deltaMin: 6, deltaMax: 6, note: '消费核心' },
      { name: '奇姆肯特(南)', deltaMin: 9, deltaMax: 9, note: '暖早春' },
      { name: '阿克托别(西)', deltaMin: -3, deltaMax: -2, note: '草原风大' },
    ],
  },
  by: {
    monthlyTemp: {
      1: [-8, -2], 2: [-7, -1], 3: [-3, 5], 4: [3, 13], 5: [9, 20], 6: [13, 23],
      7: [15, 25], 8: [14, 24], 9: [9, 18], 10: [4, 11], 11: [-1, 4], 12: [-5, 0],
    },
    seasonDesc: ['温带湿冷多雪，路面易结冰', '融雪多雨，换季收纳与防水刚需', '温和湿润偶阵雨，户外露营舒适', '阴雨绵绵降温，风衣雨靴主销'],
    seasonDetail: [
      '较俄罗斯温和但湿度高、体感阴冷，保暖鞋服、居家加湿与礼赠消费稳健。',
      '春季降雨增多，防风防水外套、折叠伞与汽车雨刷脚垫需求突出。',
      '气候宜人少酷暑，家庭郊游、儿童户外与家居收纳表现平稳。',
      '秋雨连绵日照缩短，室内照明、雨具与保暖针织品起量。',
    ],
    humidityRange: ['湿度 84%', '湿度 74%', '湿度 70%', '湿度 82%'],
    precipRange: ['降雪 42mm', '降雨 48mm', '降雨 75mm', '降雨 55mm'],
    windBase: '风速 3.8m/s',
    cities: [
      { name: '明斯克(中)', deltaMin: 0, deltaMax: 0, note: '首都核心' },
      { name: '布列斯特(西)', deltaMin: 2, deltaMax: 2, note: '温和湿润' },
      { name: '戈梅利(东南)', deltaMin: 1, deltaMax: 2, note: '夏暖冬凉' },
      { name: '维捷布斯克(北)', deltaMin: -2, deltaMax: -2, note: '偏冷多雪' },
    ],
  },
  uz: {
    monthlyTemp: {
      1: [-2, 7], 2: [0, 10], 3: [6, 16], 4: [11, 23], 5: [16, 29], 6: [20, 35],
      7: [22, 39], 8: [20, 37], 9: [14, 30], 10: [8, 22], 11: [3, 14], 12: [-1, 8],
    },
    seasonDesc: ['冬短温和少极寒，早晚微凉', '早春温暖花开，3月纳吾肉孜节爆发', '酷暑干热长达4个月(可达40°C+)', '金秋舒适干燥，家居数码旺季'],
    seasonDetail: [
      '冬季短暂温和，无需极寒装备，轻薄羽绒、手机配件与室内小家电为主力。',
      '3月即入暖春，纳吾肉孜节引爆服饰、厨具与家居软装消费。',
      '高温酷暑叠加强烈日照，便携风扇、车载遮阳、防晒与冷饮家电需求暴涨。',
      '秋季气候全年最宜人，婚庆家居、3C数码与开学季消费活跃。',
    ],
    humidityRange: ['湿度 66%', '湿度 52%', '湿度 32%', '湿度 50%'],
    precipRange: ['降雨 45mm', '降雨 52mm', '降雨 5mm', '降雨 28mm'],
    windBase: '风速 2.8m/s',
    cities: [
      { name: '塔什干(首都)', deltaMin: 0, deltaMax: 0, note: '消费核心' },
      { name: '撒马尔罕', deltaMin: -1, deltaMax: 1, note: '文旅重镇' },
      { name: '布哈拉(西)', deltaMin: 1, deltaMax: 3, note: '干燥炎热' },
      { name: '费尔干纳(东)', deltaMin: 0, deltaMax: 1, note: '人口密集' },
    ],
  },
  az: {
    monthlyTemp: {
      1: [3, 8], 2: [3, 9], 3: [6, 12], 4: [10, 18], 5: [15, 24], 6: [20, 29],
      7: [23, 33], 8: [23, 32], 9: [19, 27], 10: [14, 21], 11: [9, 15], 12: [5, 10],
    },
    seasonDesc: ['里海沿岸温和多风，极少降雪', '春暖风大，3月诺鲁孜节礼赠高峰', '海滨炎热干燥，防晒与时尚消费旺', '秋高气爽，11月黑五与换季同步'],
    seasonDetail: [
      '巴库冬季温和无严寒，主要以防风夹克、时尚配饰、3C与室内家居为主。',
      '诺鲁孜节(Novruz)期间烘焙模具、家居礼盒与春装消费集中释放。',
      '海滨度假与夏季炎热带动太阳镜、遮阳、轻户外与车载用品热销。',
      '温和舒适的秋季延长了户外与轻薄穿搭周期，11月进入大促高峰。',
    ],
    humidityRange: ['湿度 74%', '湿度 68%', '湿度 55%', '湿度 70%'],
    precipRange: ['降雨 25mm', '降雨 22mm', '降雨 8mm', '降雨 28mm'],
    windBase: '风速 6.4m/s (风城巴库)',
    cities: [
      { name: '巴库(里海)', deltaMin: 0, deltaMax: 0, note: '消费主力' },
      { name: '占贾(内陆)', deltaMin: -3, deltaMax: 1, note: '温差略大' },
      { name: '苏姆盖特', deltaMin: 0, deltaMax: 0, note: '沿海多风' },
      { name: '连科兰(南)', deltaMin: 1, deltaMax: 1, note: '亚热带湿润' },
    ],
  },
  am: {
    monthlyTemp: {
      1: [-7, 2], 2: [-5, 5], 3: [1, 12], 4: [7, 19], 5: [12, 25], 6: [16, 30],
      7: [19, 34], 8: [19, 34], 9: [14, 29], 10: [8, 21], 11: [2, 12], 12: [-4, 4],
    },
    seasonDesc: ['高原晴冷干燥，昼夜温差大', '春季多阵雨回暖快，咖啡与户外活跃', '夏季干热晴朗，防晒与3C配件旺', '秋爽宜人，早晚需防风外套'],
    seasonDetail: [
      '埃里温高原冬季晴冷但少极寒，家用咖啡具、取暖小家电与冬季汽配稳健。',
      '气温迅速回升，轻户外防风夹克、汽车保养与家居焕新起量。',
      '夏季干热少雨，防晒、饮水杯、车载降温与旅游摄影配件热销。',
      '秋季昼夜温差显著，针织外套、保温杯与3C数码表现亮眼。',
    ],
    humidityRange: ['湿度 72%', '湿度 58%', '湿度 40%', '湿度 58%'],
    precipRange: ['降雪 24mm', '降雨 42mm', '降雨 15mm', '降雨 25mm'],
    windBase: '风速 3.2m/s',
    cities: [
      { name: '埃里温(首都)', deltaMin: 0, deltaMax: 0, note: '核心市场' },
      { name: '久姆里(高寒)', deltaMin: -6, deltaMax: -5, note: '冬季偏冷' },
      { name: '瓦纳佐尔', deltaMin: -3, deltaMax: -3, note: '山地气候' },
      { name: '卡潘(南)', deltaMin: 2, deltaMax: 2, note: '较温和' },
    ],
  },
  ge: {
    monthlyTemp: {
      1: [-1, 7], 2: [0, 9], 3: [4, 13], 4: [9, 19], 5: [13, 24], 6: [17, 29],
      7: [20, 32], 8: [20, 32], 9: [16, 27], 10: [10, 20], 11: [5, 13], 12: [1, 8],
    },
    seasonDesc: ['温和湿润，黑海沿岸亚热带气候', '春暖花开多雨，文旅与数字游民活跃', '海滨温暖湿润，徒步露营旺季', '金秋红酒季，桌面数码与礼赠强'],
    seasonDetail: [
      '第比利斯与巴统冬季温和，山地雪场与室内数字游民数码、红酒周边双线热销。',
      '春季文旅升温，防水轻冲锋衣、旅行收纳与英俄双语3C配件起量。',
      '黑海巴统度假与高加索山地徒步高峰，轻户外与防晒装备需求大。',
      '秋季气候宜人且正值葡萄酒丰收季，红酒开瓶器、家居氛围灯表现突出。',
    ],
    humidityRange: ['湿度 74%', '湿度 68%', '湿度 62%', '湿度 72%'],
    precipRange: ['降雨 32mm', '降雨 60mm', '降雨 50mm', '降雨 45mm'],
    windBase: '风速 3.6m/s',
    cities: [
      { name: '第比利斯(东)', deltaMin: 0, deltaMax: 0, note: '首都核心' },
      { name: '巴统(黑海)', deltaMin: 4, deltaMax: 2, note: '亚热带多雨' },
      { name: '库塔伊西(西)', deltaMin: 2, deltaMax: 2, note: '温暖湿润' },
      { name: '古道里(雪山)', deltaMin: -10, deltaMax: -8, note: '滑雪胜地' },
    ],
  },
  kg: {
    monthlyTemp: {
      1: [-9, 2], 2: [-7, 4], 3: [0, 11], 4: [7, 19], 5: [12, 24], 6: [16, 29],
      7: [19, 32], 8: [17, 31], 9: [12, 25], 10: [5, 17], 11: [-1, 9], 12: [-6, 3],
    },
    seasonDesc: ['山地大陆性气候，晴冷干燥', '3月诺鲁孜节回暖，五金汽配起量', '夏季干爽宜人，伊塞克湖度假季', '秋凉温差大，保暖靴与应急电源热销'],
    seasonDetail: [
      '冬季晴冷干燥，五金汽配、太阳能照明与性价比保暖鞋服需求稳健。',
      '诺鲁孜节带动厨具套锅、家庭百货与春季换装直发增长。',
      '夏季气候舒适，山地自驾、户外露营与防晒周边热卖。',
      '10月起气温骤降，防风保暖手套、户外靴与取暖小家电提前起量。',
    ],
    humidityRange: ['湿度 68%', '湿度 58%', '湿度 44%', '湿度 60%'],
    precipRange: ['降雪 28mm', '降雨 55mm', '降雨 25mm', '降雨 35mm'],
    windBase: '风速 3.1m/s',
    cities: [
      { name: '比什凯克(北)', deltaMin: 0, deltaMax: 0, note: '口岸直达' },
      { name: '奥什(南)', deltaMin: 3, deltaMax: 3, note: '较温暖' },
      { name: '卡拉科尔(湖区)', deltaMin: -5, deltaMax: -5, note: '山地寒冷' },
      { name: '纳伦(高寒)', deltaMin: -9, deltaMax: -8, note: '极寒山区' },
    ],
  },
  mn: {
    monthlyTemp: {
      1: [-28, -15], 2: [-24, -10], 3: [-14, 0], 4: [-4, 10], 5: [4, 18], 6: [10, 23],
      7: [13, 25], 8: [10, 23], 9: [3, 17], 10: [-6, 8], 11: [-17, -4], 12: [-25, -13],
    },
    seasonDesc: ['极寒超长冬季(-30°C+)，极干多风', '春寒风沙大，4月仍需防风保暖', '短暂清爽盛夏，7月那达慕露营爆发', '9月下旬即入冬，极寒装备全年最早起量'],
    seasonDetail: [
      '乌兰巴托为世界最冷首都之一，极寒护膝、保温茶壶、空气净化器与汽车低温启动电源刚需极强。',
      '2月白月节(Tsagaan Sar)后仍持续低温风沙，防风面罩与室内加湿净化持续热销。',
      '7月那达慕大会(Naadam)引爆草原防风帐篷、车载冰箱与户外防晒消费。',
      '10月即跌破零下，保暖内衣、电暖与汽车防冻液较欧亚其他国家提前1个月爆发。',
    ],
    humidityRange: ['湿度 65%', '湿度 45%', '湿度 54%', '湿度 58%'],
    precipRange: ['降雪 6mm', '降雨 15mm', '降雨 65mm', '降雪 12mm'],
    windBase: '风速 4.8m/s',
    cities: [
      { name: '乌兰巴托', deltaMin: 0, deltaMax: 0, note: '极寒核心' },
      { name: '达尔汗(北)', deltaMin: -2, deltaMax: -1, note: '严寒干燥' },
      { name: '额尔登特', deltaMin: -1, deltaMax: -1, note: '矿业重镇' },
      { name: '扎门乌德(口岸)', deltaMin: 4, deltaMax: 4, note: '二连直通' },
    ],
  },
  tm: {
    monthlyTemp: {
      1: [0, 9], 2: [2, 12], 3: [7, 18], 4: [13, 25], 5: [19, 32], 6: [24, 38],
      7: [26, 42], 8: [24, 40], 9: [18, 34], 10: [11, 26], 11: [5, 17], 12: [1, 10],
    },
    seasonDesc: ['干旱温和短冬，日照充足', '快速升温干燥，防晒与加湿提前起量', '极端干旱酷暑(42°C+)，降温遮阳绝对刚需', '秋暖干燥，轻奢家居与净水小家电旺'],
    seasonDetail: [
      '阿什哈巴德冬季温和干燥，室内加湿器、净水器与轻奢餐桌摆件表现稳定。',
      '3–4月即进入高温前奏，汽车遮阳挡、防晒服饰与冷风扇提前起量。',
      '酷热沙漠气候，隔热窗帘、便携降温设备与防晒用品需求贯穿整个夏季。',
      '10月仍保持25°C+舒适气温，婚庆家居礼盒与厨房小家电需求旺盛。',
    ],
    humidityRange: ['湿度 62%', '湿度 46%', '湿度 26%', '湿度 45%'],
    precipRange: ['降雨 22mm', '降雨 32mm', '降雨 2mm', '降雨 15mm'],
    windBase: '风速 3.4m/s',
    cities: [
      { name: '阿什哈巴德', deltaMin: 0, deltaMax: 0, note: '首都核心' },
      { name: '土库曼纳巴德', deltaMin: -2, deltaMax: 1, note: '干旱炎热' },
      { name: '马雷(东)', deltaMin: -1, deltaMax: 2, note: '沙漠绿洲' },
      { name: '土库曼巴希(海)', deltaMin: 2, deltaMax: -3, note: '里海沿岸' },
    ],
  },
};

function getSeasonIndex(month: number): 0 | 1 | 2 | 3 {
  if (month === 12 || month <= 2) return 0; // 冬
  if (month <= 5) return 1; // 春
  if (month <= 8) return 2; // 夏
  return 3; // 秋
}

function getClimateIconForTemp(maxTemp: number, seasonIdx: number): string {
  if (maxTemp <= 2) return 'snow';
  if (maxTemp >= 25) return 'sun';
  if (seasonIdx === 1 || seasonIdx === 3) return 'leaf';
  return 'rain';
}

export function applyCountryClimate(
  countryId: LotmiCountryId,
  month: number,
  base: MonthlyData
): MonthlyData {
  if (countryId === 'ru') return base;

  if (countryId === 'all-10') {
    // 十国总览：展示 4 个代表性气候带国家对比（俄/哈/乌/蒙）
    const kzT = CLIMATE_MODELS.kz!.monthlyTemp[month];
    const uzT = CLIMATE_MODELS.uz!.monthlyTemp[month];
    const mnT = CLIMATE_MODELS.mn!.monthlyTemp[month];
    const ruSub = base.subRegions?.[0];
    const crossSubRegions: SubRegionClimate[] = [
      { name: '俄罗斯(莫斯科)', climate: ruSub?.climate || base.climate, temperature: ruSub?.temperature || base.temperature },
      { name: '哈萨克(阿拉木图)', climate: '中亚大陆气候', temperature: `${kzT[0] + 6}°C ~ ${kzT[1] + 6}°C` },
      { name: '乌兹别克(塔什干)', climate: '暖干中亚气候', temperature: `${uzT[0]}°C ~ ${uzT[1]}°C` },
      { name: '蒙古(乌兰巴托)', climate: '极寒草原气候', temperature: `${mnT[0]}°C ~ ${mnT[1]}°C` },
    ];
    return {
      ...base,
      climate: `欧亚十国跨气候带 · 北寒南暖温差超 25°C`,
      temperature: `${mnT[0]}°C (蒙/俄极寒) ~ ${uzT[1]}°C (中亚/高加索)`,
      weatherDetail: `十国横跨极寒(俄/蒙/哈北)与暖干(乌/阿/格/土)气候带，选品需按国家分批测款，避免一套季节品盲发十国。`,
      subRegions: crossSubRegions,
    };
  }

  const model = CLIMATE_MODELS[countryId];
  if (!model) return base;

  const sIdx = getSeasonIndex(month);
  const [minT, maxT] = model.monthlyTemp[month] || [0, 10];
  const subRegions: SubRegionClimate[] = model.cities.map((c) => ({
    name: c.name,
    climate: c.note,
    temperature: `${minT + c.deltaMin}°C ~ ${maxT + c.deltaMax}°C`,
  }));

  return {
    ...base,
    climate: model.seasonDesc[sIdx],
    temperature: `${minT}°C ~ ${maxT}°C`,
    climateIcon: getClimateIconForTemp(maxT, sIdx),
    weatherDetail: model.seasonDetail[sIdx],
    humidity: model.humidityRange[sIdx],
    precipitation: model.precipRange[sIdx],
    wind: model.windBase,
    subRegions,
  };
}
