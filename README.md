# おみくじトランスレーター

おみくじの画像をアップロードすると、AIが内容を解析し、2026年の具体的な行動指針に翻訳するWebアプリケーションです。

## 特徴

- 🎍 **正月の縁起良いデザイン**: 紅白・金色を基調としたモダンなデザイン
- 🤖 **AI画像解析**: Google Geminiでおみくじを自動解析
- 📊 **具体的な行動指針**: 5つのカテゴリーで実行可能なアドバイスを生成
- 📱 **HEIC形式対応**: iPhone写真をそのままアップロード可能
- 💨 **高速**: Gemini 2.0 Flash による高速処理

## 技術スタック

- **フロントエンド**: Next.js 15 (App Router) + TypeScript
- **スタイリング**: Tailwind CSS（カスタムデザイン設定）
- **AI**: Google Gemini API (Gemini 2.0 Flash)
- **ホスティング**: Vercel

## セットアップ

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd omikuzi
```

### 2. 依存パッケージのインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.local` ファイルにGemini APIキーを設定してください：

```bash
# .env.local
GEMINI_API_KEY=your-api-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**重要**: Gemini APIキーは[Google AI Studio](https://aistudio.google.com/apikey)で取得してください（無料枠あり）。

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 使い方

1. **おみくじを撮影**: 神社やお寺で引いたおみくじの写真を撮ります
2. **画像をアップロード**: ドラッグ&ドロップまたはクリックして画像を選択
3. **行動指針を確認**: AIが2026年の具体的な行動指針を生成します

## プロジェクト構成

```
omikuzi/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── analyze/       # おみくじ解析API
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # トップページ
│   └── globals.css        # グローバルスタイル
├── components/            # Reactコンポーネント
│   ├── ui/               # UIコンポーネント
│   ├── ImageUploader.tsx # 画像アップローダー
│   ├── OmikujiResult.tsx # 結果表示
│   └── ...
├── lib/                   # ユーティリティ関数
│   ├── openai.ts         # OpenAI クライアント
│   ├── omikuji-analyzer.ts # おみくじ解析
│   └── advice-generator.ts # 行動指針生成
├── types/                 # TypeScript型定義
│   └── omikuji.ts
├── docs/                  # ドキュメント
│   ├── requirements.md    # 要件定義
│   ├── design_rule.md     # デザインルール
│   └── implement.md       # 実装手順
└── public/               # 静的ファイル
```

## デザインガイドライン

詳細は `docs/design_rule.md` を参照してください。

- **テーマ**: 「新春モダン - 縁起と革新の調和」
- **カラー**: 紅白・金色を基調
- **フォント**: Noto Sans JP, Zen Maru Gothic

## デプロイ

### Vercelへのデプロイ

1. [Vercel](https://vercel.com/)にサインアップ
2. GitHubリポジトリを連携
3. 環境変数 `OPENAI_API_KEY` を設定
4. デプロイ

## 開発

### ビルド

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## ライセンス

MIT

## 注意事項

- このアプリはAIによる解釈です。実際のおみくじの意味を保証するものではありません
- 行動指針はあくまで参考情報としてご活用ください
- 重要な決断は自己判断で行ってください
