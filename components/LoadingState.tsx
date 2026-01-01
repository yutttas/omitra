export default function LoadingState() {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-6 fade-in">
      <div className="flex justify-center">
        <div className="w-16 h-16 border-4 border-primary-red border-t-secondary-gold rounded-full animate-spin" />
      </div>
      <div className="space-y-2">
        <p className="text-xl font-semibold text-primary-red">
          おみくじを解析しています...
        </p>
        <p className="text-sm text-gray-600">
          AIが画像を読み取り、2026年の行動指針を生成しています
        </p>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-secondary-gold rounded-full animate-pulse" />
            <p className="text-sm text-gray-700">
              おみくじの内容を読み取っています...
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-secondary-gold rounded-full animate-pulse animation-delay-200" />
            <p className="text-sm text-gray-700">
              行動指針を生成しています...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
