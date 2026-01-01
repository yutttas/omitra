'use client';

import { useState } from 'react';
import ImageUploader from '@/components/ImageUploader';
import LoadingState from '@/components/LoadingState';
import OmikujiResult from '@/components/OmikujiResult';
import { OmikujiData, Advice } from '@/types/omikuji';

type AppState = 'idle' | 'loading' | 'success' | 'error';

export default function Home() {
  const [state, setState] = useState<AppState>('idle');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [omikujiData, setOmikujiData] = useState<OmikujiData | null>(null);
  const [advice, setAdvice] = useState<Advice | null>(null);
  const [error, setError] = useState<string>('');

  const handleImageSelect = async (imageBase64: string) => {
    setState('loading');
    setImageUrl(imageBase64);
    setError('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageBase64 }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'エラーが発生しました');
      }

      setOmikujiData(data.data.omikujiData);
      setAdvice(data.data.advice);
      setState('success');
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : '予期しないエラーが発生しました'
      );
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setImageUrl('');
    setOmikujiData(null);
    setAdvice(null);
    setError('');
  };

  return (
    <main className="min-h-screen py-8 md:py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* ヘッダー */}
        <header className="text-center mb-12 fade-in">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-red mb-4">
            🎍 おみくじトランスレーター 🎍
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-2">
            おみくじを2026年の行動指針に翻訳
          </p>
          <p className="text-sm text-gray-600">
            AIがおみくじを解析し、具体的なアドバイスに変換します
          </p>
          <p className="text-xs text-green-600 mt-2">
            ✨ Powered by Google Gemini - HEIC形式対応 ✨
          </p>
        </header>

        {/* メインコンテンツ */}
        <div className="max-w-4xl mx-auto">
          {state === 'idle' && (
            <div className="fade-in">
              <ImageUploader onImageSelect={handleImageSelect} />

              {/* 使い方 */}
              <div className="mt-12 bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-display font-bold text-primary-red mb-4 text-center">
                  使い方
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2">
                      1
                    </div>
                    <p className="font-semibold mb-1">おみくじを撮影</p>
                    <p className="text-sm text-gray-600">
                      神社やお寺で引いたおみくじの写真を撮ります
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2">
                      2
                    </div>
                    <p className="font-semibold mb-1">画像をアップロード</p>
                    <p className="text-sm text-gray-600">
                      上のエリアに画像をドロップまたは選択
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2">
                      3
                    </div>
                    <p className="font-semibold mb-1">行動指針を確認</p>
                    <p className="text-sm text-gray-600">
                      AIが2026年の具体的な行動指針を生成
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {state === 'loading' && <LoadingState />}

          {state === 'success' && omikujiData && advice && (
            <OmikujiResult
              imageUrl={imageUrl}
              omikujiData={omikujiData}
              advice={advice}
              onReset={handleReset}
            />
          )}

          {state === 'error' && (
            <div className="max-w-2xl mx-auto fade-in">
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-8 text-center">
                <p className="text-xl font-semibold text-red-700 mb-2">
                  エラーが発生しました
                </p>
                <p className="text-red-600 mb-6">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-primary-red text-white rounded-lg font-semibold hover:bg-primary-red-dark transition-colors"
                >
                  もう一度試す
                </button>
              </div>
            </div>
          )}
        </div>

        {/* フッター */}
        <footer className="mt-16 text-center text-sm text-gray-600">
          <p className="mb-2">
            ⚠️
            このアプリはAIによる解釈です。実際のおみくじの意味を保証するものではありません。
          </p>
          <p>行動指針はあくまで参考情報としてご活用ください。</p>
        </footer>
      </div>
    </main>
  );
}
