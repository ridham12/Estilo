export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: string;
  collectionSlug: string;
  price: number;
  compareAt?: number;
  badge?: string;
  color: string;
  accent: string;
  fit: string;
  fabric: string;
  model: string;
  rating: number;
  reviewCount: number;
  sizes: string[];
  inventory: Record<string, number>;
  tags: string[];
  images: ProductImage[];
  description: string;
  details: string[];
  delivery: string;
};

export type Collection = {
  slug: string;
  title: string;
  mood: string;
  description: string;
  accent: string;
  image: string;
  productSlugs: string[];
};

export type CartItem = {
  productId: string;
  size: string;
  quantity: number;
};
