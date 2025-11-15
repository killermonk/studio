'use client';

import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import type { Category, PantryItem } from '@/lib/types';
import { CategoryIcon } from './CategoryIcon';
import PantryItemComponent from './PantryItem';

interface PantryCategoryProps {
  category: Category;
  items: PantryItem[];
  onUpdateItem: (updatedItem: PantryItem, category: Category) => void;
  onDeleteItem: (itemId: string, category: Category) => void;
}

export default function PantryCategory({ category, items, onUpdateItem, onDeleteItem }: PantryCategoryProps) {
  return (
    <AccordionItem value={category}>
      <AccordionTrigger className="hover:no-underline hover:bg-accent/50 px-4 rounded-md transition-colors">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-4">
            <CategoryIcon category={category} className="h-6 w-6 text-primary" />
            <span className="text-lg font-medium">{category}</span>
          </div>
          <Badge variant="secondary" className="font-semibold text-base">{items.length}</Badge>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-2 pt-2 pb-1">
          {items.map((item) => (
            <PantryItemComponent
              key={item.id}
              item={item}
              category={category}
              onUpdateItem={onUpdateItem}
              onDeleteItem={onDeleteItem}
            />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
