
export type Transaction = {
  id: string;
  type: 'initial' | 'inflation' | 'purchase';
  description: string;
  amount: number;
  date: string;
};

export type Student = {
  id: string;
  name: string;
  wallet: number;
  transactions: Transaction[];
  color: string;
  justUpdated?: 'positive' | 'negative';
};

export type Item = {
  id: string;
  name: string;
  price: number;
  image: string;
  imageHint: string;
  popularity: number;
  stock: number;
  priceJustChanged?: boolean;
};

export type StorefrontProps = {
    items: Item[];
    selectedStudent: Student | undefined;
    onPurchase: (itemId: string) => void;
    onVisualize: (item: Item) => void;
    priceAnimationColor: string;
    onPriceChange: (itemId: string, amount: number) => void;
};
