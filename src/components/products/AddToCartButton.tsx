'use client';

import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';

export default function AddToCartButton({ product }: { product: Product }) {
  const addToCart = useCartStore(s => s.addToCart);
  const [added, setAdded] = useState(false);

  const handle = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handle}
      disabled={!product.inStock}
      className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl text-lg font-semibold transition-all duration-200
        ${!product.inStock
          ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
          : added
          ? 'bg-green-600 text-white'
          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
        }`}
    >
      {added ? <Check className="w-6 h-6" /> : <ShoppingCart className="w-6 h-6" />}
      {added ? 'Added to Cart!' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
    </button>
  );
}