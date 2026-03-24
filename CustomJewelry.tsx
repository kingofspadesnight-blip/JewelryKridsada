import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Lock, 
  MessageCircle, 
  Upload, 
  Check,
  ShoppingBag,
  Heart,
  Save,
  ArrowRight
} from 'lucide-react';
import { useCart } from '../CartContext';
import { cn } from '../lib/utils';
import { CustomConfig, Product } from '../types';

const STEPS = [
  'Product Type',
  'Material',
  'Gemstone',
  'Style',
  'Personalization',
  'Size'
];

const MATERIALS = [
  { name: '18k Yellow Gold', price: 500, color: '#D4AF37' },
  { name: '18k White Gold', price: 550, color: '#E5E4E2' },
  { name: '18k Rose Gold', price: 520, color: '#E0BFB8' },
  { name: 'Platinum', price: 800, color: '#E5E4E2' },
  { name: 'Sterling Silver', price: 150, color: '#C0C0C0' },
];

const GEMSTONES = [
  { name: 'Brilliant Diamond', price: 1200, color: '#E5F1F6' },
  { name: 'Blue Sapphire', price: 900, color: '#0F52BA' },
  { name: 'Emerald', price: 950, color: '#50C878' },
  { name: 'Ruby', price: 1000, color: '#E0115F' },
  { name: 'Amethyst', price: 300, color: '#9966CC' },
  { name: 'None', price: 0, color: 'transparent' },
];

const STYLES = [
  { name: 'Minimal', price: 100, description: 'Clean lines and understated elegance.' },
  { name: 'Luxury', price: 300, description: 'Bold, intricate, and unapologetically grand.' },
  { name: 'Vintage', price: 250, description: 'Inspired by the timeless charm of the past.' },
  { name: 'Modern', price: 200, description: 'Contemporary shapes for the forward-thinking.' },
];

