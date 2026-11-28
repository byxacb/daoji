import data from "@/data/food.json";

export type Ingredient = (typeof data.ingredients)[number];
export type Recipe = (typeof data.recipes)[number];
export type Term = (typeof data.terms)[number];

export const terms = data.terms as Term[];
export const ingredients = data.ingredients as Ingredient[];
export const recipes = data.recipes as Recipe[];
export const refs = data.refs as Record<string, { title: string; author?: string; publisher?: string; tier: string; note?: string }>;
export const weather = data.meta.weather;

const byId = new Map(ingredients.map((i) => [i.id, i]));

export function termFor(date: Date): Term {
  const iso = date.toISOString().slice(0, 10);
  const hit = terms.find((t) => iso >= t.start && iso <= t.end);
  if (hit) return hit;
  for (const shift of [-1, 1]) {
    const d = new Date(date);
    d.setUTCFullYear(date.getUTCFullYear() + shift);
    const alt = d.toISOString().slice(0, 10);
    const found = terms.find((t) => alt >= t.start && alt <= t.end);
    if (found) return found;
  }
  return terms[0];
}

export function estimate(recipe: Recipe) {
  const total = { kcal: 0, protein: 0, fat: 0, carb: 0, fiber: 0, calcium: 0, iron: 0, vc: 0, potassium: 0, betaCarotene: 0 };
  for (const [id, grams] of recipe.items as [string, number][]) {
    const ing = byId.get(id);
    if (!ing) continue;
    for (const k of Object.keys(total) as (keyof typeof total)[]) {
      total[k] += ((ing.per100g as Record<string, number>)[k] ?? 0) * (grams / 100);
    }
  }
  return Object.fromEntries(Object.entries(total).map(([k, v]) => [k, Math.round(v * 10) / 10])) as typeof total;
}

export function citations(recipe: Recipe) {
  return (recipe.refs as string[]).map((id) => ({ id, ...(refs[id] ?? { title: id, tier: "C" }) }));
}

export function blocked(recipe: Recipe, avoid: string[]) {
  if (!avoid.length) return false;
  return (recipe.items as [string, number][]).some(([id]) => {
    const ing = byId.get(id);
    if (!ing) return false;
    return ing.avoid.some((a) => avoid.some((x) => a.includes(x) || x.includes(a))) ||
      ing.allergens.some((a) => avoid.some((x) => a.includes(x) || x.includes(a)));
  });
}

export type Goal = "calcium" | "iron" | "fiber" | "protein" | "lowfat";

function goalScore(est: ReturnType<typeof estimate>, goal: Goal | "") {
  if (!goal) return 0;
  const kcal = Math.max(est.kcal, 1);
  if (goal === "calcium") return Math.min(10, (est.calcium / kcal) * 1200);
  if (goal === "iron") return Math.min(10, (est.iron / kcal) * 1200);
  if (goal === "fiber") return Math.min(10, (est.fiber / kcal) * 1200);
  if (goal === "protein") return Math.min(10, (est.protein / kcal) * 1200);
  return Math.min(10, Math.max(0, 10 - (est.fat / kcal) * 1200));
}

const seasonOf = (termId: string) => {
  if (["lichun", "yushui", "jingzhe", "chunfen", "qingming", "guyu"].includes(termId)) return "spring";
  if (["lixia", "xiaoman", "mangzhong", "xiazhi", "xiaoshu", "dashu"].includes(termId)) return "summer";
  if (["liqiu", "chushu", "bailu", "qiufen", "hanlu", "shuangjiang"].includes(termId)) return "autumn";
  return "winter";
};

export function daily(date = new Date("2026-11-28"), avoid: string[] = [], goal: Goal | "" = "", weatherOverride?: { place: string; date: string; temp: string; humidity: number; source: string }) {
  const term = termFor(date);
  const month = date.getMonth() + 1;
  const currentSeason = seasonOf(term.id);
  const candidates0 = recipes.filter((r) => !blocked(r, avoid));
  const same = candidates0.filter((r) => seasonOf(r.term) === currentSeason);
  const candidates = same.length >= 6 ? same : candidates0;
  const scored = candidates.map((r) => {
    const items = (r.items as [string, number][]).map(([id]) => byId.get(id)!).filter(Boolean);
    const seasonal = items.filter((i) => i.season.includes(month)).length;
    const local = items.filter((i) => i.local).length;
    const inTerm = items.filter((i) => term.ingredients.includes(i.name)).length;
    const g = goalScore(estimate(r), goal);
    return { r, score: seasonal * 3 + local * 2 + inTerm * 4 + (r.term === term.id ? 2 : 0) + g * 1.5 };
  }).sort((a, b) => b.score - a.score);

  const picked = scored.slice(0, 3).map(({ r }) => ({
    id: r.id,
    name: r.name,
    steps: r.steps,
    culture: r.culture,
    items: (r.items as [string, number][]).map(([id, g]) => ({ id, name: byId.get(id)?.name ?? id, grams: g })),
    estimate: estimate(r),
    citations: citations(r),
  }));

  return {
    term,
    weather: weatherOverride ?? weather,
    month,
    dishes: picked,
    rationale: term.line,
    disclaimer: "营养值为按《中国食物成分表（第6版）》口径的估算（±15%），因品种、产地、烹饪而异；本内容不构成医疗、营养或诊疗建议。",
    avoid,
    goal,
  };
}
