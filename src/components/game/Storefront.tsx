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

const ArcedText = ({ text }: { text: string }) => {
    const characters = text.split('');
    const degree = 120;
    const radius = 150;
  
    return (
      <h1 className="font-headline text-3xl md:text-4xl text-white font-bold relative w-[300px] h-[100px] pointer-events-none">
        {characters.map((char, i) => {
          const angle = (i / (characters.length - 1) - 0.5) * degree;
          return (
            <span
              key={i}
              className="absolute bottom-0 left-1/2"
              style={{
                transform: `rotate(${angle}deg)`,
                transformOrigin: `0 -${radius}px`,
                height: `${radius}px`,
              }}
            >
              {char}
            </span>
          );
        })}
      </h1>
    );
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
        className="shadow-md bg-cover bg-center overflow-hidden"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
      >
        <div className="relative bg-black/30 backdrop-blur-sm">
            <div className="h-8 bg-repeat-x" style={{backgroundImage: "repeating-linear-gradient(-45deg, #ef4444, #ef4444 20px, white 20px, white 40px)"}}></div>
            <div className="h-4 bg-[#ef4444] border-y-4 border-white"></div>
            <CardHeader className="flex flex-col items-center justify-center pt-8 pb-4">
                <div className="flex justify-center items-center h-[100px]">
                    <ArcedText text="Classroom Store" />
                </div>
            </CardHeader>
        </div>
        <CardContent className="bg-black/30 backdrop-blur-sm">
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