import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, RotateCcw, ChevronRight, Minus, Plus, ShoppingBag, Heart } from 'lucide-react';
import { PRODUCTS } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedMaterial, setSelectedMaterial] = useState(product?.variants?.material[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.variants?.size?.[0] || '');

  if (!product) return <div className="pt-40 text-center">Product not found</div>;

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400 mb-12">
          <Link to="/" className="hover:text-ink">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-ink">Shop</Link>
          <ChevronRight size={10} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-ink">{product.category}</Link>
          <ChevronRight size={10} />
          <span className="text-ink font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-beige overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[product.image, product.hoverImage, product.image, product.hoverImage].map((img, i) => (
                <div key={i} className="aspect-square bg-beige overflow-hidden cursor-pointer border border-transparent hover:border-gold transition-colors">
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-gray-300"} />
                  ))}
                </div>
                <span className="text-xs text-gray-400">({product.reviews} Reviews)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif mb-4">{product.name}</h1>
              <p className="text-2xl font-serif text-gold">${product.price}</p>
            </div>

            <p className="text-gray-500 leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Variants */}
            <div className="space-y-8 mb-10">
              {product.variants?.material && (
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-4">Material: <span className="text-gray-400">{selectedMaterial}</span></label>
                  <div className="flex space-x-3">
                    {product.variants.material.map(m => (
                      <button 
                        key={m}
                        onClick={() => setSelectedMaterial(m)}
                        className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all ${
                          selectedMaterial === m ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.variants?.size && (
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-4">Size: <span className="text-gray-400">{selectedSize}</span></label>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.size.map(s => (
                      <button 
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-12 h-12 flex items-center justify-center text-xs border transition-all ${
                          selectedSize === s ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:border-ink'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <button className="mt-4 text-[10px] uppercase tracking-widest font-bold text-gold border-b border-gold">Find My Size</button>
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
              <div className="flex items-center border border-gray-200 h-16">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-full flex items-center justify-center hover:text-gold transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-full flex items-center justify-center hover:text-gold transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-ink text-white h-16 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <ShoppingBag size={18} />
                <span>Add to Bag</span>
              </button>
              <button className="w-16 h-16 border border-gray-200 flex items-center justify-center hover:border-ink transition-colors">
                <Heart size={20} />
              </button>
            </div>

            {/* Urgency & Reassurance */}
            <div className="bg-beige p-6 space-y-4 mb-12">
              <p className="text-xs text-red-600 font-bold uppercase tracking-widest flex items-center space-x-2">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                <span>Only 3 items left in stock</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold">
                  <Truck size={14} className="text-gold" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold">
                  <ShieldCheck size={14} className="text-gold" />
                  <span>Lifetime Warranty</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold">
                  <RotateCcw size={14} className="text-gold" />
                  <span>Easy Returns</span>
                </div>
              </div>
            </div>

            {/* Sticky Mobile CTA */}
            <div className="fixed bottom-0 left-0 w-full bg-white p-4 border-t border-gray-100 lg:hidden z-40 flex space-x-4">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-ink text-white h-14 text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-3"
              >
                <ShoppingBag size={18} />
                <span>Add to Bag — ${product.price}</span>
              </button>
            </div>

            {/* Accordions (Simplified) */}
            <div className="border-t border-gray-100">
              <details className="group py-6 border-b border-gray-100">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <span className="text-[10px] uppercase tracking-widest font-bold">Product Details</span>
                  <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="pt-6 text-sm text-gray-500 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li>18k Solid Gold</li>
                    <li>Ethically sourced brilliant-cut diamonds</li>
                    <li>Hand-polished finish</li>
                    <li>Signature Aurelia hallmark</li>
                  </ul>
                </div>
              </details>
              <details className="group py-6 border-b border-gray-100">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <span className="text-[10px] uppercase tracking-widest font-bold">Shipping & Returns</span>
                  <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                </summary>
                <div className="pt-6 text-sm text-gray-500 leading-relaxed">
                  We offer free express shipping on all orders over $500. Returns are accepted within 30 days of delivery in original condition.
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
