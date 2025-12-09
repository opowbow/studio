"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getVisualizedItem } from "@/app/actions";
import type { Item } from "@/app/lib/types";
import { AlertTriangle } from "lucide-react";

type ItemVisualizationModalProps = {
  item: Item | null;
  isOpen: boolean;
  onClose: () => void;
};

export function ItemVisualizationModal({ item, isOpen, onClose }: ItemVisualizationModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && item) {
      setIsLoading(true);
      setError(null);
      setImageUrl(null);
      
      getVisualizedItem(item.name, item.popularity)
        .then(setImageUrl)
        .catch(err => setError(err.message))
        .finally(() => setIsLoading(false));
    }
  }, [isOpen, item]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{item?.name} - Popularity Visualization</DialogTitle>
          <DialogDescription>
            An AI-generated image representing the item's popularity. More popular items may appear larger or have special effects.
          </DialogDescription>
        </DialogHeader>
        <div className="my-4 aspect-video w-full flex items-center justify-center">
            {isLoading && <Skeleton className="h-full w-full rounded-md" />}
            {error && (
                 <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Visualization Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {imageUrl && !isLoading && (
                <Image 
                    src={imageUrl} 
                    alt={`AI visualization of ${item?.name}`} 
                    width={550}
                    height={310}
                    className="rounded-lg object-cover" 
                />
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
