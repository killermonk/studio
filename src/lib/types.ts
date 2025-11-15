export const CATEGORIES = ['Produce', 'Grains', 'Canned Goods', 'Spices', 'Others'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface PantryItem {
  id: string;
  name: string;
  quantity: number;
}

export type CategorizedItems = Partial<Record<Category, PantryItem[]>>;
