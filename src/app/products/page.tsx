'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { products } from '@/data/products';
import { Category, FilterState } from '@/types';
import ProductCard from '@/components/products/ProductCard';

const categories: Category[] = ['All', 'Laptops', 'Phones', 'Headphones', 'Smartwatches', 'Tablets'];

const defaultFilters: FilterState = {
  category: 'All',
  minPrice: 0,
  maxPrice: 200000,
  searchQuery: '',
  sortBy: 'newest',
};

export default function ProductsPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    if (filters.searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }

    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);

    switch (filters.sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }

    return result;
  }, [filters]);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">All Products</h1>
          <p className="text-gray-400">Showing {filtered.length} products</p>
        </div>

        {/* Search + Filter Toggle */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            {/* <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" /> */}
            <input
              type="text"
              placeholder="Search products..."
              value={filters.searchQuery}
              onChange={e => updateFilter('searchQuery', e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 text-white placeholder-gray-500 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            {filters.searchQuery && (
              <button
                onClick={() => updateFilter('searchQuery', '')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gray-900 border border-gray-800 hover:border-indigo-500 text-white px-4 py-3 rounded-xl flex items-center gap-2 transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="hidden sm:block">Filters</span>
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Category */}
              <div>
                <h3 className="text-white font-semibold mb-3">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => updateFilter('category', cat)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        filters.category === cat
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-800 text-gray-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-white font-semibold mb-3">
                  Max Price: ₹{filters.maxPrice.toLocaleString('en-IN')}
                </h3>
                <input
                  type="range"
                  min={0}
                  max={200000}
                  step={5000}
                  value={filters.maxPrice}
                  onChange={e => updateFilter('maxPrice', Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
                <div className="flex justify-between text-gray-500 text-xs mt-1">
                  <span>₹0</span>
                  <span>₹2,00,000</span>
                </div>
              </div>

              {/* Sort */}
              <div>
                <h3 className="text-white font-semibold mb-3">Sort By</h3>
                <select
                  value={filters.sortBy}
                  onChange={e => updateFilter('sortBy', e.target.value as FilterState['sortBy'])}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={resetFilters}
              className="mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filters.category === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-indigo-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No products found</p>
            <button
              onClick={resetFilters}
              className="mt-4 text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}