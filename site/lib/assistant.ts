import { blocked, estimate, ingredients, recipes, termFor, type Goal } from "@/lib/food";

type Weather = { place: string; date: string; temp: string; humidity: number; source: string };
type Gap = "water" | "potassium" | "betaCarotene" | "vc" | "fiber" | "calcium" | "iron" | "protein";

export const gapLabel: Record<Gap, string> = {
  water: "水分",
  potassium: "钾",
  betaCarotene: "β-胡萝卜素",
  vc: "维 C",
  fiber: "膳食纤维",
  calcium: "钙",
  iron: "铁",
  protein: "植物蛋白",
};

export const gapReason: Record<Gap, string> = {
  water: "天气热/干，出汗或呼吸丢水，口干是最直接的感受。",
  potassium: "出汗会带走钾；缺了容易乏力、没精神。",
  betaCarotene: "橙黄色/深绿色蔬菜吃得少，β-胡萝卜素容易不足。",
  vc: "当季蔬果少或放太久，维 C 容易不足。",
  fiber: "精米白面多、蔬菜少，膳食纤维容易不足。",
  calcium: "豆制品/绿叶菜少，钙容易不足。",
  iron: "全素人群的铁吸收要注意，搭配维 C 更好。",
  protein: "豆制品不够时，植物蛋白容易不足。",
};

const seasonOf = (id: string) => {
  if (["lichun","yushui","jingzhe","chunfen","qingming","guyu"].includes(id)) return "spring";
  if (["lixia","xiaoman","mangzhong","xiazhi","xiaoshu","dashu"].includes(id)) return "summer";
  if (["liqiu","chushu","bailu","qiufen","hanlu","shuangjiang"].includes(id)) return "autumn";
  return "winter";
};

const highWater = ["冬瓜","黄瓜","番茄","丝瓜","雪梨","白菜","白萝卜"];
const byId = new Map(ingredients.map((i) => [i.id, i]));

function waterScore(name: string, items: [string, number][]) {
  let n = /汤|羹|粥|饮/.test(name) ? 6 : 0;
  for (const [id] of items) {
    const ing = byId.get(id);
    if (ing && highWater.includes(ing.name)) n += 1;
  }
  return n;
}

function nutrientScore(est: ReturnType<typeof estimate>, gap: Gap) {
  if (gap === "water") return 0;
  if (gap === "potassium") return est.potassium / 100;
  if (gap === "betaCarotene") return est.betaCarotene / 1000;
  if (gap === "vc") return est.vc / 20;
  if (gap === "fiber") return est.fiber / 5;
  if (gap === "calcium") return est.calcium / 150;
  if (gap === "iron") return est.iron / 3;
  return est.protein / 15;
}

function score(recipe: any, term: any, month: number, gaps: Gap[], goal: Goal | "") {
  const items = recipe.items as [string, number][];
  const ings = items.map(([id]) => byId.get(id)).filter(Boolean) as any[];
  const est = estimate(recipe);
  const seasonal = ings.filter((i) => (i.season as number[]).includes(month)).length;
  const local = ings.filter((i) => i.local).length;
  const inTerm = ings.filter((i) => (term.ingredients as string[]).includes(i.name)).length;
  let s = seasonal * 1.5 + local + inTerm * 2 + (recipe.term === term.id ? 2 : 0);
  for (const g of gaps) {
    s += (g === "water" ? waterScore(recipe.name, items) : nutrientScore(est, g)) * 2;
  }
  if (goal) {
    if (goal === "calcium") s += est.calcium / 80;
    if (goal === "iron") s += est.iron / 2;
    if (goal === "fiber") s += est.fiber / 3;
    if (goal === "protein") s += est.protein / 8;
    if (goal === "lowfat") s += Math.max(0, 8 - est.fat / 3);
  }
  return s;
}

