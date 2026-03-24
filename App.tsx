import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './CartContext';
import { Header, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { CustomJewelry } from './pages/CustomJewelry';
import { useEffect } from 'react';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Placeholder = ({ title }: { title: string }) => (
  <main className="pt-40 pb-24 text-center min-h-[60vh]">
    <div className="max-w-4xl mx-auto px-6">
      <h1 className="text-5xl font-serif mb-8">{title}</h1>
      <p className="text-gray-500 leading-relaxed">
        This page is currently under development. We are crafting a premium experience for our {title.toLowerCase()} section. Please check back soon or explore our collections in the shop.
      </p>
    </div>
  </main>
);

export default function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Header />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<Placeholder title="About Us" />} />
              <Route path="/contact" element={<Placeholder title="Contact" />} />
              <Route path="/faq" element={<Placeholder title="FAQ" />} />
              <Route path="/account" element={<Placeholder title="My Account" />} />
              <Route path="/custom" element={<CustomJewelry />} />
              <Route path="/reviews" element={<Placeholder title="Testimonials" />} />
              <Route path="/blog" element={<Placeholder title="Journal" />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}
