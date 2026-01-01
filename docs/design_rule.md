# おみくじ画像解析アプリ - デザインルール

## デザインコンセプト

### テーマ
**「新春モダン - 縁起と革新の調和」**

正月の縁起の良さと、現代的で親しみやすいデザインを融合。
伝統的な和の要素を取り入れつつ、モダンでクリーンなUIを実現します。

### デザイン方針
- **縁起が良い**: 新年の幸運を感じさせる明るく前向きなデザイン
- **モダン**: シンプルで洗練された現代的なレイアウト
- **親しみやすい**: 誰でも使いやすい、温かみのあるインターフェース
- **和モダン**: 日本の伝統美と現代デザインの融合

---

## 1. カラーパレット

### 1.1 基本カラー

#### プライマリカラー（紅白 - 縁起の象徴）
```css
/* 紅（べに）- メインアクション */
--primary-red: #D32F2F;          /* 濃い紅色 */
--primary-red-light: #EF5350;    /* 明るい紅色 */
--primary-red-dark: #B71C1C;     /* 暗い紅色 */

/* 白金（はっきん）- 背景・清潔感 */
--primary-white: #FFFFFF;        /* 純白 */
--primary-cream: #FFF9F0;        /* クリーム白（暖かみ） */
--primary-pearl: #F5F5F5;        /* パール白（背景用） */
```

#### セカンダリカラー（金・松竹梅）
```css
/* 金（きん）- 豪華さ・幸運 */
--secondary-gold: #FFD700;       /* ゴールド */
--secondary-gold-light: #FFE55C; /* 淡いゴールド */
--secondary-gold-dark: #DAA520;  /* ダークゴールド */

/* 松緑（まつみどり）- 長寿・繁栄 */
--secondary-green: #2E7D32;      /* 深緑 */
--secondary-green-light: #66BB6A;/* 若緑 */

/* 梅紅（うめべに）- 生命力 */
--secondary-plum: #E91E63;       /* 梅色 */
```

#### アクセントカラー（おみくじの種類別）
```css
/* おみくじタイプ別カラー */
--omikuji-daikichi: #FFD700;     /* 大吉 - ゴールド */
--omikuji-chukichi: #FF9800;     /* 中吉 - オレンジゴールド */
--omikuji-kokichi: #FFC107;      /* 小吉 - アンバー */
--omikuji-kichi: #8BC34A;        /* 吉 - ライトグリーン */
--omikuji-suekichi: #9E9E9E;     /* 末吉 - グレー */
--omikuji-kyo: #757575;          /* 凶 - ダークグレー */
```

#### ニュートラルカラー
```css
/* テキスト・境界線 */
--neutral-900: #212121;          /* 主要テキスト */
--neutral-700: #616161;          /* 副次テキスト */
--neutral-500: #9E9E9E;          /* プレースホルダー */
--neutral-300: #E0E0E0;          /* 境界線 */
--neutral-100: #F5F5F5;          /* 背景 */
--neutral-50: #FAFAFA;           /* 薄い背景 */
```

#### システムカラー
```css
/* 状態表示 */
--success: #4CAF50;              /* 成功 - 緑 */
--warning: #FF9800;              /* 警告 - オレンジ */
--error: #F44336;                /* エラー - 赤 */
--info: #2196F3;                 /* 情報 - 青 */
```

### 1.2 グラデーション

#### 背景グラデーション
```css
/* 初日の出グラデーション */
--gradient-sunrise: linear-gradient(
  135deg,
  #FFE5B4 0%,
  #FFD1A4 50%,
  #FFC1A4 100%
);

/* 紅白グラデーション */
--gradient-kohaku: linear-gradient(
  90deg,
  #D32F2F 0%,
  #FFFFFF 100%
);

/* 金箔グラデーション */
--gradient-gold: linear-gradient(
  135deg,
  #FFD700 0%,
  #FFED4E 50%,
  #FFD700 100%
);
```

---

## 2. タイポグラフィ

### 2.1 フォントファミリー

#### 日本語フォント
```css
font-family:
  "Noto Sans JP",           /* モダンで読みやすい */
  "Hiragino Sans",          /* macOS標準 */
  "Hiragino Kaku Gothic ProN",
  "Yu Gothic",              /* Windows標準 */
  "Meiryo",
  sans-serif;
```

