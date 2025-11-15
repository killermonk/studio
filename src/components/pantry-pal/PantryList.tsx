'use client';

import { Accordion } from '@/components/ui/accordion';
import type { CategorizedItems, Category, PantryItem } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import PantryCategory from './PantryCategory';
import { Skeleton } from '../ui/skeleton';
import { Inbox } from 'lucide-react';

interface PantryListProps {
  pantry: CategorizedItems;
  isLoading: boolean;
  onUpdateItem: (updatedItem: PantryItem, category: Category) => void;
  onDeleteItem: (itemId: string, category: Category) => void;
}

const EmptyPantry = () => (
  <div className="text-center py-16 px-4">
    <Inbox className="mx-auto h-16 w-16 text-muted-foreground" />
    <h3 className="mt-4 text-xl font-semibold">Your Pantry is Empty</h3>
    <p className="mt-2 text-muted-foreground">
      Use the buttons above to scan a photo or add items manually to get started.
    </p>
  </div>
);

const LoadingSkeleton = () => (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="space-y-2 rounded-lg border p-4">
        <Skeleton className="h-6 w-1/3" />
        <div className="pl-4 space-y-3 pt-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
        </div>
      </div>
    ))}
  </div>
);

export default function PantryList({ pantry, isLoading, onUpdateItem, onDeleteItem }: PantryListProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  const pantryCategories = CATEGORIES.filter(cat => pantry[cat] && pantry[cat]!.length > 0);
  
  if (pantryCategories.length === 0) {
    return <EmptyPantry />;
  }

  return (
    <Accordion type="multiple" defaultValue={pantryCategories} className="w-full">
      {pantryCategories.map((category) => (
        <PantryCategory
          key={category}
          category={category}
          items={pantry[category]!}
          onUpdateItem={onUpdateItem}
          onDeleteItem={onDeleteItem}
        />
      ))}
    </Accordion>
  );
}
