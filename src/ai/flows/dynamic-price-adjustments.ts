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
  prompt: `You are an economic advisor for a classroom economy game. Your task is to adjust item prices to demonstrate inflation.

You will receive a list of items. For each item, you must double its current price.
- If an item's price is 0, its new price should be 2.
- Otherwise, the new price is the current price multiplied by 2.

Respond with ONLY a valid JSON array of objects, where each object contains the item's 'name' and its 'newPrice'. Do not include any other text, commentary, or formatting.

Example input items:
- Name: "Pencil", Current Price: 1
- Name: "Eraser", Current Price: 0

Example JSON output:
[
  {"name": "Pencil", "newPrice": 2},
  {"name": "Eraser", "newPrice": 2}
]

Here are the items to process:
{{#each items}}
- Name: {{{name}}}, Current Price: {{{price}}}
{{/each}}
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
    if (!output) {
      throw new Error('AI did not return an output for price adjustment.');
    }
    return output;
  }
);
