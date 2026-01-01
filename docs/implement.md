# おみくじ画像解析アプリ - 実装Todoリスト

## 概要
このドキュメントは、requirements.mdとdesign_rule.mdに基づいた実装タスクのチェックリストです。
Phase 1（MVP）を中心に、段階的に機能を実装していきます。

**前提条件**:
- OpenAI APIキーは準備済み
- データベースは使用しない（ローカルストレージのみ）
- デザインはdesign_rule.md参照（正月の縁起良いモダンデザイン）

---

## Phase 1: MVP（最小実行可能製品）

### 1. プロジェクトセットアップ

#### 1.1 開発環境の準備
- [ ] Node.js（v18以上）のインストール確認
- [ ] npm/yarn/pnpmのインストール確認
- [ ] Gitリポジトリの初期化
- [ ] .gitignoreファイルの作成
- [ ] エディタ/IDE（VSCode等）の設定

#### 1.2 技術スタック（確定）
- [x] **フロントエンド**: Next.js 14 (App Router) + TypeScript
- [x] **スタイリング**: Tailwind CSS（カスタムデザイン設定）
- [x] **API**: Next.js API Routes
- [x] **ストレージ**: ブラウザローカルストレージのみ
- [x] **デザイン**: design_rule.md参照

#### 1.3 プロジェクト初期化
- [ ] Next.jsプロジェクトの作成 (`npx create-next-app@latest`)
  - TypeScript有効化
  - ESLint有効化
  - Tailwind CSS有効化
  - App Router使用
- [ ] プロジェクト構成の整理
  ```
  /omikuzi
    /src
      /app          # Next.js App Router
      /components   # Reactコンポーネント
      /lib          # ユーティリティ関数
      /types        # TypeScript型定義
      /hooks        # カスタムフック
    /public         # 静的ファイル
    /tests          # テストファイル
  ```

#### 1.4 環境変数設定
- [ ] `.env.local`ファイルの作成
- [ ] `.env.example`ファイルの作成（テンプレート）
- [ ] OpenAI APIキーの設定（準備済みのキーを使用）
  ```
  OPENAI_API_KEY=sk-...（準備済み）
  NEXT_PUBLIC_APP_URL=http://localhost:3000
  ```
- [ ] APIキーの動作確認

#### 1.5 依存パッケージのインストール
- [ ] 基本パッケージ
  - `openai` - OpenAI API クライアント
  - `zod` - バリデーション
  - `react-dropzone` - ファイルアップロード
- [ ] UI関連
  - `lucide-react` - アイコンライブラリ
  - `clsx` / `tailwind-merge` - クラス名管理
  - `framer-motion` - アニメーション（オプション）
- [ ] フォント
  - Google Fonts: `Noto Sans JP`, `Zen Maru Gothic`
- [ ] 開発ツール
  - `@types/node`
  - `prettier` - コードフォーマッター
  - `eslint-config-prettier`

インストールコマンド:
```bash
npm install openai zod react-dropzone lucide-react clsx tailwind-merge
npm install -D @types/node prettier eslint-config-prettier
```

---

### 2. OpenAI API連携の基礎実装

#### 2.1 OpenAI APIクライアントのセットアップ
- [ ] `/src/lib/openai.ts` の作成
- [ ] OpenAIクライアントの初期化
  ```typescript
  import OpenAI from 'openai';

  export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  ```
- [ ] APIキーのバリデーション

#### 2.2 画像解析関数の実装
- [ ] `/src/lib/omikuji-analyzer.ts` の作成
- [ ] 画像をBase64エンコードする関数
- [ ] おみくじ画像を解析する関数
  ```typescript
  export async function analyzeOmikujiImage(imageBase64: string): Promise<OmikujiData>
  ```
- [ ] レスポンスの型定義（`/src/types/omikuji.ts`）
  ```typescript
  export interface OmikujiData {
    type: string;           // 大吉、中吉など
    items: OmikujiItem[];   // 運勢項目
    poem?: string;          // 和歌
    message?: string;       // 教訓
  }

  export interface OmikujiItem {
    category: string;       // 願望、健康、恋愛など
    content: string;        // 内容
  }
  ```

