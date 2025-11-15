'use server';

import { analyzePantryPhoto } from '@/ai/flows/analyze-pantry-photo';
import {
  categorizePantryItems,
  type CategorizePantryItemsOutput,
} from '@/ai/flows/categorize-pantry-items';
import { z } from 'zod';

const fileToDataUri = async (file: File) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
};

export async function analyzePhotoAndCategorize(
  formData: FormData
): Promise<{ success: boolean; data?: CategorizePantryItemsOutput; error?: string }> {
  const file = formData.get('pantryImage') as File | null;

  if (!file) {
    return { success: false, error: 'No image file provided.' };
  }

  // Validate file type and size
  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  if(file.size > MAX_SIZE) {
    return { success: false, error: 'Image is too large. Max 5MB allowed.' };
  }
  if(!ALLOWED_TYPES.includes(file.type)) {
    return { success: false, error: 'Invalid file type. Only JPEG, PNG, and WebP are allowed.' };
  }


  try {
    const photoDataUri = await fileToDataUri(file);

    const analysisResult = await analyzePantryPhoto({ photoDataUri });
    if (!analysisResult.items || analysisResult.items.length === 0) {
      return { success: true, data: { categorizedItems: {} } };
    }

    const categorizationResult = await categorizePantryItems({ items: analysisResult.items });

    return { success: true, data: categorizationResult };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to analyze pantry photo. Please try again.' };
  }
}
