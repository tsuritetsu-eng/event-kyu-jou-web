# KYU-JOU | イベントグッズ交換掲示板

ライブ・イベント会場でのランダムグッズ交換をサポートするWebアプリです。

## 構成
- フロントエンド: HTML / CSS / JavaScript（GitHub Pages）
- API: Cloudflare Workers
- DB: Cloudflare D1（APAC）
- 認証: メールアドレス + パスワード（PBKDF2-SHA-256、署名付きセッショントークン）

## 実装済みの初期機能
- アカウント登録・ログイン
- 求・譲アイテムをそれぞれ複数登録（各最大12件）
- アイテム画像URL（HTTPS）の任意登録
- イベント名・開催日・会場、交換場所・時間、備考
- 「譲」に登録されたグッズを対象にした文字検索
- イベント・募集状態フィルター
- 自分の投稿の絞り込み・編集・削除・募集終了・再開
- スマートフォン向けレイアウト

## デプロイ状況
- D1 データベース `event-kyu-jou` は作成済みで、テーブル・インデックスを適用済みです。
- Worker `event-kyu-jou-api` はデプロイ済みです。
- API URL: https://event-kyu-jou-api.mrtsuritetsu.workers.dev
- JWT_SECRET は Cloudflare Worker Secret として設定済みです（値はリポジトリに保存していません）。
- フロントエンドは上記 API URL に接続する設定です。

## GitHub Pages の有効化
GitHub リポジトリの Settings → Pages → Build and deployment → Source で **GitHub Actions** を選択してください。
`.github/workflows/pages.yml` を追加済みなので、設定後は `main` ブランチへの push ごとに自動デプロイされます。

公開予定URL: https://tsuritetsu-eng.github.io/event-kyu-jou-web/

## Worker の更新
Worker のソースは `worker/src/index.js` です。更新する場合は、リポジトリを clone して:

```bash
cd worker
npx wrangler login
npx wrangler deploy
```

`JWT_SECRET` は Worker Secret として設定済みです。再設定が必要な場合は `npx wrangler secret put JWT_SECRET` を使ってください。秘密値を GitHub にコミットしないでください。

## セキュリティ・今後の改善
- D1 に保存するパスワードは平文ではなく PBKDF2 のハッシュです。
- メールアドレスはログイン用で、公開画面には表示しません。
- 現在の初期版はメールアドレス確認・パスワード再設定・問い合わせ用DM・画像ファイルアップロード・レート制限・高度な不正利用対策を未実装です。一般公開前に追加してください。
- 画像は現時点ではHTTPS画像URLの登録方式です。ファイルを直接アップロードする機能は未実装です。
- 交換は人目のある会場内で行い、住所・電話番号・学校名などの個人情報を投稿しないでください。