function partFor(id: string, grams: number, gaps: Gap[]) {
  const ing = byId.get(id) as any;
  if (!ing) return null;
  const f = grams / 100;
  const n = {
    potassium: Math.round((ing.per100g.potassium || 0) * f),
    betaCarotene: Math.round((ing.per100g.betaCarotene || 0) * f),
    vc: Math.round((ing.per100g.vc || 0) * f * 10) / 10,
    fiber: Math.round((ing.per100g.fiber || 0) * f * 10) / 10,
    calcium: Math.round((ing.per100g.calcium || 0) * f),
    iron: Math.round((ing.per100g.iron || 0) * f * 10) / 10,
    protein: Math.round((ing.per100g.protein || 0) * f * 10) / 10,
    kcal: Math.round((ing.per100g.kcal || 0) * f),
  };
  const matches: string[] = [];
  if (gaps.includes("water") && highWater.includes(ing.name)) matches.push("水分");
  if (gaps.includes("potassium") && n.potassium >= 30) matches.push("钾 " + n.potassium + "mg");
  if (gaps.includes("betaCarotene") && n.betaCarotene >= 50) matches.push("β-胡萝卜素 " + n.betaCarotene + "μg");
  if (gaps.includes("vc") && n.vc >= 3) matches.push("维 C " + n.vc + "mg");
  if (gaps.includes("fiber") && n.fiber >= 1) matches.push("纤维 " + n.fiber + "g");
  if (gaps.includes("calcium") && n.calcium >= 20) matches.push("钙 " + n.calcium + "mg");
  if (gaps.includes("iron") && n.iron >= 0.5) matches.push("铁 " + n.iron + "mg");
  if (gaps.includes("protein") && n.protein >= 2) matches.push("蛋白 " + n.protein + "g");
  return { id, name: ing.name, grams, ...n, matches, note: ing.note || "" };
}

export function buildDay(date: Date, avoid: string[] = [], goal: Goal | "" = "", weather?: Weather) {
  const term: any = termFor(date);
  const month = date.getMonth() + 1;
  const body: string[] = term.body || [];
  const gaps: Gap[] = term.gaps || [];
  const strategy: string[] = term.strategy || [];

  const pool0 = recipes.filter((r) => !blocked(r, avoid));
  const same = pool0.filter((r) => seasonOf(r.term) === seasonOf(term.id));
  const pool = same.length >= 3 ? same : pool0;
  const ranked = pool
    .map((r) => ({ r, s: score(r, term, month, gaps, goal) }))
    .sort((a, b) => b.s - a.s);

  const primaryRecipe = ranked[0].r as any;
  const primaryParts = (primaryRecipe.items as [string, number][])
    .map(([id, g]) => partFor(id, g, gaps))
    .filter(Boolean) as any[];
  const primaryEst = estimate(primaryRecipe);
  const alternatives = ranked.slice(1, 3).map(({ r }) => {
    const rr = r as any;
    return {
      id: rr.id,
      name: rr.name,
      term: rr.term,
      steps: rr.steps,
      est: estimate(rr),
      items: (rr.items as [string, number][]).map(([id, g]) => ({ name: byId.get(id)?.name ?? id, grams: g })),
      citations: (rr.refs as string[]),
    };
  });

  const bodyText = body.length ? body.join("、") : "这个节气的常见感受";
  const gapText = gaps.map((g) => gapLabel[g]).join("、");
  const foodText = primaryParts.map((p) => p.name).join("、");
  const why = [
    term.name + "前后，" + bodyText + "；这是这个节气常见的感受，不是诊断。",
    "菜单设计上，先补 " + gapText + "：" + gaps.map((g) => gapReason[g]).join(" "),
    "所以选 " + foodText + "，做一道 " + primaryRecipe.name + "；" + (strategy.length ? "用" + strategy.join("、") + "的方式。" : ""),
  ];

  return {
    term,
    weather: weather || null,
    profile: { body, gaps, strategy },
    primary: {
      id: primaryRecipe.id,
      name: primaryRecipe.name,
      steps: primaryRecipe.steps as string[],
      culture: primaryRecipe.culture,
      estimate: primaryEst,
      parts: primaryParts,
      why,
      citations: primaryRecipe.refs as string[],
    },
    alternatives,
    disclaimer: "这是按节气与成分表做的菜单设计，不是诊断；持续口干、乏力、便秘请就医。",
    goal,
    avoid,
  };
}
