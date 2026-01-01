import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { analyzeOmikujiImage } from '@/lib/omikuji-analyzer';
import { generateAdvice } from '@/lib/advice-generator';

// リクエストスキーマ
const AnalyzeRequestSchema = z.object({
  image: z.string().min(1, 'Image is required'),
});

export async function POST(request: NextRequest) {
  try {
    // Gemini APIキーのチェック
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          error: 'Gemini APIキーが設定されていません',
          details: '.env.local ファイルにGEMINI_API_KEYを設定してください',
        },
        { status: 500 }
      );
    }

    // リクエストボディの取得とバリデーション
    const body = await request.json();
    const { image } = AnalyzeRequestSchema.parse(body);

    // Base64形式のチェック
    if (!image.startsWith('data:image/')) {
      return NextResponse.json(
        { error: '画像形式が正しくありません' },
        { status: 400 }
      );
    }

    // Gemini APIは多様な画像形式をサポート（HEIC含む）
    // 基本的な形式チェックのみ実施
    if (!image.startsWith('data:image/')) {
      return NextResponse.json(
        { error: '画像形式が正しくありません' },
        { status: 400 }
      );
    }

    console.log('Analyzing omikuji image...');

    // 1. おみくじ画像を解析
    const omikujiData = await analyzeOmikujiImage(image);
    console.log('Omikuji data:', omikujiData);

    // 2. 行動指針を生成
    console.log('Generating advice...');
    const advice = await generateAdvice(omikujiData);
    console.log('Advice generated');

    // 3. 結果を返す
    return NextResponse.json({
      success: true,
      data: {
        omikujiData,
        advice,
      },
    });
  } catch (error) {
    console.error('❌ Error in analyze API:', error);

    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.errors);
      return NextResponse.json(
        { error: 'リクエストが正しくありません', details: error.errors },
        { status: 400 }
      );
    }

    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      return NextResponse.json(
        {
          error: error.message || 'エラーが発生しました',
          details: error.stack
        },
        { status: 500 }
      );
    }

    console.error('Unknown error type:', typeof error, error);
    return NextResponse.json(
      { error: '予期しないエラーが発生しました' },
      { status: 500 }
    );
  }
}
