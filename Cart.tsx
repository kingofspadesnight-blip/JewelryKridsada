import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

export const Cart = () => {
  const { cart, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <main className="pt-40 pb-24 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <ShoppingBag size={64} className="mx-auto text-gray-200 mb-8" />
          <h1 className="text-4xl font-serif mb-6">Your Bag is Empty</h1>
          <p className="text-gray-500 mb-10">It looks like you haven't added anything to your bag yet.</p>
          <Link to="/shop" className="inline-block bg-ink text-white px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all">
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-serif mb-12">Your Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            {cart.map(item => (
              <div key={item.id} className="flex space-x-6 py-8 border-b border-gray-100 first:pt-0">
                <div className="w-32 h-40 bg-beige overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-medium">{item.name}</h3>
                      <p className="font-serif font-medium">${item.price}</p>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4">{item.category}</p>
                    {item.isCustom && item.customConfig && (
                      <div className="bg-beige p-4 mb-4 space-y-2">
                        <p className="text-[10px] uppercase tracking-widest font-bold">Custom Configuration:</p>
                        <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500">
                          <span>Material: {item.customConfig.material}</span>
                          <span>Gemstone: {item.customConfig.gemstone}</span>
                          <span>Style: {item.customConfig.style}</span>
                          <span>Size: {item.customConfig.size}</span>
                          {item.customConfig.engraving && (
                            <span className="col-span-2 italic">Engraving: "{item.customConfig.engraving}"</span>
                          )}
                        </div>
                      </div>
                    )}
                    <div className="flex items-center space-x-4 text-xs">
                      <span>Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={14} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-beige p-10 sticky top-32">
              <h2 className="text-xs uppercase tracking-widest font-bold mb-8">Order Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-xl font-serif">${totalPrice}</span>
                </div>
              </div>
              <button className="w-full bg-ink text-white py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all duration-300 flex items-center justify-center space-x-3">
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>
              <div className="mt-8 flex items-center justify-center space-x-4 opacity-30 grayscale">
                {/* Payment Icons Placeholder */}
                <div className="w-8 h-5 bg-gray-400 rounded-sm" />
                <div className="w-8 h-5 bg-gray-400 rounded-sm" />
                <div className="w-8 h-5 bg-gray-400 rounded-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
