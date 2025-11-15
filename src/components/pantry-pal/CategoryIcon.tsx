import type { LucideProps } from 'lucide-react';
import { Wheat, Cylinder, Sparkles, Carrot, Package } from 'lucide-react';
import type { Category } from '@/lib/types';

const iconMap: Record<Category, React.ElementType<LucideProps>> = {
  Produce: Carrot,
  Grains: Wheat,
  'Canned Goods': Cylinder,
  Spices: Sparkles,
  Others: Package,
};

export const CategoryIcon = ({ category, ...props }: { category: Category } & LucideProps) => {
  const Icon = iconMap[category] || Package;
  return <Icon {...props} />;
};
