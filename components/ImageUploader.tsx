'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';
import { fileToBase64 } from '@/lib/utils';

interface ImageUploaderProps {
  onImageSelect: (imageBase64: string) => void;
}

export default function ImageUploader({ onImageSelect }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setError(null);

      if (acceptedFiles.length === 0) {
        setError('ファイルを選択してください');
        return;
      }

      const file = acceptedFiles[0];

      // ファイルサイズチェック (10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('ファイルサイズは10MB以下にしてください');
        return;
      }

      try {
        const base64 = await fileToBase64(file);
        setPreview(base64);
        onImageSelect(base64);
      } catch (err) {
        setError('画像の読み込みに失敗しました');
        console.error(err);
      }
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.heic', '.heif'],
    },
    maxFiles: 1,
  });

  const handleRemove = () => {
    setPreview(null);
    setError(null);
  };

  if (preview) {
    return (
      <div className="relative w-full max-w-md mx-auto">
        <div className="relative w-full aspect-[3/4]">
          <Image
            src={preview}
            alt="Uploaded omikuji"
            fill
            className="rounded-xl shadow-lg object-contain"
            unoptimized
          />
        </div>
        <button
          onClick={handleRemove}
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
          aria-label="Remove image"
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        {...getRootProps()}
        className={`
          bg-primary-cream border-3 border-dashed border-secondary-gold
          rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-300
          ${
            isDragActive
              ? 'bg-gradient-to-br from-secondary-gold-light to-secondary-gold border-solid shadow-gold'
              : 'hover:bg-white hover:border-secondary-gold-dark hover:border-solid hover:shadow-lg'
          }
        `}
      >
        <input {...getInputProps()} />
        <Upload className="w-16 h-16 mx-auto mb-4 text-secondary-gold" />
        <p className="text-lg font-medium text-gray-800 mb-2">
          {isDragActive
            ? 'ここにドロップしてください'
            : 'おみくじの画像をアップロード'}
        </p>
        <p className="text-sm text-gray-600 mb-4">
          ドラッグ&ドロップ または クリックして選択
        </p>
        <p className="text-xs text-gray-500">
          対応形式: JPG, PNG, GIF, WebP, HEIC（最大10MB）
        </p>
        <p className="text-xs text-green-600 mt-1">
          ✅ iPhone（HEIC形式）にも対応！
        </p>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
