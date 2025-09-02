'use server';

/**
 * @fileOverview This file contains the Genkit flow for suggesting app categories based on the app description.
 *
 * It exports:
 * - `suggestAppCategories`: An async function that takes an app description and returns suggested categories.
 * - `SuggestAppCategoriesInput`: The input type for the `suggestAppCategories` function.
 * - `SuggestAppCategoriesOutput`: The output type for the `suggestAppCategories` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAppCategoriesInputSchema = z.object({
  description: z
    .string()
    .describe('The description of the app for which to suggest categories.'),
});
export type SuggestAppCategoriesInput = z.infer<typeof SuggestAppCategoriesInputSchema>;

const SuggestAppCategoriesOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe('An array of suggested categories for the app.'),
});
export type SuggestAppCategoriesOutput = z.infer<typeof SuggestAppCategoriesOutputSchema>;

export async function suggestAppCategories(
  input: SuggestAppCategoriesInput
): Promise<SuggestAppCategoriesOutput> {
  return suggestAppCategoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAppCategoriesPrompt',
  input: {schema: SuggestAppCategoriesInputSchema},
  output: {schema: SuggestAppCategoriesOutputSchema},
  prompt: `Suggest relevant categories for the following app description. The categories should be suitable for an app store or app listing website.

Description: {{{description}}}

Categories:`,
});

const suggestAppCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestAppCategoriesFlow',
    inputSchema: SuggestAppCategoriesInputSchema,
    outputSchema: SuggestAppCategoriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