#### 2.3 行動指針生成関数の実装
- [ ] `/src/lib/advice-generator.ts` の作成
- [ ] おみくじデータから行動指針を生成する関数
  ```typescript
  export async function generateAdvice(omikujiData: OmikujiData): Promise<Advice>
  ```
- [ ] 行動指針の型定義
  ```typescript
  export interface Advice {
    career: string[];        // 仕事・キャリア
    relationships: string[]; // 恋愛・人間関係
    health: string[];        // 健康・ライフスタイル
    learning: string[];      // 学び・自己成長
    finance: string[];       // 金運・財務管理
  }
  ```

#### 2.4 プロンプトの最適化
- [ ] 画像解析用プロンプトの作成と調整
- [ ] 行動指針生成用プロンプトの作成と調整
- [ ] JSON形式での出力を保証する仕組み
- [ ] エラーハンドリングの実装

---

### 3. バックエンドAPI実装

#### 3.1 画像アップロードAPIの作成
- [ ] `/src/app/api/upload/route.ts` の作成
- [ ] POSTメソッドの実装
- [ ] ファイルバリデーション
  - ファイル形式チェック（JPG, PNG, HEIC, WebP）
  - ファイルサイズチェック（10MB以下）
  - MIMEタイプの検証
- [ ] エラーレスポンスの実装

#### 3.2 画像解析APIの作成
- [ ] `/src/app/api/analyze/route.ts` の作成
- [ ] POSTメソッドの実装
- [ ] リクエストボディのバリデーション（Zod使用）
- [ ] OpenAI API呼び出し
- [ ] レスポンスの整形
- [ ] エラーハンドリング
  - APIキー未設定エラー
  - OpenAI APIエラー
  - タイムアウトエラー
  - レート制限エラー

#### 3.3 行動指針生成APIの作成
- [ ] `/src/app/api/generate-advice/route.ts` の作成
- [ ] POSTメソッドの実装
- [ ] おみくじデータを受け取り、行動指針を生成
- [ ] レスポンスの整形
- [ ] エラーハンドリング

#### 3.4 統合APIエンドポイント（オプション）
- [ ] `/src/app/api/omikuji/route.ts` の作成
- [ ] 画像アップロード → 解析 → 行動指針生成を一括処理
- [ ] ストリーミングレスポンスの検討（長時間処理対応）

---

### 4. フロントエンド - コンポーネント実装

#### 4.1 型定義の整備
- [ ] `/src/types/omikuji.ts` - おみくじ関連の型
- [ ] `/src/types/api.ts` - APIレスポンスの型
- [ ] `/src/types/ui.ts` - UIステートの型

#### 4.2 共通コンポーネント
- [ ] `/src/components/ui/Button.tsx` - ボタンコンポーネント
- [ ] `/src/components/ui/Card.tsx` - カードコンポーネント
- [ ] `/src/components/ui/Loading.tsx` - ローディングスピナー
- [ ] `/src/components/ui/ErrorMessage.tsx` - エラー表示
- [ ] `/src/components/ui/Badge.tsx` - バッジ（おみくじ種類表示用）

#### 4.3 画像アップロードコンポーネント
- [ ] `/src/components/ImageUploader.tsx` の作成
- [ ] ドラッグ&ドロップエリアの実装
  - react-dropzoneの統合
  - ドラッグオーバー時の視覚的フィードバック
- [ ] ファイル選択ボタン
- [ ] カメラ撮影対応（モバイル）
  - `accept="image/*"` と `capture="environment"` 属性
- [ ] プレビュー機能
  - 選択した画像のサムネイル表示
  - 画像削除ボタン
- [ ] バリデーションメッセージ表示
  - ファイル形式エラー
  - ファイルサイズエラー

#### 4.4 解析中コンポーネント
- [ ] `/src/components/AnalyzingState.tsx` の作成
- [ ] プログレスバーまたはスピナー
- [ ] 進捗状況メッセージ
  - 「画像を解析しています...」
  - 「行動指針を生成しています...」
- [ ] アニメーション効果（和風モチーフ）

