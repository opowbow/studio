'use server';

import { visualizeItemPopularity } from "@/ai/flows/popularity-based-item-visualization";
import type { Item } from "@/app/lib/types";

// This function is no longer needed as price adjustment is handled client-side.
// You can remove it or keep it for future AI-based pricing models.
// export async function getAdjustedPrices(items: Item[]): Promise<{ name: string; newPrice: number }[]> {
//   ...
// }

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
