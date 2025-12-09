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
        .catch(err => {
          setError(err.message);
          // Fallback to item's original image
          setImageUrl(item.image);
        })
        .finally(() => setIsLoading(false));
    }
  }, [isOpen, item]);

  const showFallbackImage = !!(error && imageUrl);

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
            {error && !showFallbackImage && (
                 <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Visualization Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {imageUrl && !isLoading && (
                <div className="w-full h-full relative">
                   {showFallbackImage && (
                     <div className="absolute top-2 left-2 z-10">
                        <Alert variant="destructive" className="bg-destructive/80 text-destructive-foreground backdrop-blur-sm">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle className="text-destructive-foreground">Visualization Failed</AlertTitle>
                            <AlertDescription className="text-destructive-foreground/90">
                                AI could not generate an image. Showing original item.
                            </AlertDescription>
                        </Alert>
                     </div>
                   )}
                    <Image 
                        src={imageUrl} 
                        alt={`AI visualization of ${item?.name}`} 
                        width={550}
                        height={310}
                        className="rounded-lg object-cover w-full h-full" 
                    />
                </div>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