#### 4.5 結果表示コンポーネント
- [ ] `/src/components/OmikujiResult.tsx` の作成
- [ ] 画像サムネイル表示
- [ ] おみくじ種類の表示
  - 大きく目立つデザイン
  - カラーコーディング
- [ ] 原文テキスト表示
  - アコーディオンまたは折りたたみ式
- [ ] 行動指針カード
  - `/src/components/AdviceCard.tsx` の作成
  - カテゴリーごとのカード表示
  - アイコン付き
  - リスト形式で表示

#### 4.6 アクションボタン群
- [ ] 新しいおみくじを解析するボタン
- [ ] 保存ボタン（Phase 2で機能実装）
- [ ] 共有ボタン（Phase 2で機能実装）
- [ ] 印刷ボタン（Phase 2で機能実装）

---

### 5. フロントエンド - ページ実装

#### 5.1 トップページ
- [ ] `/src/app/page.tsx` の実装
- [ ] ヘッダーセクション
  - アプリタイトル
  - キャッチコピー
  - 和風デザイン要素
- [ ] 説明セクション
  - アプリの使い方（3ステップ）
  - 例: 「1. おみくじを撮影」「2. AIが解析」「3. 行動指針を確認」
- [ ] ImageUploaderコンポーネントの配置
- [ ] フッター
  - 免責事項へのリンク
  - プライバシーポリシーへのリンク

#### 5.2 解析結果ページ（またはセクション）
- [ ] ステート管理
  - アップロードした画像
  - 解析中フラグ
  - おみくじデータ
  - 行動指針データ
  - エラー状態
- [ ] 条件分岐レンダリング
  - 初期状態: アップロードエリア表示
  - 解析中: AnalyzingState表示
  - 成功: OmikujiResult表示
  - エラー: エラーメッセージ表示

#### 5.3 免責事項ページ（オプション）
- [ ] `/src/app/disclaimer/page.tsx` の作成
- [ ] 免責事項テキストの記載
- [ ] シンプルなレイアウト

---

### 6. スタイリング・デザイン（design_rule.md準拠）

#### 6.1 デザインシステムの構築
- [ ] Tailwind設定のカスタマイズ（`tailwind.config.ts`）
  - design_rule.mdのカラーパレットを適用
    ```typescript
    colors: {
      primary: {
        red: '#D32F2F',           // 紅色
        'red-light': '#EF5350',
        'red-dark': '#B71C1C',
        white: '#FFFFFF',
        cream: '#FFF9F0',
        pearl: '#F5F5F5',
      },
      secondary: {
        gold: '#FFD700',          // 金色
        'gold-light': '#FFE55C',
        'gold-dark': '#DAA520',
        green: '#2E7D32',         // 松緑
        'green-light': '#66BB6A',
        plum: '#E91E63',          // 梅紅
      },
      omikuji: {
        daikichi: '#FFD700',      // 大吉 - ゴールド
        chukichi: '#FF9800',      // 中吉 - オレンジゴールド
        kokichi: '#FFC107',       // 小吉 - アンバー
        kichi: '#8BC34A',         // 吉 - ライトグリーン
        suekichi: '#9E9E9E',      // 末吉 - グレー
        kyo: '#757575',           // 凶 - ダークグレー
      },
    }
    ```
  - フォント設定: Noto Sans JP, Zen Maru Gothic
  - シャドウ設定: gold, red シャドウ追加
  - ボーダー半径、スペーシングなど

#### 6.2 レスポンシブデザイン
- [ ] モバイルファースト設計
- [ ] タブレット（768px〜）のスタイリング
- [ ] デスクトップ（1024px〜）のスタイリング
- [ ] 大画面（1280px〜）のスタイリング
- [ ] ブレークポイントごとのテスト

#### 6.3 正月・和風デザイン要素
- [ ] 背景グラデーション実装（初日の出、紅白）
- [ ] 和柄パターンの追加（麻の葉、青海波）- 低透明度で
- [ ] 正月モチーフアイコンの配置（門松、梅の花、鳥居）
- [ ] アニメーション効果
  - フェードイン
  - スケールイン
  - 金箔の輝きエフェクト
  - 大吉時の紙吹雪エフェクト

