import type { Item } from '@/app/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImageData = (id: string) => {
  const placeholder = PlaceHolderImages.find(p => p.id === id);
  if (!placeholder) {
    return {
      image: "https://placehold.co/400x300?text=Image+Not+Found",
      imageHint: "not found"
    }
  }
  return {
    image: placeholder.imageUrl,
    imageHint: placeholder.imageHint
  }
}

export const initialItems: Item[] = [
  {
    id: "item-1",
    name: "Cosmic Candy",
    price: 2,
    ...getImageData("item-1"),
    popularity: 0,
  },
  {
    id: "item-2",
    name: "Chocolate Bar",
    price: 4,
    ...getImageData("item-2"),
    popularity: 0,
  },
  {
    id: "item-3",
    name: "Sticker Sheet",
    price: 6,
    ...getImageData("item-3"),
    popularity: 0,
  },
  {
    id: "item-4",
    name: "Mini Puzzle",
    price: 8,
    ...getImageData("item-4"),
    popularity: 0,
  },
  {
    id: "item-5",
    name: "Glow Stick",
    price: 10,
    ...getImageData("item-5"),
    popularity: 0,
  },
  {
    id: "item-6",
    name: "Small Toy Car",
    price: 12,
    ...getImageData("item-6"),
    popularity: 0,
  }
];
