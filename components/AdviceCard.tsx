import { Briefcase, Heart, Zap, BookOpen, DollarSign } from 'lucide-react';
import Card from './ui/Card';

interface AdviceCardProps {
  category: string;
  items: string[];
  icon: 'career' | 'relationships' | 'health' | 'learning' | 'finance';
}

const iconMap = {
  career: Briefcase,
  relationships: Heart,
  health: Zap,
  learning: BookOpen,
  finance: DollarSign,
};

const categoryLabelMap = {
  career: '仕事・キャリア',
  relationships: '恋愛・人間関係',
  health: '健康・ライフスタイル',
  learning: '学び・自己成長',
  finance: '金運・財務管理',
};

export default function AdviceCard({
  category,
  items,
  icon,
}: AdviceCardProps) {
  const Icon = iconMap[icon];
  const label = categoryLabelMap[icon];

  return (
    <Card className="border-2 border-secondary-gold/20">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-primary-red text-2xl">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-neutral-900 font-display">
          {label}
        </h3>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-neutral-700">
            <span className="text-secondary-gold mt-1 flex-shrink-0">✦</span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
