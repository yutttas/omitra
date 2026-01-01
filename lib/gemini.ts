import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
  console.error('❌ GEMINI_API_KEY が設定されていません');
  console.error('📝 .env.local ファイルにAPIキーを設定してください');
  throw new Error(
    'GEMINI_API_KEY が設定されていません。.env.local ファイルを確認してください。'
  );
}

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Gemini 2.0 Flash モデルを使用（高速で画像対応、HEIC対応）
export const model = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash-exp',
  generationConfig: {
    temperature: 0.1, // 低温度で決定的な出力（高速化）
    maxOutputTokens: 1000, // 出力トークン数を制限（おみくじ解析には十分）
    candidateCount: 1, // 候補は1つのみ
  },
});
