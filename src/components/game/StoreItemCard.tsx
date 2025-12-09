"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, ShoppingCart, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Item, Student } from "@/app/lib/types";

type StoreItemCardProps = {
  item: Item;
  onPurchase: (itemId: string) => void;
  onVisualize: (item: Item) => void;
  selectedStudent: Student | undefined;
};

export function StoreItemCard({ item, onPurchase, onVisualize, selectedStudent }: StoreItemCardProps) {
  const canAfford = selectedStudent ? selectedStudent.wallet >= item.price : false;
  const isPurchaseDisabled = !selectedStudent || !canAfford;

  return (
    <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300 bg-blue-100">
      <CardHeader>
        <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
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
                    "flex items-center text-xl font-bold transition-all duration-500 rounded-md px-2 py-1",
                    item.priceJustChanged && "flash-positive"
                )}
            >
                <Coins className="mr-2 h-5 w-5 text-yellow-500" />
                <span>{item.price}</span>
            </div>
          <Badge variant={item.popularity > 5 ? "destructive" : "secondary"}>Popularity: {item.popularity}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex-col sm:flex-row gap-2">
        <Button onClick={() => onPurchase(item.id)} disabled={isPurchaseDisabled} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Buy
        </Button>
        <Button onClick={() => onVisualize(item)} variant="outline" className="w-full">
          <Sparkles className="mr-2 h-4 w-4" />
          Visualize
        </Button>
      </CardFooter>
    </Card>
  );
}
