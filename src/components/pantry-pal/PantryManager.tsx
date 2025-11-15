'use client';

import { useState } from 'react';
import type { CategorizedItems, Category, PantryItem } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import type { CategorizePantryItemsOutput } from '@/ai/flows/categorize-pantry-items';
import PantryList from './PantryList';
import PantryActions from './PantryActions';
import { analyzePhotoAndCategorize } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';

export default function PantryManager() {
  const [pantry, setPantry] = useState<CategorizedItems>({});
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handlePhotoUpload = async (formData: FormData) => {
    setIsLoading(true);
    const result = await analyzePhotoAndCategorize(formData);

    if (result.success && result.data) {
      handleNewAiItems(result.data);
      const itemCount = Object.values(result.data.categorizedItems).flat().length;
      if (itemCount > 0) {
        toast({
          title: 'Pantry Updated!',
          description: `Successfully added ${itemCount} new items from your photo.`,
        });
      } else {
        toast({
          title: 'No new items found',
          description: "We couldn't identify any new items in your photo.",
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }

    setIsLoading(false);
  };

  const handleNewAiItems = (aiResult: CategorizePantryItemsOutput) => {
    setPantry((currentPantry) => {
      const newPantry = JSON.parse(JSON.stringify(currentPantry));

      for (const category in aiResult.categorizedItems) {
        if (!CATEGORIES.includes(category as Category)) continue;

        const catKey = category as Category;
        if (!newPantry[catKey]) {
          newPantry[catKey] = [];
        }

        const existingNames = new Set(newPantry[catKey].map((item: PantryItem) => item.name.toLowerCase()));

        for (const itemName of aiResult.categorizedItems[category]) {
          if (!existingNames.has(itemName.toLowerCase())) {
            newPantry[catKey].push({
              id: crypto.randomUUID(),
              name: itemName,
              quantity: 1,
            });
            existingNames.add(itemName.toLowerCase());
          }
        }
      }
      return newPantry;
    });
  };

  const handleAddItem = (newItem: Omit<PantryItem, 'id'>, category: Category) => {
    setPantry((currentPantry) => {
      const newPantry = { ...currentPantry };
      const categoryItems = [...(newPantry[category] || [])];
      
      const exists = categoryItems.some(item => item.name.toLowerCase() === newItem.name.toLowerCase());
      
      if(exists) {
        toast({
          variant: 'destructive',
          title: 'Item already exists',
          description: `"${newItem.name}" is already in your ${category}.`,
        });
        return currentPantry;
      }
      
      categoryItems.push({ ...newItem, id: crypto.randomUUID() });
      newPantry[category] = categoryItems;

      toast({
        title: 'Item Added',
        description: `Added "${newItem.name}" to your pantry.`,
      });

      return newPantry;
    });
  };
  
  const handleUpdateItem = (updatedItem: PantryItem, category: Category) => {
    setPantry((currentPantry) => {
      const newPantry = { ...currentPantry };
      const categoryItems = newPantry[category] || [];
      const itemIndex = categoryItems.findIndex((item) => item.id === updatedItem.id);

      if (itemIndex > -1) {
        categoryItems[itemIndex] = updatedItem;
        newPantry[category] = [...categoryItems];
      }
      return newPantry;
    });
  };

  const handleDeleteItem = (itemId: string, category: Category) => {
    setPantry((currentPantry) => {
      const newPantry = { ...currentPantry };
      const categoryItems = newPantry[category] || [];
      const updatedCategoryItems = categoryItems.filter((item) => item.id !== itemId);
      
      if (updatedCategoryItems.length > 0) {
        newPantry[category] = updatedCategoryItems;
      } else {
        delete newPantry[category];
      }

      return newPantry;
    });
  };

  return (
    <div className="space-y-8">
      <PantryActions onPhotoUpload={handlePhotoUpload} onAddItem={handleAddItem} isLoading={isLoading} />
      
      <Card className="shadow-md">
        <CardContent className="p-4 md:p-6">
          <PantryList 
            pantry={pantry} 
            isLoading={isLoading}
            onUpdateItem={handleUpdateItem} 
            onDeleteItem={handleDeleteItem} 
          />
        </CardContent>
      </Card>
    </div>
  );
}
