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

Your task is to double the price of every item to demonstrate the effects of inflation.

If an item has a price of 0, its new price should be 2. Otherwise, the new price is simply the current price multiplied by 2.

Here are the items:
{{#each items}}
- Name: {{{name}}}, Current Price: {{{price}}}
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
