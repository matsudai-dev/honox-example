## 概要

## コーディング規約

### 全般
- `any` と Non-Null Assertion `!` の使用禁止
- 配列の型定義には `[]` ではなく `Array<>` を使用
- オブジェクトの型定義には `interface` を使用
    - ユニオン型など `interface` では実現できないものは `type` を使用
- ファイル名とディレクトリ名は kebab-case
- コンポーネント名は PascalCase
- 変数名や関数名は camelCase
- インデントはタブスペースを使用
- 純粋関数を意識
- 宣言的プログラミングを意識
- 早期リターンを意識

### アクセシビリティ
- インタラクティブ要素には適切なラベルを付与
    - `aria-label` `for` など
- 装飾目的の要素には `aria-hidden="true"` を付与
- スクリーンリーダーにとって冗長な属性は削除
    - `role="switch"` + `type="checkbox"` での `aria-checked` など
- フォームが複数存在しうる場合は `aria-label` で区別

### APIエンドポイントの追加
- HonoXのファイルベースルーティングにより `app/routes/api/` に配置するだけでよい
    - それとは別で Hono RPC のために `app/index.ts` に追加すること

### 統合テスト
- `import app from "@/index";` で `app.request("/api/v1/...")` を使用
    - テスト用にサーバーを起動することなくレスポンスを受け取れる

### E2Eテスト
- テスト対象となりうる要素には必ず `data-testid` 属性を付与
    - E2Eテストコード内では `data-testid` を使って一意に特定
- `data-testid` は `STRIP_TEST_IDS=true vite build` で除去
    - `vite.config.ts` と `package.json` を参照

### 環境変数の編集
- `.dev.vars.example` を編集したあと私に `.dev.vars` の編集を依頼

### 技術スタック
- Cloudflare Workers + HonoX (Hono + Vite)
    - RESTful命名
    - スタイルは Tailwind CSS のみ使用
    - JSXは Hono JSX を使用
    - APIエンドポイントを `app/routes/api/` に追加したら `app/index.ts` にも追加
        - APIクライアントとして Hono RPC を使用するため
    - 外部に公開しないため、エラー時は `return c.body(null, 4xx/5xx)` で統一
- D1 + Drizzle ORM
    - ユーザーアカウントとRAW画像の情報やタグ付けなどを管理
- R2
    - RAWから抽出したサムネイルを保管
- AWS S3 Glacier Instant
    - RAWを保管

## Issue対応ワークフロー

1. 対象issueの内容を `gh issue view {n}` で確認
2. `git checkout -b issue/#{n}` でブランチを作成してチェックアウト
3. 作業後 `bun check` がパスすることを確認
4. コミットメッセージは `feat: {変更内容} #n` や `fix: {変更内容} #n` の形式
5. 以下のルールに従ってPRを作成:
    - issueが自動クローズするように `Closes #{n}` を書く
    - 変更内容の概要を書く
    - `gh pr create --title "[#{n}] {issueタイトル}" --body "..."`
