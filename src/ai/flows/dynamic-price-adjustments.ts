'use server';

/**
 * @fileOverview Adjusts store item prices dynamically based on inflation and popularity using AI.
 *
 * - adjustPrices - A function that adjusts the prices of store items.
 * - AdjustPricesInput - The input type for the adjustPrices function.
 * - AdjustPricesOutput - The return type for the adjustPrices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustPricesInputSchema = z.object({
  items: z.array(
    z.object({
      name: z.string().describe('Name of the item.'),
      price: z.number().describe('Current price of the item.'),
      popularity: z.number().describe('A score representing the item\'s popularity (e.g., number of recent purchases).'),
    })
  ).describe('List of store items with their current prices and popularity.'),
  inflationRate: z.number().describe('The current inflation rate (e.g., 0.1 for 10% inflation).'),
});
export type AdjustPricesInput = z.infer<typeof AdjustPricesInputSchema>;

const AdjustPricesOutputSchema = z.array(
  z.object({
    name: z.string().describe('Name of the item.'),
    newPrice: z.number().describe('The adjusted price of the item.'),
  })
).describe('List of store items with their adjusted prices.');
export type AdjustPricesOutput = z.infer<typeof AdjustPricesOutputSchema>;

export async function adjustPrices(input: AdjustPricesInput): Promise<AdjustPricesOutput> {
  return adjustPricesFlow(input);
}

const adjustPricesPrompt = ai.definePrompt({
  name: 'adjustPricesPrompt',
  input: {schema: AdjustPricesInputSchema},
  output: {schema: AdjustPricesOutputSchema},
  prompt: `You are an economic advisor for a classroom economy game.

Based on the current inflation rate and the popularity of each item in the store, you will suggest new prices for each item.

Consider that higher inflation rates should lead to proportionally higher price increases. More popular items should also increase in price more than less popular ones.

Ensure that the new prices are reasonable and make sense within the context of a classroom economy. If an item has low popularity, its price can remain the same or increase only slightly, even with inflation. New prices should always be whole numbers.

Here's the current situation:

Inflation Rate: {{{inflationRate}}}

Items:
{{#each items}}
- Name: {{{name}}}, Current Price: {{{price}}}, Popularity: {{{popularity}}}
{{/each}}

Return a JSON array of objects, where each object has the item name, and newPrice.

Be sure the newPrice is formatted as a number.
`,
});

const adjustPricesFlow = ai.defineFlow(
  {
    name: 'adjustPricesFlow',
    inputSchema: AdjustPricesInputSchema,
    outputSchema: AdjustPricesOutputSchema,
  },
  async input => {
    const {output} = await adjustPricesPrompt(input);
    return output!;
  }
);
