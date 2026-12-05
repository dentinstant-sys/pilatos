export type Sku = {
  id: string;
  size: string | null;
  color: string | null;
  price: number;
  listPrice: number;
  stock: number;
  available: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  description: string;
  category: string;
  categoryPath: string[];
  price: number;
  listPrice: number;
  discount: number;
  images: string[];
  sizes: string[];
  colors: string[];
  available: boolean;
  skus: Sku[];
};
