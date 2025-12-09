'use server';

/**
 * @fileOverview This file defines a Genkit flow for visualizing store items based on their popularity.
 *
 * It takes an item name and purchase count as input, and outputs a data URI
 * representing an image of the item, modified to indicate popularity (e.g., larger size).
 *
 * @module src/ai/flows/popularity-based-item-visualization
 *
 * @function visualizeItemPopularity - The main function that visualizes an item's popularity.
 * @interface VisualizeItemPopularityInput - The input type for visualizeItemPopularity, including item name and purchase count.
 * @interface VisualizeItemPopularityOutput - The output type, containing the data URI of the visualized item.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisualizeItemPopularityInputSchema = z.object({
  itemName: z.string().describe('The name of the item to visualize.'),
  purchaseCount: z
    .number()
    .describe('The number of times the item has been purchased.'),
});
export type VisualizeItemPopularityInput = z.infer<
  typeof VisualizeItemPopularityInputSchema
>;

const VisualizeItemPopularityOutputSchema = z.object({
  visualizedItem: z
    .string()
    .describe(
      'A data URI representing an image of the item, modified to indicate popularity (e.g., larger size).  The data URI must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
});
export type VisualizeItemPopularityOutput = z.infer<
  typeof VisualizeItemPopularityOutputSchema
>;

export async function visualizeItemPopularity(
  input: VisualizeItemPopularityInput
): Promise<VisualizeItemPopularityOutput> {
  return visualizeItemPopularityFlow(input);
}

const visualizeItemPopularityPrompt = ai.definePrompt({
  name: 'visualizeItemPopularityPrompt',
  input: {schema: VisualizeItemPopularityInputSchema},
  output: {schema: VisualizeItemPopularityOutputSchema},
  prompt: `You are an AI tasked with visualizing the popularity of items in a classroom store.

  The more popular an item is (based on purchase count), the more prominent it should appear in the generated image.
  Consider increasing the size of the item, adding a glow effect, or using other visual cues to indicate popularity.

  Item Name: {{{itemName}}}
  Purchase Count: {{{purchaseCount}}}

  Generate a data URI representing an image of the item, modified to indicate popularity.
  Ensure that the data URI is a valid base64 encoded image with a correct MIME type.

  Output the visualized item as a data URI.`,
});

const visualizeItemPopularityFlow = ai.defineFlow(
  {
    name: 'visualizeItemPopularityFlow',
    inputSchema: VisualizeItemPopularityInputSchema,
    outputSchema: VisualizeItemPopularityOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate an image of ${input.itemName}, its size should represent its popularity, considering it was purchased ${input.purchaseCount} times.`,
    });

    if (!media || !media.url) {
      throw new Error('No image was generated.');
    }

    return {visualizedItem: media.url};
  }
);
