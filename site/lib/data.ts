export type Mode = "spot" | "season" | "service";

export type Update = { at: string; text: string };

export type PromiseItem = {
  id: string;
  title: string;
  issuer: string;
  issuerMeta: string;
  mode: Mode;
  category: string;
  image: string;
  story: string;
  unit: string;
  price: number;
  capacity: number;
  claimed: number;
  deliverAt: string;
  deliverNote: string;
  risk: string;
  signature: string;
  updates: Update[];
  fulfilled: number;
};

export const modeLabel: Record<Mode, string> = {
  spot: "当周现货",
  season: "一季预售",
  service: "服务份额",
};

export const promises: PromiseItem[] = [
  {
    id: "tomato-apeng",
    title: "阿鹏的番茄，这周熟了两百斤",
    issuer: "阿鹏",
    issuerMeta: "大理银桥 · 两亩露地",
    mode: "spot",
    category: "当周现货",
    image: "/img/tomato.jpg",
    story:
      "两亩地，种了四年。今年雨水多，熟得比往年早。两百斤挂在藤上，等不到下周。阿鹏不会写文案，也不会开小店，他只会在村口等人来收。",
    unit: "5 斤 / 份",
    price: 30,
    capacity: 40,
    claimed: 8,
    deliverAt: "11 月 29 日 18:00 前",
    deliverNote: "银桥地里自摘，或送到大理玩场",
    risk: "熟度不一，介意勿拍；雨天顺延，烂果按份退稻米。",
    signature: "ed25519:9f3c41d8…a71e",
    updates: [
      { at: "11-28 09:12", text: "今早摘了 12 份，已经放在地头。第一批认领的可以来取了。" },
      { at: "11-27 18:40", text: "雨停了，明天开始摘。熟度刚好，酸甜。" },
    ],
    fulfilled: 8,
  },
  {
    id: "yunfeng-autumn",
    title: "把明年的米，先卖给相信我们的人",
    issuer: "云丰耕乡合作社",
    issuerMeta: "云南 · 昆明 · 乡建节点",
    mode: "season",
    category: "一季预售",
    image: "/img/rice.jpg",
    story:
      "合作社有 54 户社员，种生态稻已经第七年。每年春耕要垫钱，秋收才回款。今年他们想把明年十月的一百份收成，提前交给社区——先拿到稻米，再慢慢种。",
    unit: "20 斤稻米 + 10 斤豆 / 份",
    price: 300,
    capacity: 100,
    claimed: 13,
    deliverAt: "2027 年 10 月",
    deliverNote: "昆明自提，或省内寄送（运费到付）",
    risk: "减产按实际收成比例分配；不以现金退还，可转下一季或兑换其他节点产品。",
    signature: "ed25519:41b7…c902",
    updates: [
      { at: "11-26 16:20", text: "谷种已经订好，是去年的老品种。育秧在清明后。" },
    ],
    fulfilled: 0,
  },
  {
    id: "lexiang-plot",
    title: "一垄菜园，从春到秋",
    issuer: "乐闲谷社区农场",
    issuerMeta: "上海奉贤 · 86 亩 · 乡建节点",
    mode: "service",
    category: "服务份额",
    image: "/img/rice.jpg",
    story:
      "一垄二十米的地，二十周应季菜。你可以每周末来种，也可以交给农场代管，菜长好了给你留着。城里人缺的不是菜，是一块能蹲下去的地。",
    unit: "20 周应季菜 / 份",
    price: 800,
    capacity: 20,
    claimed: 8,
    deliverAt: "2027 年 3 月 — 10 月",
    deliverNote: "每周六宅配，或到农场自取",
    risk: "极端天气导致缺菜，顺延周次；可转赠，不可退稻米。",
    signature: "ed25519:7d20…1f44",
    updates: [],
    fulfilled: 0,
  },
];

export const network = {
  nodes: 31,
  balance: 7485437,
  tasks: 6,
  top4Share: 0.51,
  fetchedAt: "2026-11-28 14:00",
};

export const fmt = (n: number) => n.toLocaleString("zh-CN");

export const rmb = (rice: number) => (rice / 10).toLocaleString("zh-CN", { maximumFractionDigits: 0 });

export function getPromise(id: string) {
  return promises.find((p) => p.id === id);
}

export const demoOrders = [
  { id: "DJ-2026-0008", promise: "阿鹏的番茄", buyer: "@jiang", qty: 2, rice: 60, status: "待交付", at: "11-28 13:42" },
  { id: "DJ-2026-0007", promise: "阿鹏的番茄", buyer: "@noodles", qty: 1, rice: 30, status: "已兑现", at: "11-28 12:10" },
  { id: "DJ-2026-0006", promise: "云丰 · 秋收份额", buyer: "@sunzhe", qty: 1, rice: 300, status: "待交付", at: "11-28 11:36" },
];
