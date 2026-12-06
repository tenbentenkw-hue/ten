// 仮の店舗情報。実際の情報が決まり次第ここを差し替えるだけで全ページに反映されます。
export const SITE = {
  name: "まめと、くらし",
  nameEn: "MAME TO KURASHI",
  tagline: "自家焙煎コーヒーと、暮らしを手でつくるワークショップ",
  description:
    "自家焙煎コーヒー豆の販売と、パン教室・コーヒー教室・クラフト教室などのワークショップを開催する小さなお店です。",
  address: "〇〇県〇〇市〇〇町1-2-3",
  nearestStation: "〇〇駅から徒歩5分",
  tel: "000-0000-0000",
  email: "info@example.com",
  hours: [
    { label: "店舗営業", value: "10:00 - 18:00（水曜定休）" },
    { label: "ワークショップ", value: "完全予約制・開催日はお知らせをご確認ください" },
  ],
  sns: {
    instagram: "https://www.instagram.com/",
  },
  // ワークショップの予約は外部予約サービスへのリンクを想定（STORES予約・Coubicなど）
  bookingUrl: "#",
} as const;
