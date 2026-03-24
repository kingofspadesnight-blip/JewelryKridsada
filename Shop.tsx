import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, Grid, List } from 'lucide-react';
import { PRODUCTS } from '../types';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Shop = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'All');
  const [sortBy, setSortBy] = useState('Featured');

  const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];
  
  const filteredProducts = PRODUCTS.filter(p => 
    activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif mb-6">Shop the Collection</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore our range of handcrafted fine jewelry, from everyday essentials to statement pieces for life's biggest moments.
          </p>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col md:flex-row justify-between items-center border-y border-gray-100 py-6 mb-12">
          <div className="flex items-center space-x-8 mb-6 md:mb-0 overflow-x-auto w-full md:w-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-colors ${
                  activeCategory === cat ? 'text-gold' : 'text-gray-400 hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
              <span>Sort By:</span>
              <button className="text-ink flex items-center space-x-1">
                <span>{sortBy}</span>
                <ChevronDown size={12} />
              </button>
            </div>
            <div className="h-4 w-[1px] bg-gray-200" />
            <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold">
              <Filter size={14} />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 italic">No products found in this category.</p>
          </div>
        )}

        {/* Pagination Placeholder */}
        <div className="mt-24 flex justify-center items-center space-x-4">
          <button className="w-10 h-10 border border-ink flex items-center justify-center text-xs font-bold bg-ink text-white">1</button>
          <button className="w-10 h-10 border border-gray-200 flex items-center justify-center text-xs font-bold hover:border-ink transition-colors">2</button>
          <button className="w-10 h-10 border border-gray-200 flex items-center justify-center text-xs font-bold hover:border-ink transition-colors">3</button>
        </div>
      </div>
    </main>
  );
};
