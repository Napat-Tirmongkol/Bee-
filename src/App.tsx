/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Search, ShoppingBag, User, Heart, Menu, X, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
  isPromo?: boolean;
}

const MOCK_PRODUCTS: Product[] = [
  // Promotional Products
  { 
    id: 101, 
    title: "Glow Serum", 
    price: 45, 
    category: "Beauty", 
    image: "https://images.unsplash.com/photo-1570172619384-210fa1de8bd8?auto=format&fit=crop&q=80&w=800",
    description: "My favorite serum for a natural honey-like glow. I use it every morning!",
    isPromo: true
  },
  { 
    id: 102, 
    title: "Travel Tech Pouch", 
    price: 32, 
    category: "Travel", 
    image: "https://images.unsplash.com/photo-1521330784833-ce9a10df3f90?auto=format&fit=crop&q=80&w=800",
    description: "Essential for my lifestyle. Keeps all my cables organized on the go.",
    isPromo: true
  },
  // Beauty Category
  { 
    id: 1, 
    title: "Honey Lip Mask", 
    price: 18, 
    category: "Beauty", 
    image: "https://images.unsplash.com/photo-1599840847175-411859bc851e?auto=format&fit=crop&q=80&w=800",
    description: "Deeply hydrating lip mask. A must-have in my beauty routine."
  },
  { 
    id: 5, 
    title: "Rose Water Mist", 
    price: 22, 
    category: "Beauty", 
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=800",
    description: "Refreshing and calming mist for any time of the day."
  },
  // Lifestyle Category
  { 
    id: 2, 
    title: "Journal & Pen Set", 
    price: 28, 
    category: "Lifestyle", 
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800",
    description: "Perfect for jotting down my daily thoughts and recommendations."
  },
  { 
    id: 8, 
    title: "Reusable Coffee Cup", 
    price: 25, 
    category: "Lifestyle", 
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    description: "Eco-friendly and stylish. I take it everywhere."
  },
  // Home Category
  { 
    id: 3, 
    title: "Linen Throw Blanket", 
    price: 65, 
    category: "Home", 
    image: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&q=80&w=800",
    description: "Cozy essentials for a comfortable home lifestyle."
  },
  { 
    id: 9, 
    title: "Ceramic Vase", 
    price: 40, 
    category: "Home", 
    image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=800",
    description: "Minimalist decor that fits perfectly in any room."
  },
  // Travel Category
  { 
    id: 4, 
    title: "Compact Travel Pillow", 
    price: 35, 
    category: "Travel", 
    image: "https://images.unsplash.com/photo-1520116468816-95b69f847357?auto=format&fit=crop&q=80&w=800",
    description: "My secret to sleeping well on long flights."
  },
  { 
    id: 10, 
    title: "Passport Holder", 
    price: 20, 
    category: "Travel", 
    image: "https://images.unsplash.com/photo-1544333323-c242b4466fd5?auto=format&fit=crop&q=80&w=800",
    description: "Keeping my travel essentials safe and stylish."
  },
];

const BeeIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Wings */}
    <g opacity="0.7">
      <ellipse cx="35" cy="40" rx="18" ry="12" fill="#E0F2FE" />
      <ellipse cx="65" cy="40" rx="18" ry="12" fill="#E0F2FE" />
    </g>
    {/* Body */}
    <rect x="30" y="45" width="40" height="35" rx="20" fill="currentColor" />
    {/* Stripes */}
    <rect x="30" y="55" width="40" height="6" fill="#111" opacity="0.2" />
    <rect x="30" y="65" width="40" height="6" fill="#111" opacity="0.2" />
    {/* Antennae */}
    <path d="M40 45 L35 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M60 45 L65 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="35" cy="35" r="2.5" fill="currentColor" />
    <circle cx="65" cy="35" r="2.5" fill="currentColor" />
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-beige/95 backdrop-blur-md border-b border-honey/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center py-6 space-y-4">
          <div className="w-full max-w-5xl relative group">
            <div className="absolute inset-y-0 left-0 pl-8 flex items-center pointer-events-none">
              <Search className="h-7 w-7 text-honey group-focus-within:text-zinc-900 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search the hive for treasures..."
              className="block w-full pl-18 pr-8 py-6 bg-white border-2 border-honey/30 rounded-full text-xl placeholder-zinc-400 focus:outline-none focus:ring-4 focus:ring-honey/20 focus:border-honey shadow-2xl transition-all"
              id="main-search"
            />
            <div className="absolute right-8 top-1/2 -translate-y-1/2">
               <motion.div
                animate={{ 
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ repeat: Infinity, duration: 3 }}
               >
                <BeeIcon className="w-12 h-12 text-honey" />
               </motion.div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <button 
              className="lg:hidden p-2 -ml-2 text-zinc-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              id="mobile-menu-toggle"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
            <div className="flex-shrink-0 flex items-center space-x-3">
              <BeeIcon className="w-12 h-12 text-honey" />
              <span className="text-4xl font-black tracking-tight text-zinc-900">Bee</span>
            </div>
            <nav className="hidden lg:ml-16 lg:flex lg:space-x-12">
              {['Home', 'Shop', 'Our Store', 'Contact Us'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-honey transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-8">
            <button className="p-2 text-zinc-600 hover:text-honey transition-colors hidden sm:block" id="user-profile">
              <User size={28} />
            </button>
            <button className="p-2 text-zinc-600 hover:text-honey transition-colors hidden sm:block" id="wishlist">
              <Heart size={28} />
            </button>
            <button className="p-2 text-zinc-600 hover:text-honey transition-colors relative" id="cart">
              <ShoppingBag size={28} />
              <span className="absolute -top-1 -right-1 block h-6 w-6 rounded-full bg-honey text-[12px] font-bold text-zinc-900 flex items-center justify-center border-2 border-beige">
                3
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-beige border-t border-honey/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {['Home', 'Shop', 'Our Store', 'Contact Us'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="block px-4 py-4 text-xl font-bold text-zinc-700 hover:text-honey hover:bg-honey/5 rounded-2xl transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const PromoCarousel = ({ products }: { products: Product[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group mb-20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-black text-zinc-900 flex items-center">
          <Sparkles className="text-honey mr-2" />
          Recommended for You
        </h3>
        <div className="flex space-x-2">
          <button onClick={() => scroll('left')} className="p-2 rounded-full bg-white border border-honey/20 hover:bg-honey hover:text-white transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button onClick={() => scroll('right')} className="p-2 rounded-full bg-white border border-honey/20 hover:bg-honey hover:text-white transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-6 pb-4"
      >
        {products.map((product) => (
          <div key={product.id} className="min-w-full md:min-w-[80%] lg:min-w-[60%] snap-center">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-honey/10 flex flex-col md:flex-row h-[400px]">
              <div className="w-full md:w-1/2 h-full">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-6">
                <span className="text-xs font-black uppercase tracking-widest text-honey">Special Promotion</span>
                <h4 className="text-3xl font-black text-zinc-900 leading-tight">{product.title}</h4>
                <p className="text-zinc-500 text-sm line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between pt-4">
                  <span className="text-2xl font-black text-honey">${product.price}.00</span>
                  <button className="bg-zinc-900 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-honey hover:text-zinc-900 transition-all">
                    Claim Offer
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[2rem] p-6 shadow-lg border border-honey/5 hover:shadow-2xl transition-all group"
      id={`product-${product.id}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl mb-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-zinc-400 hover:text-honey transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-black uppercase tracking-widest text-honey bg-honey/10 px-2 py-1 rounded-md">
            {product.category}
          </span>
          <span className="text-lg font-black text-honey">${product.price}.00</span>
        </div>
        <h3 className="text-xl font-black text-zinc-900 group-hover:text-honey transition-colors line-clamp-1">
          {product.title}
        </h3>
        <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <button className="w-full mt-4 bg-zinc-50 text-zinc-900 py-3 rounded-xl font-bold text-sm hover:bg-honey hover:text-zinc-900 transition-all flex items-center justify-center group/btn">
          Add to Hive
          <ArrowRight size={16} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
};

const CategorySection: React.FC<{ title: string, products: Product[] }> = ({ title, products }) => (
  <section className="mb-20">
    <div className="flex items-center justify-between mb-8">
      <h2 className="text-3xl font-black text-zinc-900 tracking-tight">{title}</h2>
      <a href="#" className="text-sm font-bold text-honey hover:underline uppercase tracking-widest">See All</a>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </section>
);

export default function App() {
  const promoProducts = MOCK_PRODUCTS.filter(p => p.isPromo);
  const categories = Array.from(new Set(MOCK_PRODUCTS.filter(p => !p.isPromo).map(p => p.category)));

  return (
    <div className="min-h-screen flex flex-col bg-beige selection:bg-honey selection:text-zinc-900 relative">
      {/* Background Flying Bees */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              scale: 0.5 + Math.random() * 0.5,
              rotate: Math.random() * 360
            }}
            animate={{ 
              x: [
                Math.random() * 100 + "%", 
                Math.random() * 100 + "%", 
                Math.random() * 100 + "%"
              ],
              y: [
                Math.random() * 100 + "%", 
                Math.random() * 100 + "%", 
                Math.random() * 100 + "%"
              ],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 20 + Math.random() * 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute"
          >
            <BeeIcon className="w-12 h-12 text-[#fef3c7]" />
          </motion.div>
        ))}
      </div>

      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Home Section (Story) */}
        <section id="home" className="text-center mb-20 relative overflow-hidden py-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <BeeIcon className="w-24 h-24 mx-auto text-honey" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 mb-6"
          >
            Bee Recommend.
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-600 max-w-3xl mx-auto font-medium space-y-6"
          >
            <p>
              Hi! This is all I love and want to recommend to you guys! 
              All these things I already use myself and truly believe in.
            </p>
            <p className="text-lg text-zinc-500 italic">
              "I've always been passionate about finding products that actually work and make life a bit sweeter. 
              From beauty essentials to travel must-haves, this is my personal collection of favorites."
            </p>
          </motion.div>
        </section>

        {/* Promotional Carousel */}
        <div id="recommend">
          <PromoCarousel products={promoProducts} />
        </div>

        {/* Shop Section (Categories) */}
        <div id="shop">
          {categories.map((cat) => (
            <CategorySection 
              key={cat} 
              title={cat} 
              products={MOCK_PRODUCTS.filter(p => p.category === cat && !p.isPromo)} 
            />
          ))}
        </div>

        {/* Our Store Section */}
        <section id="our-store" className="mb-20 py-20 border-t border-honey/10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-zinc-900 mb-4">Our Store</h2>
            <p className="text-zinc-500 max-w-xl mx-auto">Find us on your favorite platforms for easy shopping and exclusive deals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <a href="https://shopee.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-8 bg-white rounded-3xl shadow-lg border border-honey/10 hover:border-honey transition-all group">
              <span className="text-2xl font-black text-zinc-900">Shopee</span>
              <ArrowRight className="text-honey group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="https://line.me" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-8 bg-white rounded-3xl shadow-lg border border-honey/10 hover:border-honey transition-all group">
              <span className="text-2xl font-black text-zinc-900">Line Shop</span>
              <ArrowRight className="text-honey group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact-us" className="mb-20 py-20 border-t border-honey/10 bg-honey/5 rounded-[3rem] px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-zinc-900 mb-4">Contact Us</h2>
            <p className="text-zinc-500 max-w-xl mx-auto">Have questions? Reach out to us anytime through these channels.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { name: 'Line', color: 'bg-[#06C755]' },
              { name: 'Instagram', color: 'bg-[#E4405F]' },
              { name: 'Shopee', color: 'bg-[#EE4D2D]' },
              { name: 'Delivery', color: 'bg-zinc-900' }
            ].map((platform) => (
              <a key={platform.name} href="#" className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all group">
                <div className={`w-12 h-12 rounded-full ${platform.color} mb-4 flex items-center justify-center text-white font-bold`}>
                  {platform.name[0]}
                </div>
                <span className="font-bold text-zinc-900">{platform.name}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-beige py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <BeeIcon className="w-12 h-12 text-honey" />
                <span className="text-3xl font-black tracking-tight">Bee</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                Hi! This is all I love and want to recommend to you guys! 
                All these things I already use myself.
              </p>
            </div>
            <div>
              <h4 className="text-honey font-bold uppercase tracking-widest mb-8">The Hive</h4>
              <ul className="space-y-4 text-zinc-300 font-medium">
                <li><a href="#" className="hover:text-honey transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-honey transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-honey transition-colors">Bee Conservation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-honey font-bold uppercase tracking-widest mb-8">Shop</h4>
              <ul className="space-y-4 text-zinc-300 font-medium">
                <li><a href="#" className="hover:text-honey transition-colors">All Products</a></li>
                <li><a href="#" className="hover:text-honey transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-honey transition-colors">Wholesale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-honey font-bold uppercase tracking-widest mb-8">Join the Buzz</h4>
              <div className="flex flex-col space-y-4">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-zinc-800 border-0 rounded-2xl px-6 py-4 text-beige focus:ring-2 focus:ring-honey"
                />
                <button className="bg-honey text-zinc-900 font-bold py-4 rounded-2xl hover:bg-white transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-zinc-500 font-medium">© 2026 Bee Essentials. Handcrafted with love.</p>
            <div className="flex space-x-8">
              {['Instagram', 'Twitter', 'TikTok'].map((social) => (
                <a key={social} href="#" className="text-zinc-500 hover:text-honey transition-colors font-bold uppercase tracking-widest text-xs">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