#### 6.4 グローバルスタイル
- [ ] `/src/app/globals.css` の設定
- [ ] Google Fontsの読み込み（layout.tsxで）
- [ ] CSS変数の定義（design_rule.md参照）

---

### 7. カスタムフックの実装

#### 7.1 画像アップロードフック
- [ ] `/src/hooks/useImageUpload.ts` の作成
- [ ] ファイル選択処理
- [ ] プレビュー生成
- [ ] バリデーション

#### 7.2 おみくじ解析フック
- [ ] `/src/hooks/useOmikujiAnalysis.ts` の作成
- [ ] API呼び出しロジック
- [ ] ローディング状態管理
- [ ] エラーハンドリング
- [ ] リトライロジック（オプション）

#### 7.3 ローカルストレージフック（Phase 2用準備）
- [ ] `/src/hooks/useLocalStorage.ts` の作成
- [ ] データの保存・取得・削除

---

### 8. エラーハンドリング・バリデーション

#### 8.1 フロントエンドバリデーション
- [ ] ファイル形式チェック
- [ ] ファイルサイズチェック
- [ ] ユーザーフレンドリーなエラーメッセージ

#### 8.2 バックエンドバリデーション
- [ ] Zodスキーマの定義
  ```typescript
  const UploadSchema = z.object({
    image: z.string(),
    fileType: z.enum(['image/jpeg', 'image/png', 'image/webp', 'image/heic']),
  });
  ```
- [ ] リクエストのバリデーション
- [ ] エラーレスポンスの統一

#### 8.3 OpenAI APIエラー対応
- [ ] レート制限エラーのハンドリング
- [ ] タイムアウトエラーのハンドリング
- [ ] APIキーエラーのハンドリング
- [ ] レスポンス形式エラーのハンドリング
- [ ] ユーザーへの適切なメッセージ表示

---

### 9. テスト

#### 9.1 単体テスト（Jest + React Testing Library）
- [ ] テスト環境のセットアップ
- [ ] コンポーネントテスト
  - ImageUploader
  - OmikujiResult
  - AdviceCard
- [ ] ユーティリティ関数テスト
  - バリデーション関数
  - データ変換関数

#### 9.2 APIテスト
- [ ] APIエンドポイントのテスト
- [ ] モックを使ったOpenAI APIのテスト

#### 9.3 E2Eテスト（Playwright/Cypress）（オプション）
- [ ] E2Eテスト環境のセットアップ
- [ ] 基本フローのテスト
  - 画像アップロード → 解析 → 結果表示

#### 9.4 手動テスト
- [ ] 各ブラウザでの動作確認（Chrome, Firefox, Safari）
- [ ] モバイルデバイスでの動作確認
- [ ] 実際のおみくじ画像でのテスト
  - 大吉、中吉、凶など複数パターン
  - 異なる神社のおみくじ
  - 画質の異なる画像

---

### 10. パフォーマンス最適化

#### 10.1 画像最適化
- [ ] Next.js Imageコンポーネントの使用
- [ ] 画像の圧縮処理（クライアント側）
- [ ] 適切な画像フォーマット変換

#### 10.2 コード最適化
- [ ] 動的インポートの活用
- [ ] コンポーネントの遅延読み込み
- [ ] バンドルサイズの確認・削減

#### 10.3 APIレスポンス最適化
- [ ] レスポンスタイムの計測
- [ ] タイムアウト設定の調整
- [ ] キャッシュ戦略の検討

---

### 11. セキュリティ対策

#### 11.1 環境変数の保護
- [ ] `.env.local`が`.gitignore`に含まれているか確認
- [ ] APIキーがクライアント側に露出していないか確認

#### 11.2 入力検証
- [ ] XSS対策（Reactのデフォルト保護を確認）
- [ ] ファイルアップロードの安全性確認
- [ ] CSRFトークン（必要に応じて）

#### 11.3 HTTPS設定
- [ ] デプロイ時のHTTPS設定確認（Vercelは自動）

---

### 12. ドキュメント整備