#### 装飾フォント（見出し用）
```css
font-family:
  "Zen Maru Gothic",        /* 丸ゴシック - 親しみやすい */
  "Rounded Mplus 1c",       /* 丸みのある優しいフォント */
  "Noto Sans JP",
  sans-serif;
```

#### 英数字フォント
```css
font-family:
  "Inter",                  /* モダンな欧文フォント */
  "SF Pro Display",
  system-ui,
  sans-serif;
```

### 2.2 フォントサイズスケール

```css
/* モバイル優先 */
--text-xs: 0.75rem;     /* 12px - キャプション */
--text-sm: 0.875rem;    /* 14px - 小さいテキスト */
--text-base: 1rem;      /* 16px - 本文 */
--text-lg: 1.125rem;    /* 18px - 大きい本文 */
--text-xl: 1.25rem;     /* 20px - 小見出し */
--text-2xl: 1.5rem;     /* 24px - 中見出し */
--text-3xl: 1.875rem;   /* 30px - 大見出し */
--text-4xl: 2.25rem;    /* 36px - 特大見出し */
--text-5xl: 3rem;       /* 48px - ヒーロー */

/* デスクトップ */
@media (min-width: 768px) {
  --text-3xl: 2.25rem;  /* 36px */
  --text-4xl: 3rem;     /* 48px */
  --text-5xl: 4rem;     /* 64px */
}
```

### 2.3 フォントウェイト

```css
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

### 2.4 行間

```css
--leading-tight: 1.25;   /* タイトル用 */
--leading-normal: 1.5;   /* 本文 */
--leading-relaxed: 1.75; /* ゆったり */
--leading-loose: 2;      /* 超ゆったり */
```

---

## 3. スペーシング

### 3.1 スペーシングスケール

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
```

### 3.2 レイアウトマージン

```css
/* コンテナ */
--container-padding-mobile: var(--space-4);    /* 16px */
--container-padding-tablet: var(--space-6);    /* 24px */
--container-padding-desktop: var(--space-8);   /* 32px */

/* セクション間 */
--section-gap-mobile: var(--space-12);         /* 48px */
--section-gap-desktop: var(--space-20);        /* 80px */
```

---

## 4. ボーダー・角丸

### 4.1 ボーダー半径

```css
--radius-sm: 0.25rem;   /* 4px - 小さいボタン */
--radius-md: 0.5rem;    /* 8px - 標準 */
--radius-lg: 0.75rem;   /* 12px - カード */
--radius-xl: 1rem;      /* 16px - 大きいカード */
--radius-2xl: 1.5rem;   /* 24px - 特別な要素 */
--radius-full: 9999px;  /* 完全な円形 */
```

### 4.2 ボーダー幅

```css
--border-thin: 1px;
--border-medium: 2px;
--border-thick: 4px;
```

### 4.3 ボーダースタイル

```css
/* 標準ボーダー */
border: var(--border-thin) solid var(--neutral-300);

/* 強調ボーダー */
border: var(--border-medium) solid var(--primary-red);

/* 金縁（特別な要素） */
border: var(--border-medium) solid var(--secondary-gold);
```

---

## 5. シャドウ（影）

### 5.1 ボックスシャドウ

```css
/* 浮き上がり効果 */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
             0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
             0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
             0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* 金箔の輝き */
--shadow-gold: 0 4px 12px rgba(255, 215, 0, 0.3),
               0 2px 6px rgba(255, 215, 0, 0.2);

/* 紅の輝き */
--shadow-red: 0 4px 12px rgba(211, 47, 47, 0.2),
              0 2px 6px rgba(211, 47, 47, 0.1);
```

---

## 6. コンポーネントスタイル

### 6.1 ボタン

#### プライマリボタン（紅）
```css
.button-primary {
  background: var(--primary-red);
  color: white;
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
  font-weight: var(--font-semibold);
  box-shadow: var(--shadow-md);
  transition: all 0.2s ease;
}

.button-primary:hover {
  background: var(--primary-red-dark);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

#### セカンダリボタン（金縁）
```css
.button-secondary {
  background: white;
  color: var(--primary-red);
  border: var(--border-medium) solid var(--secondary-gold);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
  font-weight: var(--font-semibold);
  transition: all 0.2s ease;
}

