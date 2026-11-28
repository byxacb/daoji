import { daily } from "@/lib/food";

const blurbs: Record<string, string> = {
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

export function whyToday(date = new Date("2026-11-28"), avoid: string[] = []) {
  const d = daily(date, avoid);
  const steps = [
    {
      k: "节气",
      t: d.term.name + " · " + d.term.hou.join(" / "),
      d: d.term.line,
      tag: "文化",
    },
    {
      k: "气候",
      t: d.weather.temp + " · 湿度 " + d.weather.humidity + "%",
      d: "干冷、昼夜温差大：优先热食、汤水与当季蔬果；这是天气，不是体质诊断。",
      tag: "天气",
    },
    {
      k: "营养",
      t: "叶酸 · 维 C · 钙 · 膳食纤维",
      d: "冬季蔬果与豆制品容易不足；全素人群另注意 B12、维生素 D、铁与锌（膳食指南）。",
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
        "气候：干冷、昼夜温差大，热汤/热菜比冷盘更合。",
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
    steps,
    dishes,
    generatedAt: new Date().toISOString(),
    note: "数字由成分表计算，节气/性味只做文化；不构成医疗、营养或诊疗建议。",
  };
}
