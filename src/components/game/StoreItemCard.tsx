"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, ShoppingCart, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Item, Student } from "@/app/lib/types";

type StoreItemCardProps = {
  item: Item;
  onPurchase: (itemId: string) => void;
  selectedStudent: Student | undefined;
  priceAnimationColor: string;
};

export function StoreItemCard({ item, onPurchase, selectedStudent, priceAnimationColor }: StoreItemCardProps) {
  const canAfford = selectedStudent ? selectedStudent.wallet >= item.price : false;
  const isOutOfStock = item.stock <= 0;
  const isPurchaseDisabled = !selectedStudent || !canAfford || isOutOfStock;

  return (
    <Card className={cn(
      "flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300 bg-white",
      isOutOfStock && "opacity-50 bg-neutral-100"
    )}>
      <CardHeader>
        <div className="flex justify-between items-center">
            <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
            <Badge variant={isOutOfStock ? "destructive" : "outline"} className="flex items-center gap-1">
                <Package className="h-3 w-3" />
                <span>{isOutOfStock ? "Out of Stock" : `${item.stock} left`}</span>
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="aspect-video overflow-hidden rounded-md border">
          <Image
            src={item.image}
            alt={item.name}
            width={400}
            height={300}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            data-ai-hint={item.imageHint}
          />
        </div>
        <div className="mt-4 flex justify-between items-center">
            <div
                className={cn(
                    "flex items-center text-xl font-bold transition-all duration-500 rounded-md px-2 py-1 -ml-2",
                    item.priceJustChanged && priceAnimationColor
                )}
            >
                <Coins className="mr-2 h-5 w-5 text-yellow-500" />
                <span>{item.price}</span>
            </div>
          <Badge variant={item.popularity > 5 ? "destructive" : "secondary"}>Popularity: {item.popularity}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex-col sm:flex-row gap-2">
        <Button onClick={() => onPurchase(item.id)} disabled={isPurchaseDisabled} className="w-full bg-primary hover:bg-primary/90 text-white text-lg font-bold">
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isOutOfStock ? "Out of Stock" : "Buy"}
        </Button>
      </CardFooter>
    </Card>
  );
}
