'use server';
/**
 * @fileOverview Identifies items in a pantry photo using AI.
 *
 * - analyzePantryPhoto - A function that analyzes a pantry photo and identifies the items.
 * - AnalyzePantryPhotoInput - The input type for the analyzePantryPhoto function.
 * - AnalyzePantryPhotoOutput - The return type for the analyzePantryPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePantryPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the pantry, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzePantryPhotoInput = z.infer<typeof AnalyzePantryPhotoInputSchema>;

const AnalyzePantryPhotoOutputSchema = z.object({
  items: z.array(z.string()).describe('A list of items identified in the pantry photo.'),
});
export type AnalyzePantryPhotoOutput = z.infer<typeof AnalyzePantryPhotoOutputSchema>;

export async function analyzePantryPhoto(input: AnalyzePantryPhotoInput): Promise<AnalyzePantryPhotoOutput> {
  return analyzePantryPhotoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePantryPhotoPrompt',
  input: {schema: AnalyzePantryPhotoInputSchema},
  output: {schema: AnalyzePantryPhotoOutputSchema},
  prompt: `You are an AI assistant that identifies items in a pantry photo.  The output should be a JSON array of strings, where each string is the name of an item that you identify in the photo.  Be as specific as possible.

Analyze the following pantry photo to identify the items:

{{media url=photoDataUri}}`,
});

const analyzePantryPhotoFlow = ai.defineFlow(
  {
    name: 'analyzePantryPhotoFlow',
    inputSchema: AnalyzePantryPhotoInputSchema,
    outputSchema: AnalyzePantryPhotoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