#### 12.1 開発ドキュメント
- [ ] README.mdの作成
  - プロジェクト概要
  - セットアップ手順
  - 開発方法
  - 環境変数の説明
  - デプロイ手順
- [ ] CONTRIBUTING.mdの作成（オープンソース化する場合）
- [ ] コード内のコメント整備

#### 12.2 ユーザー向けドキュメント
- [ ] 使い方ガイド（アプリ内）
- [ ] FAQページ（オプション）

---

### 13. デプロイ準備

#### 13.1 Vercelへのデプロイ（推奨）
- [ ] Vercelアカウントの作成
- [ ] GitHubリポジトリとの連携
- [ ] 環境変数の設定（OPENAI_API_KEY）
- [ ] ビルド設定の確認
- [ ] デプロイ

#### 13.2 動作確認
- [ ] 本番環境での動作テスト
- [ ] パフォーマンステスト
- [ ] エラー監視の設定（Vercel Analytics等）

#### 13.3 ドメイン設定（オプション）
- [ ] カスタムドメインの取得
- [ ] DNS設定
- [ ] SSL証明書の設定

---

## Phase 2: 機能拡張

### 14. 保存・履歴機能（ローカルストレージのみ）

#### 14.1 ローカルストレージ実装
- [ ] `/src/lib/storage.ts` の作成
- [ ] おみくじデータの保存機能
  ```typescript
  interface SavedOmikuji {
    id: string;
    timestamp: number;
    imageDataUrl: string;     // Base64画像
    omikujiData: OmikujiData;
    advice: Advice;
  }
  ```
- [ ] 履歴一覧の取得（日付降順）
- [ ] 個別データの取得
- [ ] データの削除機能
- [ ] 全データ削除機能
- [ ] ストレージ容量管理
  - 最大保存件数制限（例: 50件）
  - 古いデータの自動削除
  - 容量チェック機能

#### 14.2 履歴表示UI
- [ ] `/src/app/history/page.tsx` の作成
- [ ] 履歴一覧コンポーネント
  - `/src/components/HistoryList.tsx`
  - カード形式で表示
  - おみくじ種類、日付、サムネイル
- [ ] 履歴詳細表示
  - 過去の結果を再表示
  - OmikujiResultコンポーネントを再利用
- [ ] 削除ボタン（個別・一括）
- [ ] 空状態の表示（履歴がない場合）

#### 14.3 データ永続化の注意点
- [ ] ブラウザキャッシュクリア時の警告表示
- [ ] データエクスポート機能（JSON形式）（オプション）
- [ ] データインポート機能（オプション）

---

### 15. 共有機能

#### 15.1 SNS共有ボタン
- [ ] Twitter/X共有
  - Web Share APIの利用
  - または専用URLスキーム
- [ ] LINE共有
- [ ] Facebook共有
- [ ] リンクコピー機能
  - クリップボードAPI

#### 15.2 共有用画像生成
- [ ] Canvas APIまたはライブラリ（html2canvas等）の利用
- [ ] 結果を画像化
- [ ] ダウンロード機能

#### 15.3 OGP設定
- [ ] メタタグの設定
- [ ] OG画像の動的生成（Next.js OG Image）

---

### 16. 印刷・PDF機能

#### 16.1 印刷スタイル
- [ ] 印刷用CSSの作成（`@media print`）
- [ ] レイアウトの最適化

#### 16.2 PDF出力
- [ ] ライブラリの選定（jsPDF, React-PDF等）
- [ ] PDF生成機能の実装
- [ ] ダウンロードボタン

---

### 17. UI/UX改善

#### 17.1 アニメーション強化
- [ ] ページ遷移アニメーション
- [ ] スクロールアニメーション（Framer Motion等）
- [ ] マイクロインタラクション

#### 17.2 アクセシビリティ対応
- [ ] キーボードナビゲーション
- [ ] ARIAラベルの追加
- [ ] カラーコントラストの確認
- [ ] スクリーンリーダー対応

#### 17.3 多言語対応準備（将来的）
- [ ] i18nライブラリの導入（next-i18next等）
- [ ] 翻訳ファイルの準備

---

### 18. フィードバック機能

