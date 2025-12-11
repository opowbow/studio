
"use client";

import type { StorefrontProps } from "@/app/lib/types";
import { StoreItemCard } from "@/components/game/StoreItemCard";
import { Card, CardContent } from "@/components/ui/card";

export function Storefront({ items, selectedStudent, onPurchase, onVisualize, priceAnimationColor }: StorefrontProps) {

  return (
    <>
      <Card 
        className="shadow-md overflow-hidden bg-card"
      >
        <div className="relative bg-white pb-6">
            <div className="bg-red-600 text-white flex items-center justify-center py-3">
                <h1 className="text-4xl font-extrabold tracking-widest font-headline">MARKET</h1>
            </div>
            <div className="h-8 bg-repeat-x" style={{backgroundImage: "repeating-linear-gradient(-45deg, #ef4444, #ef4444 20px, white 20px, white 40px)", borderBottom: '4px solid #dc2626'}}></div>
        </div>
        <CardContent className="bg-card">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {items.map((item) => (
                <StoreItemCard
                    key={item.id}
                    item={item}
                    selectedStudent={selectedStudent}
                    onPurchase={onPurchase}
                    onVisualize={onVisualize}
                    priceAnimationColor={priceAnimationColor}
                />
                ))}
            </div>
        </CardContent>
      </Card>
    </>
  );
}
