'use server';

import { adjustPrices, type AdjustPricesInput } from "@/ai/flows/dynamic-price-adjustments";
import { visualizeItemPopularity } from "@/ai/flows/popularity-based-item-visualization";
import type { Item } from "@/app/lib/types";

export async function getAdjustedPrices(items: Item[]): Promise<{ name: string; newPrice: number }[]> {
  try {
    const input: AdjustPricesInput = {
      items: items.map(item => ({
        name: item.name,
        price: item.price,
        popularity: item.popularity,
      })),
      inflationRate: 0.1, // Simulate 10% inflation
    };
    const result = await adjustPrices(input);
    return result;
  } catch (error) {
    console.error("Error in getAdjustedPrices:", error);
    throw new Error("Failed to get adjusted prices from AI. Please try again.");
  }
}

export async function getVisualizedItem(itemName: string, purchaseCount: number): Promise<string> {
  // Ensure purchaseCount is at least 1 for a more meaningful visualization
  const effectivePurchaseCount = Math.max(purchaseCount, 1);
  try {
    const result = await visualizeItemPopularity({ itemName, purchaseCount: effectivePurchaseCount });
    if (!result.visualizedItem) {
        throw new Error("AI returned an empty visualization.");
    }
    return result.visualizedItem;
  } catch (error) {
    console.error("Error in getVisualizedItem:", error);
    throw new Error("Failed to generate item visualization. Please try again.");
  }
}
