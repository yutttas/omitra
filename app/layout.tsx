import type { Metadata } from 'next';
import { Noto_Sans_JP, Zen_Maru_Gothic } from 'next/font/google';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  weight: ['400', '500', '700'],
});

const zenMaruGothic = Zen_Maru_Gothic({
  subsets: ['latin'],
  variable: '--font-zen-maru-gothic',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'おみくじトランスレーター - 2026年の行動指針',
  description:
    'おみくじの画像をアップロードして、AIが2026年の具体的な行動指針に翻訳します。HEIC形式にも対応！',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSansJP.variable} ${zenMaruGothic.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
