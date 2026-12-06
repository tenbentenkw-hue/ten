// 店名・住所・営業形態などは引き続き検討中のため仮の内容です。
// 店名は「.ten」「Fika」など複数候補を検討中のため、決定次第ここを差し替えてください。
export const SITE = {
  name: ".ten",
  nameEn: "IT TO BE CONTINUED",
  tagline: "続いていく家",
  description:
    "大阪・弁天町にある、代々受け継がれてきた家を舞台に、焙煎コーヒーとお茶、パン教室やワークショップを通して人が集まる場所です。",
  address: "大阪市港区弁天町エリア（詳細住所は決まり次第お知らせします）",
  nearestStation: "弁天町駅周辺",
  tel: "000-0000-0000",
  email: "info@example.com",
  hours: [
    {
      label: "営業について",
      value: "当面は曜日限定でのオープンを予定しています（詳細は決まり次第お知らせします）",
    },
    { label: "ワークショップ", value: "完全予約制・開催日はお知らせをご確認ください" },
  ],
  sns: {
    instagram: "https://www.instagram.com/",
  },
  // ワークショップの予約は外部予約サービスへのリンクを想定（STORES予約・Coubicなど）
  bookingUrl: "#",
} as const;
