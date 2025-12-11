
"use client";

import type { StorefrontProps } from "@/app/lib/types";
import { StoreItemCard } from "@/components/game/StoreItemCard";
import { Card, CardContent } from "@/components/ui/card";

export function Storefront({ items, selectedStudent, onPurchase, onVisualize, priceAnimationColor, onPriceChange }: StorefrontProps) {

  return (
    <>
      <Card 
        className="shadow-md overflow-hidden bg-card"
      >
        <div className="relative bg-neutral-900 py-6 border-b-8 border-neutral-700 flex justify-center" style={{
            boxShadow: 'inset 0 0 10px #000, 0 5px 10px rgba(0,0,0,0.5)',
            imageRendering: 'pixelated'
        }}>
            <div 
                className="absolute inset-0"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,0,255,0.1) 1px, rgba(255,0,255,0.1) 2px), repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(255,0,255,0.1) 1px, rgba(255,0,255,0.1) 2px)',
                    backgroundSize: '3px 3px',
                }}
            />
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-t from-transparent to-black/50" />
            <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-b from-transparent to-black/50" />
            
            <div className="relative font-arcade text-5xl text-white">
                <h1 className="market-banner-text border-r-4 border-transparent" style={{
                    textShadow: `
                        0 0 5px #fff,
                        0 0 10px #fff,
                        0 0 15px #00f,
                        0 0 20px #00f,
                        0 0 25px #00f,
                        0 0 30px #00f,
                        0 0 35px #00f
                    `
                }}>
                    MARKET
                </h1>
            </div>
        </div>
        <CardContent className="bg-card">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-6">
                {items.map((item) => (
                <StoreItemCard
                    key={item.id}
                    item={item}
                    selectedStudent={selectedStudent}
                    onPurchase={onPurchase}
                    onVisualize={onVisualize}
                    priceAnimationColor={priceAnimationColor}
                    onPriceChange={onPriceChange}
                />
                ))}
            </div>
        </CardContent>
      </Card>
    </>
  );
}
