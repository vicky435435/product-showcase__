import Link from 'next/link';
//import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Zap, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Zap className="text-indigo-400 w-6 h-6" />
              <span className="text-white font-bold text-xl">TechZone</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Your one-stop destination for the latest electronics. We bring you the best laptops,
              phones, headphones, smartwatches, and tablets at unbeatable prices.
            </p>
            <div className="flex items-center gap-4 mt-6">
             <a href="#" className="text-gray-400 hover:text-indigo-400 text-sm transition-colors">GitHub</a>
             <a href="#" className="text-gray-400 hover:text-indigo-400 text-sm transition-colors">Twitter</a>
             <a href="#" className="text-gray-400 hover:text-indigo-400 text-sm transition-colors">LinkedIn</a>
             <a href="mailto:support@techzone.in" className="text-gray-400 hover:text-indigo-400 transition-colors">
           <Mail className="w-5 h-5" />
           </a>
        </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Products' },
                { href: '/cart', label: 'Cart' },
                { href: '/about', label: 'About Us' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              {['Laptops', 'Phones', 'Headphones', 'Smartwatches', 'Tablets'].map(cat => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${cat}`}
                    className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 TechZone. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
           
          </p>
        </div>
      </div>
    </footer>
  );
}