import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck, HeadphonesIcon } from 'lucide-react';
import { getFeaturedProducts } from '@/data/products';
import ProductCard from '@/components/products/ProductCard';

export const metadata: Metadata = {
  title: 'TechZone — Premium Electronics Store',
  description: 'Shop the latest laptops, phones, headphones, smartwatches and tablets at the best prices in India.',
};

const categories = [
  { name: 'Laptops', emoji: '💻', href: '/products?category=Laptops' },
  { name: 'Phones', emoji: '📱', href: '/products?category=Phones' },
  { name: 'Headphones', emoji: '🎧', href: '/products?category=Headphones' },
  { name: 'Smartwatches', emoji: '⌚', href: '/products?category=Smartwatches' },
  { name: 'Tablets', emoji: '📟', href: '/products?category=Tablets' },
];

const features = [
  { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹999' },
  { icon: Shield, title: 'Secure Payment', desc: '100% safe transactions' },
  { icon: Zap, title: 'Fast Shipping', desc: 'Delivered in 2-3 days' },
  { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Always here to help' },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              🚀 New Arrivals Just Dropped
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Next-Gen Tech
              <span className="text-indigo-400"> Delivered</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
              Discover the latest laptops, smartphones, headphones, and more.
              Premium quality at unbeatable prices — only at TechZone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-lg"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/about"
                className="border border-gray-700 hover:border-indigo-500 text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-xl transition-all text-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.name}
                href={cat.href}
                className="bg-gray-900 border border-gray-800 hover:border-indigo-500 rounded-2xl p-6 flex flex-col items-center gap-3 transition-all hover:shadow-lg hover:shadow-indigo-500/10 group"
              >
                <span className="text-4xl">{cat.emoji}</span>
                <span className="text-gray-300 group-hover:text-indigo-400 font-medium text-sm transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white">Featured Products</h2>
              <p className="text-gray-400 mt-1">Handpicked best sellers just for you</p>
            </div>
            <Link
              href="/products"
              className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-sm font-medium transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {features.map(f => (
              <div key={f.title} className="flex flex-col items-center text-center gap-3">
                <div className="bg-indigo-600/20 p-4 rounded-2xl">
                  <f.icon className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-white font-semibold">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}