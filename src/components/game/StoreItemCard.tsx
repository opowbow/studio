
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, ShoppingCart, Package, Eye, ChevronUp, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Item, Student } from "@/app/lib/types";

type StoreItemCardProps = {
  item: Item;
  onPurchase: (itemId: string) => void;
  onVisualize: (item: Item) => void;
  selectedStudent: Student | undefined;
  priceAnimationColor: string;
  onPriceChange: (itemId: string, amount: number) => void;
};

export function StoreItemCard({ item, onPurchase, onVisualize, selectedStudent, priceAnimationColor, onPriceChange }: StoreItemCardProps) {
  const canAfford = selectedStudent ? selectedStudent.wallet >= item.price : false;
  const isOutOfStock = item.stock <= 0;
  const isPurchaseDisabled = !selectedStudent || !canAfford || isOutOfStock;

  const priceStyle = item.priceJustChanged ? { color: priceAnimationColor, display: 'inline-block' } : {};
  const priceClassName = cn(item.priceJustChanged && "price-animation");

  return (
    <Card className={cn(
      "flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300",
      isOutOfStock && "opacity-50 bg-card/50"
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
      <CardContent className="flex-grow flex flex-col">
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
        <div className="mt-4 flex justify-between items-center flex-grow">
            <div className="flex items-center font-bold text-xl">
                <Coins className="mr-2 h-5 w-5 text-yellow-500" />
                <span style={priceStyle} className={priceClassName}>{item.price}</span>
            </div>
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onPriceChange(item.id, 1)}>
                    <ChevronUp className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onPriceChange(item.id, -1)} disabled={item.price <= 0}>
                    <ChevronDown className="h-4 w-4" />
                </Button>
            </div>
          <Badge variant={item.popularity > 5 ? "destructive" : "secondary"}>Popularity: {item.popularity}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex-col sm:flex-row gap-2 items-stretch">
        <Button onClick={() => onPurchase(item.id)} disabled={isPurchaseDisabled} className="w-full bg-primary hover:bg-primary/90 text-white font-bold flex-grow">
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isOutOfStock ? "Out of Stock" : "Buy"}
        </Button>
        <Button onClick={() => onVisualize(item)} variant="outline" size="icon" className="w-full sm:w-auto" aria-label="Visualize Popularity">
            <Eye className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
