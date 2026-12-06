# .ten（仮）サイト

大阪・弁天町の家を舞台にした「続いていく家」をコンセプトに、焙煎コーヒー・お茶・パン教室などのワークショップを行う場所のウェブサイトです。
Astro + Tailwind CSS による静的サイトで構築しています。

店名は「.ten」「Fika」など複数候補を検討中で未確定、住所・ワークショップ内容なども現時点では仮の内容です。実際の情報が決まり次第、以下を差し替えてください。

- `src/site.config.ts` … 店名・住所・営業時間・SNS・予約リンクなど
- `src/content/workshops/*.md` … ワークショップ各講座の内容
- `src/data/beans.ts` … コーヒー豆のラインナップ・フレーバーマップの座標

## ページ構成

- `/` トップページ
- `/about/` お店について
- `/coffee/` コーヒー豆・フレーバーマップ
- `/workshops/` ワークショップ一覧（カテゴリ別）
- `/workshops/[id]/` ワークショップ詳細（`src/content/workshops/` の各ファイルから自動生成）
- `/access/` アクセス
- `/contact/` お問い合わせ

## コマンド

| コマンド | 内容 |
| :-- | :-- |
| `npm install` | 依存パッケージのインストール |
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | `./dist/` に静的ファイルを出力 |
| `npm run preview` | ビルド結果をローカルでプレビュー |

## デプロイ

`main` ブランチに push すると `.github/workflows/deploy.yml` が GitHub Pages に自動デプロイします。
リポジトリの Settings → Pages → Source を「GitHub Actions」に設定してください。

将来的に Cloudflare Pages 等へ移行する場合も、`npm run build` で生成される `./dist/` をそのまま使えます
（Cloudflare Pages のビルド設定：Build command `npm run build` / Output directory `dist`）。

## 予約・問い合わせの実装について

静的サイトのためサーバー処理は行えません。

- ワークショップ予約：各詳細ページの「予約へ進む」ボタンは仮リンクです。STORES予約・Coubic・TimeRex 等の外部予約サービスの URL に差し替えてください（`src/site.config.ts` の `bookingUrl`）。
- お問い合わせフォーム：`src/pages/contact.astro` の `<form>` は送信先未設定です。Formspree や Getform などのフォーム送信サービスの action URL に差し替えてください。
