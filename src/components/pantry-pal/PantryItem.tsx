'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2, Edit, Check, X } from 'lucide-react';
import type { Category, PantryItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';

interface PantryItemProps {
  item: PantryItem;
  category: Category;
  onUpdateItem: (updatedItem: PantryItem, category: Category) => void;
  onDeleteItem: (itemId: string, category: Category) => void;
}

export default function PantryItemComponent({ item, category, onUpdateItem, onDeleteItem }: PantryItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(item.name);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const saveChanges = () => {
    if (name.trim() === '') {
      toast({ variant: 'destructive', title: 'Invalid Name', description: 'Item name cannot be empty.' });
      return;
    }
    if (name !== item.name) {
      onUpdateItem({ ...item, name }, category);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setName(item.name);
    setIsEditing(false);
  };

  const handleQuantityChange = (amount: number) => {
    const newQuantity = item.quantity + amount;
    if (newQuantity <= 0) {
      onDeleteItem(item.id, category);
      toast({ title: 'Item Removed', description: `"${item.name}" has been removed from your pantry.` });
    } else {
      onUpdateItem({ ...item, quantity: newQuantity }, category);
    }
  };
  
  if (isEditing) {
    return (
      <div className="flex items-center justify-between gap-2 p-2 mx-4 rounded-md bg-accent/80">
        <Input ref={inputRef} value={name} onChange={handleNameChange} onKeyDown={(e) => e.key === 'Enter' && saveChanges()} className="h-8"/>
        <div className="flex items-center">
          <Button size="icon" variant="ghost" onClick={saveChanges} className="h-8 w-8 text-green-600 hover:text-green-600"><Check /></Button>
          <Button size="icon" variant="ghost" onClick={cancelEdit} className="h-8 w-8 text-red-600 hover:text-red-600"><X /></Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between gap-2 p-2 mx-4 rounded-md transition-colors hover:bg-accent/50 group">
      <span className="font-medium">{item.name}</span>
      <div className="flex items-center gap-2">
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}><Minus /></Button>
        <span className="w-8 text-center font-bold text-lg text-primary">{item.quantity}</span>
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleQuantityChange(1)}><Plus /></Button>
        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setIsEditing(true)}><Edit /></Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive/80 hover:text-destructive"><Trash2 /></Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete "{item.name}" from your pantry. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDeleteItem(item.id, category)}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </div>
    </div>
  );
}
