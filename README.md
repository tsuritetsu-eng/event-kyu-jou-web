# KYU-JOU | イベントグッズ交換掲示板

ライブ・イベント会場でのランダムグッズ交換をサポートするWebアプリです。

## 構成
- フロントエンド: HTML / CSS / JavaScript ES Modules（GitHub Pages）
- API: Cloudflare Workers
- DB: Cloudflare D1（APAC）
- 認証: Google Identity Services（Google ID tokenをWorkerで検証）+ メールアドレス/パスワード（PBKDF2-SHA-256、署名付きセッショントークン）

## 画面
- `index.html`: ホーム・グッズ検索・新着求譲投稿
- `events.html`: イベント一覧・イベント登録と管理
- `event.html?id=<event-id>`: イベントごとの詳細・求譲投稿一覧

## フロントエンドの分割
- `js/api.js`: API通信・共通状態
- `js/auth.js`: アカウント登録・ログイン
- `js/events.js`: イベント表示・登録・編集・削除
- `js/posts.js`: 求譲投稿・検索・編集・募集終了
- `js/main.js`: ホーム画面
- `js/events-page.js`: イベント一覧画面
- `js/event-page.js`: イベント詳細画面

## 主な機能
- Googleアカウントでログイン・会員登録（既存メールアカウントへの安全な紐づけ）
- メールアドレス・パスワードでの登録・ログインも継続利用可能
- ユーザーによるイベント登録・編集・削除（投稿が紐づいたイベントは削除不可）
- イベントごとの求譲投稿一覧
- 求・譲アイテムをそれぞれ複数登録（各最大12件）
- アイテム画像URL（HTTPS）の任意登録
- イベント名・開催日・会場・説明
- 「譲」に登録されたグッズを対象にした文字検索
- イベント・募集状態フィルター
- 自分の投稿の絞り込み・編集・削除・募集終了・再開
- スマートフォン向けレイアウト

## Cloudflare デプロイ
- D1 データベース: `event-kyu-jou`
- Worker: `event-kyu-jou-api`
- API URL: https://event-kyu-jou-api.mrtsuritetsu.workers.dev
- JWT_SECRET は Cloudflare Worker Secret に保存し、GitHubには保存しません。Googleログインには Worker 変数 `GOOGLE_CLIENT_ID` と `js/config.js` の公開クライアントID設定が必要です。

既存D1には `worker/migrations/0002_event_management.sql` の変更（イベント作成者・説明列）を適用済みです。新規DBを作る場合は `worker/schema.sql` を実行してください。

Worker の更新は `worker/src/index.js` を編集し、`worker/wrangler.toml` の設定で `npx wrangler deploy` を実行します。

## GitHub Pages
GitHub リポジトリの Settings → Pages → Build and deployment → Source で **GitHub Actions** を選択してください。
`.github/workflows/pages.yml` により、設定後は `main` ブランチへの push ごとに自動デプロイされます。

公開URL: https://tsuritetsu-eng.github.io/event-kyu-jou-web/

## セキュリティ・今後の改善
- パスワードは平文ではなくPBKDF2ハッシュで保存します。旧バージョンで作成されたアカウントはログイン時に旧方式を確認し、新しい方式へ更新します。
- メールアドレスはログイン用で、公開画面には表示しません。
- メールアドレス確認・パスワード再設定・問い合わせDM・画像ファイルアップロード・レート制限は未実装です。一般公開前に追加してください。
- 画像は現時点ではHTTPS画像URLの登録方式です。
- 交換は人目のある会場内で行い、住所・電話番号・学校名などの個人情報を投稿しないでください。