#### 18.1 評価ボタン
- [ ] Good/Badボタンの実装
- [ ] または5段階評価

#### 18.2 フィードバック送信
- [ ] APIエンドポイントの作成
- [ ] データベースまたはログへの保存
- [ ] Googleフォーム連携（シンプルな方法）

---

## Phase 3: 最適化・公開準備

### 19. パフォーマンスチューニング

#### 19.1 パフォーマンス計測
- [ ] Lighthouse監査
- [ ] Core Web Vitalsの確認
- [ ] バンドルサイズ分析

#### 19.2 最適化実施
- [ ] 画像の最適化
- [ ] コード分割
- [ ] サーバーサイドキャッシュ
- [ ] CDN活用

---

### 20. 監視・分析

#### 20.1 エラー監視
- [ ] Sentry等のエラートラッキング導入
- [ ] エラーログの確認体制

#### 20.2 アクセス解析
- [ ] Google Analytics導入
- [ ] Vercel Analytics活用
- [ ] ユーザー行動分析

---

### 21. 最終チェック

#### 21.1 機能チェック
- [ ] 全機能の動作確認
- [ ] クロスブラウザテスト
- [ ] モバイル対応確認

#### 21.2 コンプライアンス
- [ ] プライバシーポリシーの最終確認
- [ ] 利用規約の最終確認
- [ ] 免責事項の表示確認
- [ ] Cookie同意バナー（必要に応じて）

#### 21.3 リリース準備
- [ ] リリースノートの作成
- [ ] ユーザーガイドの最終確認
- [ ] ソーシャルメディアでの告知準備

---

## 優先順位付け

### 🔴 必須（MVP）
- プロジェクトセットアップ（Next.js + TypeScript + Tailwind）
- OpenAI API連携（準備済みキーを使用）
- design_rule.mdに基づくデザイン実装
- 画像アップロード機能
- 画像解析・行動指針生成
- 結果表示UI（正月デザイン）
- 基本的なエラーハンドリング

### 🟡 重要（Phase 2）
- 保存・履歴機能（ローカルストレージのみ）
- 共有機能
- アニメーション強化（金箔、紙吹雪）
- レスポンシブデザイン完成
- テストの充実

### 🟢 推奨（Phase 3）
- 印刷・PDF機能
- アクセシビリティ対応
- パフォーマンス最適化
- データエクスポート/インポート
- 監視・分析ツール

---

## 開発Tips

### 効率的な開発のために
1. **小さく始める**: MVPの機能だけに集中
2. **イテレーション**: 動くものを作ってから改善
3. **デザイン重視**: design_rule.mdを参照しながら実装
4. **テスト駆動**: 早めにテストを書く習慣
5. **ドキュメント**: 実装しながらドキュメント更新

### よくある課題と対策
- **OpenAI APIのコスト**: APIキーは準備済み。開発中はモックデータも活用
- **レスポンス遅延**: ローディング状態を丁寧に実装（金箔の輝きアニメーション等）
- **画像認識精度**: 複数枚アップロード対応、エラーメッセージで再試行を促す
- **ローカルストレージの制限**: 容量管理機能を実装、必要に応じてエクスポート機能

### デザイン実装時の注意点
- design_rule.mdのカラーパレット、フォント、スペーシングを厳守
- 正月・縁起良いテーマを意識
- アニメーションは控えめに（過度な演出を避ける）
- レスポンシブデザインを常に意識

---

## 進捗管理

### マイルストーン
- [ ] **M1**: プロジェクトセットアップ完了（Day 1-2）
- [ ] **M2**: OpenAI API連携完了（Day 3-5）
- [ ] **M3**: フロントエンド基本実装完了（Day 6-10）
- [ ] **M4**: MVP動作確認（Day 11-12）
- [ ] **M5**: Phase 2機能実装（Day 13-20）
- [ ] **M6**: 公開準備完了（Day 21-25）

### 定期レビュー
- 週次で進捗確認
- 問題が発生したら早めに方針修正
- ユーザーフィードバックを積極的に取り入れる

---

**最終更新**: 2026年1月1日
**ステータス**: Phase 1 準備中
