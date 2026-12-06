// フレーバーマップで使う焙煎豆のサンプルデータ。
// 実際のラインナップが決まるまでは、価格や商品名の確定情報としてではなく
// 「焙煎度合いによる味の違い」を示す目印として扱う。
export type Roast = "浅煎り" | "中煎り" | "深煎り";

export interface Bean {
  name: string;
  roast: Roast;
  note: string;
  /** 0=マイルド 100=コク（フレーバーマップ横軸） */
  strength: number;
  /** 0=酸味 100=苦味（フレーバーマップ縦軸） */
  tasteAxis: number;
}

export const beans: Bean[] = [
  {
    name: "ダークロースト ブレンド",
    roast: "深煎り",
    note: "どっしりとした苦味と厚みのあるコク。ミルクとの相性も◎。",
    strength: 82,
    tasteAxis: 85,
  },
  {
    name: "モカ スイートブレンド",
    roast: "深煎り",
    note: "深煎りながら焦がし砂糖のような甘い香ばしさが残る一杯。",
    strength: 68,
    tasteAxis: 68,
  },
  {
    name: "スタンダードブレンド",
    roast: "中煎り",
    note: "酸味と苦味のバランスがよい、毎日飲みたい定番の味わい。",
    strength: 50,
    tasteAxis: 50,
  },
  {
    name: "ブラジル サントス",
    roast: "中煎り",
    note: "ナッツのような香ばしさとまろやかな甘み。",
    strength: 55,
    tasteAxis: 42,
  },
  {
    name: "グアテマラ ウエウエテナンゴ",
    roast: "浅煎り",
    note: "やさしい酸味とすっきりとした後味。",
    strength: 28,
    tasteAxis: 22,
  },
  {
    name: "エチオピア ナチュラル",
    roast: "浅煎り",
    note: "ベリーのような華やかな酸味とフローラルな香り。",
    strength: 18,
    tasteAxis: 12,
  },
];

export const roastColor: Record<Roast, string> = {
  浅煎り: "bg-leaf text-white",
  中煎り: "bg-roast text-white",
  深煎り: "bg-bark text-cream",
};

export const roastIconColor: Record<Roast, string> = {
  浅煎り: "text-leaf-dark",
  中煎り: "text-roast-dark",
  深煎り: "text-bark",
};
