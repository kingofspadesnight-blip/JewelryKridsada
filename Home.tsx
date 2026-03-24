import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, RotateCcw, Lock, ArrowRight, Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../types';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  return (
    <main className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Jewelry Background"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-xs uppercase tracking-[0.4em] font-bold mb-6"
          >
            Handcrafted Elegance
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-8xl font-serif mb-8 leading-tight"
          >
            Moments That <br /> <span className="italic">Last Forever</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto text-gray-100"
          >
            Discover our curated collection of fine jewelry, designed to celebrate life's most precious milestones with timeless beauty.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link 
              to="/shop" 
              className="w-full sm:w-auto bg-white text-ink px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-white transition-all duration-300"
            >
              Shop the Collection
            </Link>
            <Link 
              to="/custom" 
              className="w-full sm:w-auto border border-white/50 text-white px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              Custom Design
            </Link>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="bg-beige py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center space-y-3">
            <Truck size={24} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Free Global Shipping</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <ShieldCheck size={24} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Lifetime Warranty</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <RotateCcw size={24} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">30-Day Returns</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <Lock size={24} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Secure Checkout</span>
          </div>
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest text-gold font-bold mb-4 block">Most Loved</span>
            <h2 className="text-4xl md:text-5xl font-serif">Our Best Sellers</h2>
          </div>
          <Link to="/shop" className="group flex items-center space-x-2 text-xs uppercase tracking-widest font-bold mt-6 md:mt-0">
            <span>View All Products</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Emotional Story Section */}
      <section className="bg-ink text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              A Legacy of Love, <br /> <span className="italic text-gold">Crafted in Gold.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              We believe jewelry is more than just an accessory. It's a vessel for memories, a symbol of commitment, and a celebration of your unique journey. Each Aurelia piece is handcrafted with ethical materials and unparalleled attention to detail.
            </p>
            <Link to="/about" className="inline-block border-b border-gold pb-2 text-xs uppercase tracking-widest font-bold hover:text-gold transition-colors">
              Discover Our Story
            </Link>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1000" 
              alt="Craftsmanship"
              className="w-full h-[500px] object-cover rounded-sm"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-gold p-10 hidden md:block">
              <Quote size={40} className="text-white opacity-50 mb-4" />
              <p className="text-sm font-serif italic max-w-[200px]">
                "The quality and meaning behind my engagement ring from Aurelia is something I'll cherish forever."
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-widest font-bold">— Sarah J.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Category Highlights */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/shop?category=Rings" className="group relative h-[600px] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=800" alt="Rings" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-serif mb-2">Rings</h3>
              <span className="text-[10px] uppercase tracking-widest font-bold border-b border-white pb-1">Shop Collection</span>
            </div>
          </Link>
          <div className="grid grid-rows-2 gap-6">
            <Link to="/shop?category=Necklaces" className="group relative overflow-hidden">
              <img src="https://images.unsplash.com/photo-1611085583191-a3b13b24424a?auto=format&fit=crop&q=80&w=800" alt="Necklaces" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-serif mb-1">Necklaces</h3>
                <span className="text-[10px] uppercase tracking-widest font-bold border-b border-white pb-1">Shop Collection</span>
              </div>
            </Link>
            <Link to="/shop?category=Earrings" className="group relative overflow-hidden">
              <img src="https://images.unsplash.com/photo-1630019051930-47382db9550e?auto=format&fit=crop&q=80&w=800" alt="Earrings" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-serif mb-1">Earrings</h3>
                <span className="text-[10px] uppercase tracking-widest font-bold border-b border-white pb-1">Shop Collection</span>
              </div>
            </Link>
          </div>
          <Link to="/shop?category=Bracelets" className="group relative h-[600px] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800" alt="Bracelets" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-serif mb-2">Bracelets</h3>
              <span className="text-[10px] uppercase tracking-widest font-bold border-b border-white pb-1">Shop Collection</span>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Social Proof */}
      <section className="bg-beige py-24">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-gold font-bold mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif">What Our Clients Say</h2>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white p-10 shadow-sm border border-gray-100">
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-gold text-gold" />)}
              </div>
              <p className="text-gray-600 italic mb-8 leading-relaxed">
                "Absolutely stunning craftsmanship. I bought a necklace for my wife's 30th birthday and she hasn't taken it off since. The packaging was also incredibly premium."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-gray-200" />
                <div className="text-left">
                  <p className="text-xs font-bold uppercase tracking-widest">Michael R.</p>
                  <p className="text-[10px] text-gray-400">Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Scarcity / Urgency */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="bg-ink text-white p-12 md:p-20 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          <div className="relative z-10 max-w-lg">
            <span className="text-xs uppercase tracking-widest text-gold font-bold mb-4 block">Limited Release</span>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">The Midnight Sun Collection</h2>
            <p className="text-gray-400 mb-10">
              Only 50 pieces handcrafted. Once they're gone, they're gone forever. Don't miss your chance to own a piece of history.
            </p>
            <Link to="/shop?collection=midnight-sun" className="bg-white text-ink px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-white transition-all duration-300">
              Shop Limited Edition
            </Link>
          </div>
          <div className="mt-12 md:mt-0 relative z-10">
            <div className="flex space-x-4">
              <div className="text-center">
                <div className="text-3xl font-serif text-gold">02</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500">Days</div>
              </div>
              <div className="text-3xl font-serif text-gray-700">:</div>
              <div className="text-center">
                <div className="text-3xl font-serif text-gold">14</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500">Hours</div>
              </div>
              <div className="text-3xl font-serif text-gray-700">:</div>
              <div className="text-center">
                <div className="text-3xl font-serif text-gold">45</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500">Mins</div>
              </div>
            </div>
          </div>
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/10 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* 8. Brand Story (Short) */}
      <section className="py-24 max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif mb-8 italic">"Beauty is found in the details, but meaning is found in the heart."</h2>
        <p className="text-gray-500 leading-relaxed mb-10">
          Founded in 2010, Aurelia began with a simple mission: to create jewelry that honors the profound moments of human connection. We source only the finest conflict-free diamonds and recycled gold, ensuring your legacy is as ethical as it is beautiful.
        </p>
        <img src="https://images.unsplash.com/photo-1581067720543-8482fe330d47?auto=format&fit=crop&q=80&w=200" alt="Founder Signature" className="mx-auto h-12 opacity-50" referrerPolicy="no-referrer" />
      </section>

      {/* 9. Email Capture */}
      <section className="bg-beige py-24 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif mb-6">Join the Aurelia Circle</h2>
          <p className="text-gray-500 mb-10">
            Subscribe to receive exclusive access to new collections, styling guides, and <span className="text-ink font-bold">10% off your first order.</span>
          </p>
          <form className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-white border border-gray-200 px-6 py-5 text-sm focus:outline-none focus:border-gold transition-colors"
              required
            />
            <button className="bg-ink text-white px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all duration-300">
              Subscribe
            </button>
          </form>
          <p className="mt-6 text-[10px] text-gray-400 uppercase tracking-widest">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  );
};
