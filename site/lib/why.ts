import { daily, type Goal } from "@/lib/food";

type WeatherLike = { place: string; date: string; temp: string; humidity: number; source: string };

function climateLine(w: WeatherLike) {
  const nums = (w.temp.match(/\d+/g) || []).map(Number);
  const min = nums.length ? Math.min(...nums) : 10;
  const max = nums.length ? Math.max(...nums) : 20;
  if (max >= 28) return "湿热、日照强：多汤水、少油，优先当季瓜果。";
  if (w.humidity >= 70) return "湿度高、温差较大：少油、汤水，注意食材新鲜与彻底加热。";
  if (min <= 5) return "干冷、昼夜温差大：优先热食、汤水与当季蔬果；这是天气，不是体质诊断。";
  return "温差较大、空气偏干：热食与当季蔬果为主；这是天气，不是体质诊断。";
}

function seasonNote(month: number) {
  if (month >= 6 && month <= 8) return "出汗多，钾、水分与维 C 容易不足；注意食材新鲜、彻底加热。";
  if (month >= 9 && month <= 10) return "气候转干，维 A、膳食纤维与水分容易不足；根茎、梨藕正当时。";
  if (month >= 3 && month <= 5) return "绿叶菜多，但也是过敏季；深色蔬菜应占一天蔬菜的一半。";
  return "冬季蔬果种类少，维 C、叶酸、钙容易不足。";
}

function focusFor(goal: Goal | "", month: number) {
  if (goal === "calcium") return "钙 · 维 C · 蛋白质";
  if (goal === "iron") return "铁 · 维 C · 叶酸";
  if (goal === "fiber") return "膳食纤维 · 钾 · 维 C";
  if (goal === "protein") return "植物蛋白 · 钙 · 维 B1";
  if (goal === "lowfat") return "低脂 · 膳食纤维 · 钾";
  if (month >= 6 && month <= 8) return "钾 · 维 C · 水分 · 膳食纤维";
  if (month >= 9 && month <= 10) return "维 A · 膳食纤维 · 钾";
  return "叶酸 · 维 C · 钙 · 膳食纤维";
}

const blurbs: Record<string, string> = {
  r28: "南瓜老熟、百合清甜，蒸出来的甜。",
  r29: "莲藕粉、山药绵，一锅秋天的汤。",
  r30: "芋头粉、板栗香，山里的秋收。",
  r13: "春笋脆、洋芋糯，一锅把春天焖进米里。",
  r14: "荠菜鲜、豆腐嫩，一碗春天的羹。",
  r15: "香椿紫红，焯水后拌豆腐。",
  r16: "莴笋脆、木耳滑，少油快炒。",
  r17: "番茄出沙，酸汤解暑。",
  r18: "黄瓜拍裂，木耳焯脆。",
  r19: "茄子软、豇豆糯，夏天的一锅。",
  r20: "冬瓜连皮，薏米慢煮。",
  r21: "苦瓜先腌，毛豆先焯。",
  r22: "豆开花，不加糖。",
  r23: "板栗甜、洋芋糯，秋收一锅。",
  r24: "芋头粉、香菇鲜，蒸出来的。",
  r25: "红薯甜，小米稠，不加糖。",
  r26: "银耳出胶靠时间，百合后下。",
  r27: "菱角粉糯，洱海的水气。",
  r1: "一碗热汤，把冬天最嫩的绿和豆腐的钙一起端上来。",
  r2: "冬早蚕豆的粉糯配洋芋，植物蛋白和慢碳都够。",
  r3: "萝卜清甜、香菇提鲜，晚上吃也不负担。",
  r4: "藕粉糯、花生香，慢碳和不饱和脂肪。",
  r5: "山药绵软、枸杞点色，早饭或夜宵都合适。",
  r6: "苦荞微苦回甘，一季一收的山地谷物。",
  r7: "核桃的油脂帮菠菜的脂溶性维生素吸收。",
  r8: "木耳脆、白菜甜，大火快炒最清口。",
  r9: "薄荷解腻，豆腐清凉，不用重油。",
  r10: "老南瓜越存越甜，小米粥底温和。",
  r11: "荸荠雪梨，不加糖的甜汤。",
  r12: "酸腌菜提味，洋芋管饱；限盐版。",
};

