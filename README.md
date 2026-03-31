# HonoX Example

## 準備

> [!CAUTION]
> サプライチェーン攻撃のリスクを軽減するため、インストール前に最新バージョンの正当性を確認:
> [Node.js公式](https://nodejs.org/) / [Bun公式](https://bun.sh/)

> [!NOTE]
> 開発はBunで行うためNode.jsは必要ないが、Node.jsなしでは `wrangler deploy` などのコマンドが動かないのでインストールしている（たぶん内部でNode.jsに依存している）

### Windows

Node.jsのインストール:
```powershell
winget install OpenJS.NodeJS.LTS
```

Bunのインストール:
```powershell
irm bun.sh/install.ps1 | iex
```

### macOS

Node.jsのインストール:
```sh
brew install node@24
```

Bunのインストール:
```sh
brew install oven-sh/bun/bun
```

### Linux

Node.jsのインストール (Debian / Ubuntu):
```sh
sudo apt install -y nodejs npm
```

Bunのインストール:
```sh
curl -fsSL https://bun.sh/install | bash
```

## 開発

依存関係のインストール:
```sh
bun install
```

Playwrightのインストール:
```sh
bun playwright install
```

マイグレーション:
```sh
bun db:migrate:local
```

```sh
bun run dev
```

## ディレクトリ構造

```
honox-example/
├── .claude/
│   └── settings.json              # Claude Code権限設定
├── .github/
│   └── dependabot.yml             # 依存関係の自動更新設定
├── .vscode/
│   ├── extensions.json            # 推奨拡張機能
│   └── settings.json              # エディタ設定
├── app/
│   ├── api/                       # APIクライアント（Hono RPC）
│   ├── db/                        # DBスキーマ・マイグレーション
│   ├── islands/                   # インタラクティブコンポーネント（HonoX Islands）
│   ├── routes/                    # ページ・APIルート（HonoXファイルベースルーティング）
│   ├── utils/                     # ユーティリティ
│   ├── client.ts                  # クライアントエントリーポイント
│   ├── global.d.ts                # グローバル型定義
│   ├── index.ts                   # APIルート定義（Hono RPC用）
│   ├── server.ts                  # サーバーエントリーポイント
│   └── style.css                  # グローバルスタイル
├── scripts/
│   ├── check-bun-version.js       # Bunバージョン確認
│   └── check-node-version.js      # Node.jsバージョン確認
├── .dev.vars.example              # Cloudflare Workers環境変数のテンプレート
├── .env.example                   # 環境変数のテンプレート
├── .gitattributes                 # Git設定ファイル（ファイルの扱い方）
├── .gitignore                     # Git設定ファイル（無視するファイル）
├── biome.json                     # Biome設定（リンター・フォーマッター）
├── bun.lock                       # 依存関係のロックファイル
├── bunfig.toml                    # Bun設定
├── CLAUDE.md                      # Claude Code向けガイドライン
├── drizzle.config.ts              # Drizzle ORM設定
├── LICENSE                        # ライセンス
├── package.json                   # パッケージ管理
├── playwright.config.ts           # Playwright E2Eテスト設定
├── README.md                      # このファイル
├── tsconfig.json                  # TypeScript設定
├── vite.config.ts                 # Viteビルド設定
└── wrangler.jsonc                 # Cloudflare Workers設定
```

## 依存関係の管理

Bun自体のアップグレード:
```sh
bun upgrade
```

パッケージ追加:
```sh
bun add <package>
```

パッケージを `devDependencies` として追加:
```sh
bun add -d <package>
```

パッケージを最新バージョンに更新:
```sh
bun update --latest
```

## デプロイ

```sh
bunx wrangler login
```

```sh
bun run db:create:prod
```

```sh
bun run r2:create:prod
```

```sh
bun run db:migrate:prod
```

```sh
bun run build
```

```sh
bun run deploy
```

## リポジトリ作成

```sh
git init
```

```sh
git add -A
```

```sh
git commit -m "initial commit"
```

```sh
gh repo create <リポジトリ名> --private --source=. --push
```
