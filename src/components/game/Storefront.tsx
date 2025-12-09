"use client";

import { useState } from 'react';
import type { Item, Student } from "@/app/lib/types";
import { StoreItemCard } from "@/components/game/StoreItemCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ItemVisualizationModal } from './ItemVisualizationModal';

type StorefrontProps = {
  items: Item[];
  selectedStudent: Student | undefined;
  onPurchase: (itemId: string) => void;
};

export function Storefront({ items, selectedStudent, onPurchase }: StorefrontProps) {
  const [visualizedItem, setVisualizedItem] = useState<Item | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleVisualize = (item: Item) => {
    setVisualizedItem(item);
    setIsModalOpen(true);
  };

  return (
    <>
      <Card 
        className="shadow-md bg-destructive bg-cover bg-center"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
      >
        <CardHeader className="bg-black/50 backdrop-blur-sm rounded-t-lg">
            <CardTitle className="font-headline text-xl text-destructive-foreground">Classroom Store</CardTitle>
        </CardHeader>
        <CardContent className="bg-black/30 backdrop-blur-sm rounded-b-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-6">
                {items.map((item) => (
                <StoreItemCard
                    key={item.id}
                    item={item}
                    selectedStudent={selectedStudent}
                    onPurchase={onPurchase}
                    onVisualize={handleVisualize}
                />
                ))}
            </div>
        </CardContent>
      </Card>
      <ItemVisualizationModal 
        item={visualizedItem}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}