import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../CartContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Rings', path: '/shop?category=Rings' },
    { name: 'Necklaces', path: '/shop?category=Necklaces' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500",
        isScrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-ink"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-xs uppercase tracking-widest font-medium hover:text-gold transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-2xl md:text-3xl font-serif tracking-tighter italic font-bold">AURELIA</h1>
        </Link>

        {/* Icons */}
        <div className="flex items-center space-x-5">
          <button className="hidden md:block hover:text-gold transition-colors">
            <Search size={20} />
          </button>
          <Link to="/account" className="hidden md:block hover:text-gold transition-colors">
            <User size={20} />
          </Link>
          <Link to="/cart" className="relative hover:text-gold transition-colors">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <h1 className="text-2xl font-serif italic font-bold">AURELIA</h1>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col space-y-8">
              {navLinks.map(link => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-gray-100 flex flex-col space-y-6">
                <Link to="/account" className="flex items-center space-x-3 text-lg">
                  <User size={20} /> <span>My Account</span>
                </Link>
                <Link to="/faq" className="text-sm uppercase tracking-widest text-gray-500">FAQ</Link>
                <Link to="/contact" className="text-sm uppercase tracking-widest text-gray-500">Contact</Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-ink text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <h2 className="text-2xl font-serif italic mb-6">AURELIA</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Crafting timeless memories through exquisite fine jewelry. Every piece tells a story of love, milestones, and elegance.
          </p>
          <div className="flex space-x-4">
            {/* Social Icons Placeholder */}
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
              <span className="text-xs">IG</span>
            </div>
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
              <span className="text-xs">FB</span>
            </div>
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
              <span className="text-xs">PI</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-widest font-bold mb-6">Shop</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/shop?category=Rings" className="hover:text-gold transition-colors">Rings</Link></li>
            <li><Link to="/shop?category=Necklaces" className="hover:text-gold transition-colors">Necklaces</Link></li>
            <li><Link to="/shop?category=Earrings" className="hover:text-gold transition-colors">Earrings</Link></li>
            <li><Link to="/shop?category=Bracelets" className="hover:text-gold transition-colors">Bracelets</Link></li>
            <li><Link to="/custom" className="hover:text-gold transition-colors">Custom Jewelry</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-widest font-bold mb-6">Company</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/reviews" className="hover:text-gold transition-colors">Testimonials</Link></li>
            <li><Link to="/blog" className="hover:text-gold transition-colors">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-widest font-bold mb-6">Support</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
            <li><Link to="/shipping" className="hover:text-gold transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/warranty" className="hover:text-gold transition-colors">Lifetime Warranty</Link></li>
            <li><Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-500">
        <p>© 2026 Aurelia Fine Jewelry. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span>Secure Payments</span>
          <span>Free Global Shipping</span>
        </div>
      </div>
    </footer>
  );
};