const PRODUCT_TYPES = [
  { name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=400' },
  { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400' },
  { name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400' },
];

export const CustomJewelry = () => {
  const { addToCart } = useCart();
  const [currentStep, setCurrentStep] = useState(0);
  const [config, setConfig] = useState<CustomConfig>({
    type: 'Rings',
    material: MATERIALS[0].name,
    gemstone: GEMSTONES[0].name,
    style: STYLES[0].name,
    engraving: '',
    size: '7',
    price: 0
  });

  const [isSaved, setIsSaved] = useState(false);

  // Calculate price
  const priceBreakdown = useMemo(() => {
    const material = MATERIALS.find(m => m.name === config.material)?.price || 0;
    const gemstone = GEMSTONES.find(g => g.name === config.gemstone)?.price || 0;
    const style = STYLES.find(s => s.name === config.style)?.price || 0;
    const craftingFee = 250;
    return { material, gemstone, style, craftingFee, total: material + gemstone + style + craftingFee };
  }, [config]);

  useEffect(() => {
    setConfig(prev => ({ ...prev, price: priceBreakdown.total }));
  }, [priceBreakdown.total]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleAddToCart = () => {
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: `Custom ${config.type}`,
      price: config.price,
      category: config.type,
      image: PRODUCT_TYPES.find(t => t.name === config.type)?.image || '',
      hoverImage: PRODUCT_TYPES.find(t => t.name === config.type)?.image || '',
      description: `A custom-designed ${config.type} featuring ${config.material}, ${config.gemstone}, and ${config.style} style.`,
      rating: 5,
      reviews: 0,
      isCustom: true,
      customConfig: config
    };
    addToCart(customProduct);
  };

  return (
    <main className="pt-20">
      {/* A. Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000" 
            alt="Custom Jewelry Hero"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            Design Something <br /> <span className="italic">Truly Yours</span>
          </motion.h1>
          <p className="text-xl font-light mb-10 text-gray-200">
            Celebrate your story with a one-of-a-kind piece handcrafted to your exact vision.
          </p>
          <button 
            onClick={() => {
              const el = document.getElementById('builder');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-ink px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-white transition-all"
          >
            Start Designing
          </button>
        </div>
      </section>

      {/* Builder Section */}
      <section id="builder" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* D. Live Preview System */}
            <div className="lg:col-span-5">
              <div className="sticky top-32">
                <div className="bg-beige aspect-square relative overflow-hidden rounded-sm shadow-inner group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Mock 3D Preview */}
                    <motion.div 
                      key={config.material + config.gemstone}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="relative w-64 h-64 flex items-center justify-center"
                    >
                      {/* Base Material Circle */}
                      <div 
                        className="w-48 h-48 rounded-full border-[12px] shadow-lg"
                        style={{ borderColor: MATERIALS.find(m => m.name === config.material)?.color }}
                      />
                      {/* Gemstone */}
                      {config.gemstone !== 'None' && (
                        <div 
                          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rotate-45 shadow-xl"
                          style={{ backgroundColor: GEMSTONES.find(g => g.name === config.gemstone)?.color }}
                        />
                      )}
                      {/* Engraving Preview */}
                      {config.engraving && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-bold text-ink/40 italic">
                          "{config.engraving}"
                        </div>
                      )}
                    </motion.div>
                  </div>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white/80 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-colors">
                      <RotateCcw size={16} />
                    </button>
                    <button className="bg-white/80 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-colors">
                      <Lock size={16} />
                    </button>
                  </div>
                </div>

                {/* E. Real-Time Pricing */}
                <div className="mt-8 p-8 border border-gray-100 rounded-sm">
                  <h3 className="text-xs uppercase tracking-widest font-bold mb-6">Estimated Price</h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Material ({config.material})</span>
                      <span>${priceBreakdown.material}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Gemstone ({config.gemstone})</span>
                      <span>${priceBreakdown.gemstone}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Style ({config.style})</span>
                      <span>${priceBreakdown.style}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Handcrafting Fee</span>
                      <span>${priceBreakdown.craftingFee}</span>
                    </div>
                    <div className="pt-4 border-t border-gray-100 flex justify-between font-bold">
                      <span className="text-lg">Total</span>
                      <span className="text-2xl font-serif text-gold">${priceBreakdown.total}</span>
                    </div>
                  </div>
                  
                  {/* F. Trust & Reassurance */}
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                      <ShieldCheck size={14} className="text-gold" />
                      <span>Lifetime Warranty</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                      <RotateCcw size={14} className="text-gold" />
                      <span>30-Day Returns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* C. Step-by-Step Custom Builder */}
            <div className="lg:col-span-7">
              {/* Progress Bar */}
              <div className="mb-12">
                <div className="flex justify-between mb-4">
                  {STEPS.map((step, i) => (
                    <div 
                      key={step} 
                      className={cn(
                        "text-[10px] uppercase tracking-widest font-bold transition-colors",
                        i <= currentStep ? "text-gold" : "text-gray-300"
                      )}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
                <div className="h-[2px] bg-gray-100 relative">
                  <motion.div 
                    className="absolute top-0 left-0 h-full bg-gold"
                    animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                  />
                </div>
              </div>

              <div className="min-h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Step 0: Product Type */}
                    {currentStep === 0 && (
                      <div>
                        <h2 className="text-3xl font-serif mb-8">What are we creating today?</h2>
                        <div className="grid grid-cols-2 gap-6">
                          {PRODUCT_TYPES.map(type => (
                            <button
                              key={type.name}
                              onClick={() => setConfig({ ...config, type: type.name as any })}
                              className={cn(
                                "group relative aspect-square overflow-hidden border-2 transition-all",
                                config.type === type.name ? "border-gold" : "border-transparent"
                              )}
                            >
                              <img src={type.image} alt={type.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
                              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                              <div className="absolute bottom-6 left-6 text-white text-left">
                                <h3 className="text-xl font-serif">{type.name}</h3>
                                {config.type === type.name && <Check size={20} className="text-gold mt-2" />}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 1: Material */}
                    {currentStep === 1 && (
                      <div>
                        <h2 className="text-3xl font-serif mb-8">Choose your material</h2>
                        <div className="space-y-4">
                          {MATERIALS.map(material => (
                            <button
                              key={material.name}
                              onClick={() => setConfig({ ...config, material: material.name })}
                              className={cn(
                                "w-full p-6 border flex items-center justify-between transition-all",
                                config.material === material.name ? "border-gold bg-beige" : "border-gray-100 hover:border-gold"
                              )}
                            >
                              <div className="flex items-center space-x-4">
                                <div className="w-8 h-8 rounded-full border border-gray-200" style={{ backgroundColor: material.color }} />
                                <span className="text-sm font-medium">{material.name}</span>
                              </div>
                              <span className="text-xs font-bold text-gold">+${material.price}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 2: Gemstone */}
                    {currentStep === 2 && (
                      <div>
                        <h2 className="text-3xl font-serif mb-8">Select a gemstone</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {GEMSTONES.map(gem => (
                            <button
                              key={gem.name}
                              onClick={() => setConfig({ ...config, gemstone: gem.name })}
                              className={cn(
                                "p-6 border flex flex-col items-center text-center transition-all",
                                config.gemstone === gem.name ? "border-gold bg-beige" : "border-gray-100 hover:border-gold"
                              )}
                            >
                              <div className="w-12 h-12 rotate-45 mb-4 shadow-md" style={{ backgroundColor: gem.color }} />
                              <span className="text-sm font-medium mb-2">{gem.name}</span>
                              <span className="text-xs font-bold text-gold">+${gem.price}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 3: Style */}
                    {currentStep === 3 && (
                      <div>
                        <h2 className="text-3xl font-serif mb-8">Define your style</h2>
                        <div className="space-y-4">
                          {STYLES.map(style => (
                            <button
                              key={style.name}
                              onClick={() => setConfig({ ...config, style: style.name })}
                              className={cn(
                                "w-full p-6 border text-left transition-all",
                                config.style === style.name ? "border-gold bg-beige" : "border-gray-100 hover:border-gold"
                              )}
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-bold uppercase tracking-widest">{style.name}</span>
                                <span className="text-xs font-bold text-gold">+${style.price}</span>
                              </div>
                              <p className="text-xs text-gray-500">{style.description}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 4: Personalization */}
                    {currentStep === 4 && (
                      <div>
                        <h2 className="text-3xl font-serif mb-8">Add a personal touch</h2>
                        <p className="text-gray-500 mb-8">Make it truly theirs with a custom engraving. Names, dates, or a secret message.</p>
                        <div className="space-y-6">
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-3">Engraving Text (Max 20 chars)</label>
                            <input 
                              type="text"
                              maxLength={20}
                              value={config.engraving}
                              onChange={(e) => setConfig({ ...config, engraving: e.target.value })}
                              placeholder="e.g. Forever Yours"
                              className="w-full bg-beige border-none px-6 py-5 text-sm focus:ring-1 focus:ring-gold outline-none"
                            />
                          </div>
                          <div className="p-6 bg-beige border border-dashed border-gray-300 rounded-sm text-center">
                            <Upload size={24} className="mx-auto text-gray-400 mb-4" />
                            <p className="text-xs font-bold uppercase tracking-widest mb-2">Upload Reference Image</p>
                            <p className="text-[10px] text-gray-400">Have a specific design in mind? Upload a sketch or photo.</p>
                            <input type="file" className="hidden" id="file-upload" />
                            <label htmlFor="file-upload" className="mt-4 inline-block text-[10px] uppercase tracking-widest font-bold text-gold cursor-pointer">Choose File</label>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 5: Size */}
                    {currentStep === 5 && (
                      <div>
                        <h2 className="text-3xl font-serif mb-8">Find your perfect fit</h2>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                          {['5', '6', '7', '8', '9', '10'].map(size => (
                            <button
                              key={size}
                              onClick={() => setConfig({ ...config, size })}
                              className={cn(
                                "aspect-square border flex items-center justify-center text-sm font-bold transition-all",
                                config.size === size ? "border-gold bg-gold text-white" : "border-gray-100 hover:border-gold"
                              )}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                        <button className="mt-8 text-[10px] uppercase tracking-widest font-bold text-gold border-b border-gold">Size Guide</button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Buttons */}
              <div className="mt-12 flex items-center justify-between pt-8 border-t border-gray-100">
                <button 
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className={cn(
                    "flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold transition-opacity",
                    currentStep === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
                  )}
                >
                  <ChevronLeft size={16} />
                  <span>Back</span>
                </button>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => {
                      setIsSaved(true);
                      setTimeout(() => setIsSaved(false), 2000);
                    }}
                    className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-ink transition-colors"
                  >
                    <Save size={16} />
                    <span>{isSaved ? 'Saved!' : 'Save Design'}</span>
                  </button>
                  
                  {currentStep < STEPS.length - 1 ? (
                    <button 
                      onClick={handleNext}
                      className="bg-ink text-white px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all flex items-center space-x-2"
                    >
                      <span>Next Step</span>
                      <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button 
                      onClick={handleAddToCart}
                      className="bg-gold text-white px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-ink transition-all flex items-center space-x-2"
                    >
                      <ShoppingBag size={16} />
                      <span>Add to Bag</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Process Explanation */}
      <section className="bg-beige py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">How It Works</h2>
            <p className="text-gray-500">From your imagination to your doorstep in four simple steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { title: 'Design', desc: 'Use our builder to create your perfect piece.' },
              { title: 'Confirm', desc: 'Review details with our master jewelers.' },
              { title: 'Craft', desc: 'We handcraft your piece in 5–10 days.' },
              { title: 'Deliver', desc: 'Insured global shipping to your door.' },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gold font-serif text-xl shadow-sm">
                  {i + 1}
                </div>
                <h3 className="text-xs uppercase tracking-widest font-bold mb-3">{step.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Consultation Option */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="bg-ink text-white p-12 md:p-20 flex flex-col md:flex-row items-center justify-between rounded-sm">
          <div className="max-w-xl mb-10 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-serif mb-6">Need Expert Guidance?</h2>
            <p className="text-gray-400 mb-8">Our master designers are available for a private consultation to help you refine your vision and choose the perfect materials.</p>
            <button className="flex items-center space-x-3 text-gold hover:text-white transition-colors text-xs uppercase tracking-widest font-bold">
              <MessageCircle size={20} />
              <span>Talk to a Designer</span>
            </button>
          </div>
          <div className="flex -space-x-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-20 h-20 rounded-full border-4 border-ink overflow-hidden">
                <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Designer" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Social Proof */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Custom Success Stories</h2>
          <div className="flex justify-center space-x-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative h-[500px] overflow-hidden rounded-sm">
            <img src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1000" alt="Engagement" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 text-white">
              <p className="text-lg font-serif italic mb-4">"I wanted to design something that captured our 10 years together. Aurelia made the process so personal and the result was breathtaking."</p>
              <p className="text-xs uppercase tracking-widest font-bold">— David & Elena</p>
            </div>
          </div>
          <div className="group relative h-[500px] overflow-hidden rounded-sm">
            <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1000" alt="Anniversary" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 text-white">
              <p className="text-lg font-serif italic mb-4">"A gift for my mother that she will pass down for generations. The craftsmanship is truly world-class."</p>
              <p className="text-xs uppercase tracking-widest font-bold">— Sophia L.</p>
            </div>
          </div>
        </div>
      </section>

      {/* J. Emotional Storytelling Footer */}
      <section className="py-24 bg-beige text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-serif mb-6 italic">"More than jewelry — it’s a memory."</h2>
          <p className="text-gray-500 mb-10">Start your journey today and create a piece that will be cherished for generations to come.</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center space-x-3 mx-auto text-xs uppercase tracking-widest font-bold hover:text-gold transition-colors"
          >
            <span>Back to Top</span>
            <ArrowRight size={14} className="-rotate-90 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* L. Sticky CTA on Mobile */}
      <div className="fixed bottom-0 left-0 w-full bg-white p-4 border-t border-gray-100 lg:hidden z-50 flex space-x-4">
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Total Estimate</span>
          <span className="text-lg font-serif font-bold text-gold">${config.price}</span>
        </div>
        <button 
          onClick={handleAddToCart}
          className="bg-ink text-white px-8 h-14 text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2"
        >
          <ShoppingBag size={18} />
          <span>Add to Bag</span>
        </button>
      </div>
    </main>
  );
};
