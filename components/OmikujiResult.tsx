import { OmikujiData, Advice } from '@/types/omikuji';
import OmikujiBadge from './OmikujiBadge';
import AdviceCard from './AdviceCard';
import Button from './ui/Button';
import { useState } from 'react';

interface OmikujiResultProps {
  imageUrl: string;
  omikujiData: OmikujiData;
  advice: Advice;
  onReset: () => void;
}

export default function OmikujiResult({
  imageUrl,
  omikujiData,
  advice,
  onReset,
}: OmikujiResultProps) {
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 fade-in">
      {/* 画像とおみくじタイプ */}
      <div className="text-center space-y-4">
        <img
          src={imageUrl}
          alt="おみくじ"
          className="max-w-sm mx-auto rounded-xl shadow-lg"
        />
        <div className="flex justify-center">
          <OmikujiBadge type={omikujiData.type} />
        </div>
      </div>

      {/* 原文（折りたたみ可能） */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className="w-full text-left font-semibold text-lg text-neutral-800 hover:text-primary-red transition-colors"
        >
          {showOriginal ? '▼' : '▶'} おみくじの原文
        </button>
        {showOriginal && (
          <div className="mt-4 space-y-3 text-neutral-700">
            {omikujiData.items.map((item, index) => (
              <div key={index} className="border-l-2 border-secondary-gold pl-4">
                <span className="font-semibold">{item.category}:</span>{' '}
                {item.content}
              </div>
            ))}
            {omikujiData.poem && (
              <div className="mt-4 p-4 bg-primary-cream rounded-lg">
                <p className="text-sm font-semibold mb-1">和歌:</p>
                <p className="italic">{omikujiData.poem}</p>
              </div>
            )}
            {omikujiData.message && (
              <div className="mt-4 p-4 bg-primary-cream rounded-lg">
                <p className="text-sm font-semibold mb-1">メッセージ:</p>
                <p>{omikujiData.message}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2026年の行動指針 */}
      <div>
        <h2 className="text-3xl font-display font-bold text-center text-primary-red mb-6">
          2026年の行動指針
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AdviceCard
            category="career"
            items={advice.career}
            icon="career"
          />
          <AdviceCard
            category="relationships"
            items={advice.relationships}
            icon="relationships"
          />
          <AdviceCard
            category="health"
            items={advice.health}
            icon="health"
          />
          <AdviceCard
            category="learning"
            items={advice.learning}
            icon="learning"
          />
          <AdviceCard
            category="finance"
            items={advice.finance}
            icon="finance"
          />
        </div>
      </div>

      {/* アクションボタン */}
      <div className="flex justify-center gap-4">
        <Button onClick={onReset} variant="primary" size="lg">
          新しいおみくじを解析
        </Button>
      </div>
    </div>
  );
}
