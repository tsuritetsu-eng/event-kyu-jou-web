# KYU-JOU | イベントグッズ交換掲示板

ライブ・イベント会場でのランダムグッズ交換をサポートするWebアプリです。

## 構成
- フロントエンド: HTML / CSS / JavaScript（GitHub Pages）
- API: Cloudflare Workers
- DB: Cloudflare D1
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

## Cloudflare の初期設定

### 1. D1 データベースを作成
Cloudflare ダッシュボードの Workers & Pages → D1 SQL Database から `event-kyu-jou` を作成し、Database ID を控えます。

### 2. D1 スキーマを適用
Cloudflare の D1 Console で `worker/schema.sql` の内容を実行します。

### 3. Worker をデプロイ
リポジトリを clone し、Cloudflare にログインしたうえで:

```bash
cd worker
npx wrangler login
npx wrangler secret put JWT_SECRET
# 32文字以上のランダムな秘密値を入力
# wrangler.toml の database_id を作成した D1 の ID に置換
npx wrangler deploy
```

デプロイ後に表示される Worker URL を控えます。

### 4. フロントエンドの API URL を設定
ルートの `app.js` 冒頭にある `API_BASE` を、デプロイされた Worker URL に変更して commit/push します。

```js
const API_BASE = "https://実際のWorker名.アカウント名.workers.dev";
```

### 5. GitHub Pages を有効化
GitHub リポジトリの Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/(root)` を選択します。
公開URL: https://tsuritetsu-eng.github.io/event-kyu-jou-web/

## セキュリティ・運用メモ
- D1 に保存するパスワードは平文ではなく PBKDF2 のハッシュです。
- JWT_SECRET は Worker Secret として設定し、GitHub に絶対にコミットしないでください。
- CORS の ALLOWED_ORIGIN は実際の GitHub Pages のオリジンだけを許可してください。
- メールアドレスはログイン用で、公開画面には表示しません。
- 現在の初期版はメールアドレス確認・パスワード再設定・問い合わせ用DM・画像ファイルアップロード・高度な不正利用対策を未実装です。一般公開前に、レート制限・メール確認・問い合わせ機能などを追加してください。
- 交換は人目のある会場内で行い、住所・電話番号・学校名などの個人情報を投稿しないでください。

## ローカル確認
静的ファイルは任意のローカルHTTPサーバーで表示できます。APIを使うには Worker と D1 の設定が必要です。
