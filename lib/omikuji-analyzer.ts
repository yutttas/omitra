import { model } from './gemini';
import { OmikujiData } from '@/types/omikuji';

const ANALYSIS_PROMPT = `あなたは日本のおみくじ解析の専門家です。この画像に写っているおみくじを正確に読み取り、JSON形式で抽出してください。

【重要な注意事項】
1. おみくじの種類（type）の判定は、画像に書かれている「文字通り」の表記を厳密に読み取ってください：
   - 「大吉」と書かれていたら → "daikichi"
   - 「中吉」と書かれていたら → "chukichi"
   - 「小吉」と書かれていたら → "kokichi"
   - 「吉」と書かれていたら → "kichi"
   - 「末吉」と書かれていたら → "suekichi"
   - 「凶」と書かれていたら → "kyo"

   ⚠️ 「末吉」を「吉」と間違えないでください。「末」という字があるかどうかを慎重に確認してください。

2. 各運勢項目（items）: categoryとcontentを持つオブジェクトの配列
   - よくあるカテゴリー: 願望、健康、恋愛、縁談、仕事、商売、学問、金運、旅行、出産、病気、待人など
   - 画像に書かれている項目を全て抽出してください
   - 各項目の内容を正確に読み取ってください

3. 和歌（poem）: 和歌や詩が書かれていれば抽出してください

4. 教訓・メッセージ（message）: おみくじの一般的な教訓やメッセージがあれば抽出してください

【出力形式】
以下のJSON形式のみで回答してください。他の説明や前置きは一切不要です：

{
  "type": "daikichi",
  "items": [
    {"category": "願望", "content": "思う通りになる"},
    {"category": "健康", "content": "良好"}
  ],
  "poem": "和歌があればここに記載",
  "message": "一般的なメッセージがあればここに記載"
}

それでは、画像を正確に読み取ってJSON形式で回答してください：`;

export async function analyzeOmikujiImage(
  imageBase64: string
): Promise<OmikujiData> {
  try {
    console.log('🖼️  画像データの先頭:', imageBase64.substring(0, 100));
    console.log('📏 画像データのサイズ:', imageBase64.length);

    // Base64データから形式とデータ部分を分離
    const matches = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      throw new Error('Invalid base64 data format');
    }

    const mimeType = matches[1];
    const base64Data = matches[2];

    console.log('📝 MIME Type:', mimeType);

    // Gemini APIに送信
    const result = await model.generateContent([
      ANALYSIS_PROMPT,
      {
        inlineData: {
          mimeType: mimeType,
          data: base64Data,
        },
      },
    ]);

    const response = await result.response;
    const content = response.text();

    console.log('✅ Gemini API response received');

    if (!content) {
      throw new Error('No response from Gemini API');
    }

    // JSONを抽出（コードブロックで囲まれている場合に対応）
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('Response content:', content);
      throw new Error('Failed to extract JSON from response');
    }

    const data: OmikujiData = JSON.parse(jsonMatch[0]);
    return data;
  } catch (error) {
    console.error('❌ Error analyzing omikuji image:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
      console.error('Stack trace:', error.stack);
      throw new Error(`おみくじの解析に失敗しました: ${error.message}`);
    }
    throw new Error('おみくじの解析に失敗しました（詳細不明）');
  }
}
