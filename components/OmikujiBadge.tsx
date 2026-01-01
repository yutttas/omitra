import { OmikujiType } from '@/types/omikuji';
import { cn } from '@/lib/utils';

interface OmikujiBadgeProps {
  type: OmikujiType;
  className?: string;
}

const colorMap: Record<OmikujiType, string> = {
  daikichi: 'bg-omikuji-daikichi text-neutral-900 shadow-gold',
  chukichi: 'bg-omikuji-chukichi text-white',
  kokichi: 'bg-omikuji-kokichi text-neutral-900',
  kichi: 'bg-omikuji-kichi text-white',
  suekichi: 'bg-omikuji-suekichi text-white',
  kyo: 'bg-omikuji-kyo text-white',
};

const labelMap: Record<OmikujiType, string> = {
  daikichi: '大吉',
  chukichi: '中吉',
  kokichi: '小吉',
  kichi: '吉',
  suekichi: '末吉',
  kyo: '凶',
};

export default function OmikujiBadge({ type, className }: OmikujiBadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-6 py-3 rounded-full',
        'text-2xl md:text-3xl font-bold text-center',
        'scale-in',
        colorMap[type],
        className
      )}
    >
      {labelMap[type]}
    </span>
  );
}
