import { weather as fallback } from "@/lib/food";

export type WeatherInfo = { place: string; date: string; temp: string; humidity: number; source: string };

let cache: { at: number; data: WeatherInfo } | null = null;

export async function getWeather(dateISO: string): Promise<WeatherInfo> {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
  if (dateISO !== today) {
    const m = Number(dateISO.slice(5, 7));
    const normals =
      m >= 3 && m <= 5 ? { temp: "8–20℃", humidity: 50 } :
      m >= 6 && m <= 8 ? { temp: "17–26℃", humidity: 75 } :
      m >= 9 && m <= 10 ? { temp: "11–22℃", humidity: 65 } :
      { temp: "4–17℃", humidity: 33 };
    return { place: "大理·下关", date: dateISO, temp: normals.temp, humidity: normals.humidity, source: "内置季节（非实时）" };
  }
  if (cache && Date.now() - cache.at < 30 * 60 * 1000) return cache.data;
  try {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=25.6065&longitude=100.2676&current=temperature_2m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FShanghai&forecast_days=1";
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) throw new Error("weather");
    const j = await res.json();
    const max = Math.round(j?.daily?.temperature_2m_max?.[0]);
    const min = Math.round(j?.daily?.temperature_2m_min?.[0]);
    const humidity = Math.round(j?.current?.relative_humidity_2m);
    if (!Number.isFinite(max) || !Number.isFinite(min) || !Number.isFinite(humidity)) throw new Error("shape");
    const data: WeatherInfo = { place: "大理·下关", date: dateISO, temp: min + "–" + max + "℃", humidity, source: "open-meteo 实时" };
    cache = { at: Date.now(), data };
    return data;
  } catch {
    return { ...(fallback as WeatherInfo), date: dateISO, source: "内置（实时失败）" };
  }
}
