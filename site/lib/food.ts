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
  return terms.find((t) => iso >= t.start && iso <= t.end) ?? terms[1];
}

export function estimate(recipe: Recipe) {
  const total = { kcal: 0, protein: 0, fat: 0, carb: 0, fiber: 0, calcium: 0, iron: 0, vc: 0 };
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

export function daily(date = new Date("2026-11-28"), avoid: string[] = []) {
  const term = termFor(date);
  const month = date.getMonth() + 1;
  const candidates = recipes.filter((r) => !blocked(r, avoid));
  const scored = candidates.map((r) => {
    const items = (r.items as [string, number][]).map(([id]) => byId.get(id)!).filter(Boolean);
    const seasonal = items.filter((i) => i.season.includes(month)).length;
    const local = items.filter((i) => i.local).length;
    const inTerm = items.filter((i) => term.ingredients.includes(i.name)).length;
    return { r, score: seasonal * 3 + local * 2 + inTerm * 4 + (r.term === term.id ? 2 : 0) };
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
    weather,
    month,
    dishes: picked,
    rationale: term.line,
    disclaimer: "营养值为按《中国食物成分表（第6版）》口径的估算（±15%），因品种、产地、烹饪而异；本内容不构成医疗、营养或诊疗建议。",
    avoid,
  };
}
