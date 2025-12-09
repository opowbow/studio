import type { Item } from '@/app/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const initialItems: Item[] = PlaceHolderImages.map((img, index) => ({
  id: img.id,
  name: img.description,
  price: (index + 1) * 2, // e.g., 2, 4, 6, 8...
  image: img.imageUrl,
  imageHint: img.imageHint,
  popularity: 0,
}));
