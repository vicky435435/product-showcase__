export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  specifications: Record<string, string>;
  inStock: boolean;
  featured: boolean;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  isGuest: boolean;
}

export type Category = 'All' | 'Laptops' | 'Phones' | 'Headphones' | 'Smartwatches' | 'Tablets';

export interface FilterState {
  category: Category;
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest';
}