import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ファイルをBase64に変換（HEIC形式の場合はJPEGに変換）
export async function fileToBase64(file: File): Promise<string> {
  try {
    // HEICファイルを検出
    const isHEIC =
      file.type === 'image/heic' ||
      file.type === 'image/heif' ||
      file.name.toLowerCase().endsWith('.heic') ||
      file.name.toLowerCase().endsWith('.heif');

    let processedFile = file;

    // HEICの場合はJPEGに変換
    if (isHEIC) {
      console.log('🔄 HEIC形式を検出。JPEGに変換中...');
      const heic2any = (await import('heic2any')).default;

      const convertedBlob = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.9,
      });

      // Blobが配列で返ってくる場合があるため、最初の要素を使用
      const blob = Array.isArray(convertedBlob)
        ? convertedBlob[0]
        : convertedBlob;

      // BlobをFileに変換
      processedFile = new File([blob], file.name.replace(/\.heic$/i, '.jpg'), {
        type: 'image/jpeg',
      });
      console.log('✅ JPEG変換完了');
    }

    // Base64に変換
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(processedFile);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  } catch (error) {
    console.error('❌ ファイル変換エラー:', error);
    throw new Error('画像の変換に失敗しました');
  }
}
