'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Camera, Plus, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CATEGORIES } from '@/lib/types';
import type { Category, PantryItem } from '@/lib/types';

const AddItemSchema = z.object({
  name: z.string().min(2, 'Item name must be at least 2 characters.'),
  quantity: z.coerce.number().int().min(1, 'Quantity must be at least 1.'),
  category: z.enum(CATEGORIES, { required_error: 'Please select a category.' }),
});

type AddItemFormValues = z.infer<typeof AddItemSchema>;

interface PantryActionsProps {
  onPhotoUpload: (formData: FormData) => void;
  onAddItem: (newItem: Omit<PantryItem, 'id'>, category: Category) => void;
  isLoading: boolean;
}

export default function PantryActions({ onPhotoUpload, onAddItem, isLoading }: PantryActionsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const form = useForm<AddItemFormValues>({
    resolver: zodResolver(AddItemSchema),
    defaultValues: {
      name: '',
      quantity: 1,
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const formData = new FormData();
      formData.append('pantryImage', event.target.files[0]);
      onPhotoUpload(formData);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleManualSubmit = (values: AddItemFormValues) => {
    onAddItem({ name: values.name, quantity: values.quantity }, values.category);
    form.reset();
    setIsDialogOpen(false);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Button size="lg" onClick={handleUploadClick} disabled={isLoading} className="w-full sm:w-auto">
        {isLoading ? (
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        ) : (
          <Camera className="mr-2 h-5 w-5" />
        )}
        Scan Pantry with AI
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button size="lg" variant="outline" className="w-full sm:w-auto">
            <Plus className="mr-2 h-5 w-5" />
            Add Item Manually
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add a new item to your pantry</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleManualSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., All-Purpose Flour" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Add Item
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
    </div>
  );
}
