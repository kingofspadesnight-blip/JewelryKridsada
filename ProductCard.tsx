import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-beige mb-4">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <img 
            src={product.hoverImage} 
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {product.isBestSeller && (
          <span className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold shadow-sm">
            Best Seller
          </span>
        )}

        {product.isLimited && (
          <span className="absolute top-4 left-4 bg-ink text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold shadow-sm">
            Limited Edition
          </span>
        )}

        <button 
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 w-full bg-ink text-white py-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0 flex items-center justify-center space-x-2 text-xs uppercase tracking-widest font-bold"
        >
          <ShoppingCart size={14} />
          <span>Quick Add</span>
        </button>
      </div>

      <div className="flex justify-between items-start">
        <div>
          <Link to={`/product/${product.id}`} className="block text-sm font-medium hover:text-gold transition-colors mb-1">
            {product.name}
          </Link>
          <div className="flex items-center space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={10} 
                className={i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-gray-300"} 
              />
            ))}
            <span className="text-[10px] text-gray-400">({product.reviews})</span>
          </div>
        </div>
        <span className="text-sm font-serif font-medium">${product.price}</span>
      </div>
    </motion.div>
  );
};
