'use server';
/**
 * @fileOverview Categorizes pantry items into predefined categories using AI.
 *
 * - categorizePantryItems - A function that categorizes a list of pantry items.
 * - CategorizePantryItemsInput - The input type for the categorizePantryItems function.
 * - CategorizePantryItemsOutput - The return type for the categorizePantryItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizePantryItemsInputSchema = z.object({
  items: z.array(z.string()).describe('A list of pantry items to categorize.'),
});
export type CategorizePantryItemsInput = z.infer<
  typeof CategorizePantryItemsInputSchema
>;

const CategorizePantryItemsOutputSchema = z.object({
  categorizedItems: z.record(z.string(), z.array(z.string())).describe(
    'A record of pantry items categorized by category name. The keys represent the category name and the values are the list of items under that category.'
  ),
});
export type CategorizePantryItemsOutput = z.infer<
  typeof CategorizePantryItemsOutputSchema
>;

export async function categorizePantryItems(
  input: CategorizePantryItemsInput
): Promise<CategorizePantryItemsOutput> {
  return categorizePantryItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizePantryItemsPrompt',
  input: {schema: CategorizePantryItemsInputSchema},
  output: {schema: CategorizePantryItemsOutputSchema},
  prompt: `You are a helpful assistant that categorizes pantry items into the following categories: Grains, Canned Goods, Spices, Produce, Others.

Given the following list of items, categorize each item into one of the predefined categories. Respond with a JSON object where the keys are the categories and the values are the lists of items under each category.

Items: {{{items}}}
`,
});

const categorizePantryItemsFlow = ai.defineFlow(
  {
    name: 'categorizePantryItemsFlow',
    inputSchema: CategorizePantryItemsInputSchema,
    outputSchema: CategorizePantryItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
