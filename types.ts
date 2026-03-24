export interface CustomConfig {
  type: 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings';
  material: string;
  gemstone: string;
  style: string;
  engraving: string;
  size: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings';
  image: string;
  hoverImage: string;
  description: string;
  rating: number;
  reviews: number;
  isBestSeller?: boolean;
  isLimited?: boolean;
  isCustom?: boolean;
  customConfig?: CustomConfig;
  variants?: {
    material: string[];
    size?: string[];
  };
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eternal Gold Band',
    price: 850,
    category: 'Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=800',
    description: 'A timeless 18k solid gold band, handcrafted to perfection for a lifetime of elegance.',
    rating: 4.9,
    reviews: 124,
    isBestSeller: true,
    variants: {
      material: ['18k Yellow Gold', '18k White Gold', 'Rose Gold'],
      size: ['5', '6', '7', '8', '9']
    }
  },
  {
    id: '2',
    name: 'Celestial Diamond Necklace',
    price: 1200,
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1611085583191-a3b13b24424a?auto=format&fit=crop&q=80&w=800',
    description: 'A delicate chain featuring a brilliant-cut diamond that captures the light of a thousand stars.',
    rating: 5.0,
    reviews: 89,
    isBestSeller: true,
    variants: {
      material: ['14k Gold', 'Sterling Silver']
    }
  },
  {
    id: '3',
    name: 'Luna Pearl Earrings',
    price: 450,
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1630019051930-47382db9550e?auto=format&fit=crop&q=80&w=800',
    description: 'Freshwater pearls suspended from elegant gold hoops, blending classic charm with modern style.',
    rating: 4.8,
    reviews: 56,
    variants: {
      material: ['Yellow Gold', 'Silver']
    }
  },
  {
    id: '4',
    name: 'Serenity Link Bracelet',
    price: 680,
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
    hoverImage: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800',
    description: 'Bold yet refined, this link bracelet is the perfect statement piece for any occasion.',
    rating: 4.7,
    reviews: 42,
    isLimited: true,
    variants: {
      material: ['18k Gold', 'Platinum']
    }
  }
];
