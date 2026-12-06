// コーヒータイプ診断の設問データ。
// 各選択肢が持つ strength / tasteAxis は beans.ts のフレーバーマップ座標と同じ軸（0〜100）。
// 全設問の平均値から、最も近い豆をおすすめとして提示する「加算スコア方式」。
export interface QuizOption {
  label: string;
  strength: number;
  tasteAxis: number;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "今日はどんなタイミングで飲みたい気分ですか？",
    options: [
      { label: "朝、気持ちよく一日を始めたい", strength: 25, tasteAxis: 15 },
      { label: "午後のひと休みに", strength: 50, tasteAxis: 48 },
      { label: "夜、ゆっくりした時間に", strength: 78, tasteAxis: 72 },
    ],
  },
  {
    question: "コーヒーはどんな飲み方が好みですか？",
    options: [
      { label: "ブラックで豆の味をしっかり感じたい", strength: 60, tasteAxis: 58 },
      { label: "少しミルクを足してまろやかに", strength: 45, tasteAxis: 42 },
      { label: "たっぷりミルクと合わせてカフェラテ風に", strength: 82, tasteAxis: 75 },
    ],
  },
  {
    question: "好きな食べ物に近いのはどれですか？",
    options: [
      { label: "柑橘やベリーなど、果物系のさっぱりしたもの", strength: 15, tasteAxis: 10 },
      { label: "ナッツやパンなど、香ばしいもの", strength: 50, tasteAxis: 45 },
      { label: "チョコレートやキャラメルなど、甘く濃厚なもの", strength: 72, tasteAxis: 78 },
    ],
  },
  {
    question: "今、どんな気分を求めていますか？",
    options: [
      { label: "シャキッと目を覚ましたい", strength: 70, tasteAxis: 60 },
      { label: "ほっと肩の力を抜きたい", strength: 32, tasteAxis: 28 },
      { label: "ちょっと特別な時間を楽しみたい", strength: 58, tasteAxis: 65 },
    ],
  },
  {
    question: "普段よく口にする飲み物に近いのは？",
    options: [
      { label: "紅茶やハーブティーなど、香りを楽しむもの", strength: 20, tasteAxis: 15 },
      { label: "コーラやエナジードリンクなど、しっかりした味のもの", strength: 70, tasteAxis: 65 },
      { label: "ワインやビールなど、大人の飲み物", strength: 60, tasteAxis: 72 },
    ],
  },
];
