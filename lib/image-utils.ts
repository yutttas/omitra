/**
 * Base64データから実際の画像形式を検出する
 */
export function detectActualImageFormat(base64Data: string): string {
  // Data URLからBase64部分を抽出
  const base64Content = base64Data.split(',')[1];
  if (!base64Content) {
    return 'unknown';
  }

  // Base64の最初の数バイトをデコードしてマジックナンバーを確認
  const binaryString = atob(base64Content.substring(0, 100));
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  // マジックナンバーで形式を判定
  // PNG: 89 50 4E 47
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return 'image/png';
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }

  // GIF: 47 49 46
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
    return 'image/gif';
  }

  // WebP: RIFF ... WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }

  // HEIC/HEIF: ftyp (4バイト目から)
  const ftypCheck = String.fromCharCode(...bytes.slice(4, 12));
  if (ftypCheck.includes('heic') || ftypCheck.includes('heif') || ftypCheck.includes('mif1')) {
    return 'image/heic';
  }

  return 'unknown';
}

/**
 * Base64データをJPEGに変換（ブラウザ側で実行）
 */
export async function convertToJpeg(base64Data: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      const jpegData = canvas.toDataURL('image/jpeg', 0.95);
      resolve(jpegData);
    };
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    img.src = base64Data;
  });
}