const costs: Record<string, string> = {
  r28: "约 5 元", r29: "约 7 元", r30: "约 8 元",
  r13: "约 8 元", r14: "约 6 元", r15: "约 7 元", r16: "约 5 元",
  r17: "约 6 元", r18: "约 5 元", r19: "约 7 元", r20: "约 5 元",
  r21: "约 6 元", r22: "约 3 元", r23: "约 8 元", r24: "约 7 元",
  r25: "约 4 元", r26: "约 8 元", r27: "约 9 元",
  r1: "约 6 元", r2: "约 8 元", r3: "约 7 元", r4: "约 8 元",
  r5: "约 6 元", r6: "约 4 元", r7: "约 9 元", r8: "约 5 元",
  r9: "约 6 元", r10: "约 4 元", r11: "约 7 元", r12: "约 5 元",
};

const where: Record<string, string> = {
  r1: "北门市场 / 古城农贸市场（豌豆尖、豆腐）",
  r2: "北门市场（青蚕豆、洋芋）",
  r3: "北门市场 / 古城农贸市场（白萝卜、香菇）",
  r4: "北门市场（莲藕、花生）",
  r5: "北门市场（山药、枸杞）",
  r6: "古城粮油店 / 三月街（苦荞粉）",
  r7: "北门市场（菠菜、核桃）",
  r8: "北门市场（木耳、白菜）",
  r9: "北门市场（薄荷、豆腐）",
  r10: "北门市场（老南瓜、小米）",
  r11: "北门市场（荸荠、雪梨）",
  r12: "北门市场（酸腌菜、洋芋）",
};

export function whyToday(date = new Date("2026-11-28"), avoid: string[] = [], weatherOverride?: WeatherLike, goal: Goal | "" = "") {
  const d = daily(date, avoid, goal);
  const w = weatherOverride || d.weather;
  const month = date.getMonth() + 1;
  const climate = climateLine(w);
  const focus = focusFor(goal, month);
  const steps = [
    {
      k: "节气",
      t: d.term.name + " · " + d.term.hou.join(" / "),
      d: d.term.line,
      tag: "文化",
    },
    {
      k: "气候",
      t: w.temp + " · 湿度 " + w.humidity + "%",
      d: climate,
      tag: "天气",
    },
    {
      k: "营养",
      t: focus,
      d: seasonNote(month) + " 不做体质诊断；全素人群另注意 B12、维生素 D、铁与锌。",
      tag: "证据",
    },
    {
      k: "这一口",
      t: d.dishes.map((x) => x.name).join(" / "),
      d: "当季 + 本地 + 缺口，三道菜互补；不承诺任何健康效果。",
      tag: "推荐",
    },
  ];

  const dishes = d.dishes.map((dish) => {
    const names = dish.items.map((i) => i.name + " " + i.grams + "g").join("、");
    return {
      ...dish,
      blurb: blurbs[dish.id] ?? "当季、简单、能天天吃。",
      why: [
        "当季/本地：" + names + "。",
        "气候：" + climate,
        "营养估算：" + dish.estimate.kcal + " kcal，蛋白 " + dish.estimate.protein + "g，纤维 " + dish.estimate.fiber + "g，钙 " + dish.estimate.calcium + "mg（±15%）。",
        "指南：深色蔬菜应占一天蔬菜的一半；全素注意 B12、维生素 D、铁与锌（膳食指南 2022）。",
      ],
      cook: dish.steps.join("；"),
      where: where[dish.id] ?? "北门市场 / 古城农贸市场",
      cost: costs[dish.id] ?? "约 6 元",
    };
  });

  return {
    ...d,
    weather: w,
    goal,
    steps,
    dishes,
    generatedAt: new Date().toISOString(),
    note: "数字由成分表计算，节气/性味只做文化；不构成医疗、营养或诊疗建议。",
  };
}
