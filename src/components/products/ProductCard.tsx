'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const addToCart = useCartStore(s => s.addToCart);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-indigo-500 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 flex flex-col h-full">

        {/* Image */}
        <div className="relative h-52 bg-gray-800 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badge */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
              {product.badge}
            </span>
          )}

          {/* Discount */}
          {discount && (
            <span className="absolute top-3 right-10 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setWished(!wished); }}
            className="absolute top-3 right-3 text-gray-400 hover:text-red-400 transition-colors"
          >
            <Heart className={`w-5 h-5 ${wished ? 'fill-red-400 text-red-400' : ''}`} />
          </button>

          {/* Out of Stock */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-semibold text-sm">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-indigo-400 text-xs font-medium mb-1">{product.category}</p>
          <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">{product.rating}</span>
            <span className="text-gray-500 text-xs">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4 mt-auto">
            <span className="text-white font-bold text-lg">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-gray-500 text-sm line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
              ${!product.inStock
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                : added
                ? 'bg-green-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {added ? 'Added!' : product.inStock ? 'Add to Cart' : 'Unavailable'}
          </button>
        </div>
      </div>
    </Link>
  );
}