.button-secondary:hover {
  background: var(--primary-cream);
  border-color: var(--secondary-gold-dark);
}
```

### 6.2 カード

#### 基本カード
```css
.card {
  background: white;
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: var(--shadow-xl);
  transform: translateY(-4px);
}
```

#### おみくじ結果カード（大吉例）
```css
.card-daikichi {
  background: linear-gradient(
    135deg,
    #FFFBEA 0%,
    #FFF9E6 100%
  );
  border: var(--border-thick) solid var(--omikuji-daikichi);
  border-radius: var(--radius-2xl);
  padding: var(--space-8);
  box-shadow: var(--shadow-gold);
  position: relative;
  overflow: hidden;
}

/* 金箔エフェクト */
.card-daikichi::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle,
    rgba(255, 215, 0, 0.1) 0%,
    transparent 70%
  );
  animation: shimmer 3s infinite;
}
```

### 6.3 バッジ（おみくじ種類表示）

```css
.badge {
  display: inline-block;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  text-align: center;
}

.badge-daikichi {
  background: var(--omikuji-daikichi);
  color: var(--neutral-900);
  box-shadow: var(--shadow-gold);
}

.badge-kichi {
  background: var(--omikuji-kichi);
  color: white;
}

.badge-kyo {
  background: var(--omikuji-kyo);
  color: white;
}
```

### 6.4 入力フィールド

```css
.input {
  background: white;
  border: var(--border-medium) solid var(--neutral-300);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-base);
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--primary-red);
  box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.1);
}
```

### 6.5 ドロップゾーン（画像アップロード）

```css
.dropzone {
  background: var(--primary-cream);
  border: 3px dashed var(--secondary-gold);
  border-radius: var(--radius-2xl);
  padding: var(--space-12);
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.dropzone:hover {
  background: white;
  border-color: var(--secondary-gold-dark);
  border-style: solid;
  box-shadow: var(--shadow-lg);
}

.dropzone.active {
  background: var(--gradient-gold);
  border-color: var(--secondary-gold);
  border-style: solid;
  box-shadow: var(--shadow-gold);
}
```

---

## 7. アイコン・イラスト

### 7.1 アイコンライブラリ
- **Lucide React** - シンプルでモダンなアイコン
- カスタムSVGで和風アイコン作成

### 7.2 推奨アイコン・モチーフ

#### 正月モチーフ
- 🎍 門松 - トップページ装飾
- 🎋 竹 - 背景パターン
- 🌸 梅の花 - アクセント
- ⛩️ 鳥居 - ヘッダー装飾
- 🎴 絵馬 - 結果カード装飾
- 🔔 鈴 - 通知アイコン
- 🌅 初日の出 - 背景グラデーション
- 🎊 紙吹雪 - アニメーション効果

#### カテゴリーアイコン
```
仕事・キャリア: 💼 Briefcase
恋愛・人間関係: ❤️ Heart
健康・ライフスタイル: ⚡ Zap
学び・自己成長: 📚 Book
金運・財務管理: 💰 DollarSign
```

### 7.3 イラストスタイル
- **フラットデザイン**: シンプルで親しみやすい
- **和風モダン**: 伝統的な柄をモダンにアレンジ
- **ソフトカラー**: 優しい色合い

---

## 8. レイアウト

### 8.1 コンテナ幅

```css
--container-sm: 640px;   /* モバイル */
--container-md: 768px;   /* タブレット */
--container-lg: 1024px;  /* デスクトップ */
--container-xl: 1280px;  /* 大画面 */
```

### 8.2 グリッドシステム

```css
.grid {
  display: grid;
  gap: var(--space-6);
}

/* 2カラム（タブレット以上） */
@media (min-width: 768px) {
  .grid-2 {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 3カラム（デスクトップ） */
@media (min-width: 1024px) {
  .grid-3 {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 8.3 ページレイアウト構成

```
┌─────────────────────────────────┐
│         Header                   │ 固定ヘッダー
├─────────────────────────────────┤
│                                  │
│         Hero Section             │ メインビジュアル
│      （画像アップロード）         │
│                                  │
├─────────────────────────────────┤
│                                  │
│      使い方セクション            │ 3ステップ
│                                  │
├─────────────────────────────────┤
│                                  │
│      結果表示セクション          │ 動的コンテンツ
│                                  │
├─────────────────────────────────┤
│         Footer                   │ リンク・免責
└─────────────────────────────────┘
```

---

## 9. アニメーション

### 9.1 トランジション基本設定

```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
--transition-slower: 500ms ease;
```

### 9.2 推奨アニメーション

#### フェードイン
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn var(--transition-slow) ease;
}
```

#### 金箔の輝き
```css
@keyframes shimmer {
  0%, 100% {
    opacity: 0.5;
    transform: rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: rotate(180deg);
  }
}
```

#### 紙吹雪（祝福エフェクト）
```css
@keyframes confetti {
  0% {
    transform: translateY(-100%) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}
```

#### スケールイン（カード表示時）
```css
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.scale-in {
  animation: scaleIn var(--transition-slow) ease;
}
```

### 9.3 ホバーエフェクト

```css
/* ボタンホバー */
.button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* カードホバー */
.card:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: var(--shadow-xl);
}
```

---

## 10. 背景パターン

### 10.1 和柄パターン

#### 麻の葉模様（背景用）
```css
.pattern-asanoha {
  background-image: url("data:image/svg+xml,...");
  background-size: 50px 50px;
  opacity: 0.05;
}
```

#### 青海波（セクション区切り）
```css
.pattern-seigaiha {
  background-image: url("data:image/svg+xml,...");
  background-size: 100px 50px;
  opacity: 0.1;
}
```

### 10.2 グラデーション背景

```css
/* ページ背景 */
.bg-page {
  background: linear-gradient(
    180deg,
    var(--primary-cream) 0%,
    var(--primary-white) 50%,
    var(--primary-pearl) 100%
  );
}

/* ヘッダー背景 */
.bg-header {
  background: linear-gradient(
    90deg,
    var(--primary-red) 0%,
    var(--primary-red-light) 100%
  );
}
```

---

## 11. レスポンシブデザイン

### 11.1 ブレークポイント

```css
/* モバイルファースト */
/* デフォルト: 0px〜 */

/* タブレット */
@media (min-width: 768px) {
  /* スタイル */
}

/* デスクトップ */
@media (min-width: 1024px) {
  /* スタイル */
}

/* 大画面 */
@media (min-width: 1280px) {
  /* スタイル */
}
```

### 11.2 フォントサイズの調整

```css
/* モバイル */
h1 { font-size: var(--text-3xl); }
h2 { font-size: var(--text-2xl); }
h3 { font-size: var(--text-xl); }

/* デスクトップ */
@media (min-width: 1024px) {
  h1 { font-size: var(--text-5xl); }
  h2 { font-size: var(--text-4xl); }
  h3 { font-size: var(--text-2xl); }
}
```

---

## 12. アクセシビリティ

### 12.1 カラーコントラスト
- WCAG 2.1 AA準拠を目指す
- テキストと背景のコントラスト比: 最低 4.5:1
- 大きいテキスト: 最低 3:1

### 12.2 フォーカス状態

```css
*:focus-visible {
  outline: 3px solid var(--primary-red);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
```

### 12.3 キーボードナビゲーション
- すべてのインタラクティブ要素にフォーカス可能
- Tab順序を論理的に
- Enterキー・Spaceキーでアクション実行

---

## 13. 特別な演出

### 13.1 大吉表示時の演出

```css
/* 紙吹雪エフェクト */
.confetti-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}

.confetti {
  position: absolute;
  width: 10px;
  height: 10px;
  background: var(--secondary-gold);
  animation: confetti 3s linear forwards;
}
```

### 13.2 ローディングアニメーション

```css
/* 鳥居のローディングアニメーション */
.loading-torii {
  width: 60px;
  height: 60px;
  border: 4px solid var(--primary-red);
  border-top-color: var(--secondary-gold);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

---

## 14. Tailwind CSS設定例

```javascript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          red: '#D32F2F',
          'red-light': '#EF5350',
          'red-dark': '#B71C1C',
          white: '#FFFFFF',
          cream: '#FFF9F0',
          pearl: '#F5F5F5',
        },
        secondary: {
          gold: '#FFD700',
          'gold-light': '#FFE55C',
          'gold-dark': '#DAA520',
          green: '#2E7D32',
          'green-light': '#66BB6A',
          plum: '#E91E63',
        },
        omikuji: {
          daikichi: '#FFD700',
          chukichi: '#FF9800',
          kokichi: '#FFC107',
          kichi: '#8BC34A',
          suekichi: '#9E9E9E',
          kyo: '#757575',
        },
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'Hiragino Sans', 'sans-serif'],
        display: ['Zen Maru Gothic', 'Rounded Mplus 1c', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 4px 12px rgba(255, 215, 0, 0.3), 0 2px 6px rgba(255, 215, 0, 0.2)',
        red: '0 4px 12px rgba(211, 47, 47, 0.2), 0 2px 6px rgba(211, 47, 47, 0.1)',
      },
    },
  },
};
```

---

## 15. コンポーネント実装例

### 15.1 おみくじ種類バッジ

```tsx
// components/OmikujiBadge.tsx
interface OmikujiBadgeProps {
  type: 'daikichi' | 'chukichi' | 'kokichi' | 'kichi' | 'suekichi' | 'kyo';
}

const colorMap = {
  daikichi: 'bg-omikuji-daikichi text-neutral-900 shadow-gold',
  chukichi: 'bg-omikuji-chukichi text-white',
  kokichi: 'bg-omikuji-kokichi text-neutral-900',
  kichi: 'bg-omikuji-kichi text-white',
  suekichi: 'bg-omikuji-suekichi text-white',
  kyo: 'bg-omikuji-kyo text-white',
};

const labelMap = {
  daikichi: '大吉',
  chukichi: '中吉',
  kokichi: '小吉',
  kichi: '吉',
  suekichi: '末吉',
  kyo: '凶',
};

export function OmikujiBadge({ type }: OmikujiBadgeProps) {
  return (
    <span className={`
      inline-block px-4 py-2 rounded-full
      text-sm font-bold text-center
      ${colorMap[type]}
      animate-scale-in
    `}>
      {labelMap[type]}
    </span>
  );
}
```

### 15.2 行動指針カード

```tsx
// components/AdviceCard.tsx
interface AdviceCardProps {
  category: string;
  icon: React.ReactNode;
  items: string[];
}

export function AdviceCard({ category, icon, items }: AdviceCardProps) {
  return (
    <div className="
      bg-white rounded-xl p-6
      shadow-md hover:shadow-xl
      transition-all duration-300
      hover:-translate-y-1
      border-2 border-secondary-gold/20
    ">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-primary-red text-2xl">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-neutral-900">
          {category}
        </h3>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="
            flex items-start gap-2
            text-neutral-700
          ">
            <span className="text-secondary-gold mt-1">✦</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## 16. デザイン実装チェックリスト

### 基本設定
- [ ] Google Fontsから「Noto Sans JP」と「Zen Maru Gothic」を読み込み
- [ ] Tailwind CSS設定にカスタムカラーを追加
- [ ] CSS変数を定義

### カラー
- [ ] 紅白をベースにしたカラーパレット適用
- [ ] おみくじ種類別カラーの実装
- [ ] グラデーション背景の実装

### コンポーネント
- [ ] ボタンスタイルの統一
- [ ] カードデザインの実装
- [ ] バッジコンポーネントの作成
- [ ] ドロップゾーンデザインの実装

### アニメーション
- [ ] フェードインアニメーション
- [ ] ホバーエフェクト
- [ ] ローディングアニメーション
- [ ] 大吉表示時の紙吹雪エフェクト（オプション）

### レスポンシブ
- [ ] モバイルレイアウト
- [ ] タブレットレイアウト
- [ ] デスクトップレイアウト
- [ ] タッチデバイス対応

### アクセシビリティ
- [ ] カラーコントラストチェック
- [ ] フォーカス状態の実装
- [ ] キーボードナビゲーション対応

---

## 17. デザイン参考リソース

### フォント
- [Google Fonts - Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP)
- [Google Fonts - Zen Maru Gothic](https://fonts.google.com/specimen/Zen+Maru+Gothic)

### アイコン
- [Lucide Icons](https://lucide.dev/)

### カラーツール
- [Coolors](https://coolors.co/) - カラーパレット生成
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - コントラストチェック

### 和柄パターン
- SVGで自作または無料素材サイトを活用
- 透明度を下げて背景に使用

---

**最終更新**: 2026年1月1日
**バージョン**: 1.0
**ステータス**: 確定版
