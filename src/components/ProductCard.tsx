import React from 'react';
import { Product } from '../data';
import { useAppContext } from '../AppContext';
import { Heart } from 'lucide-react';
import { playSoftClick, flyEmoji } from '../lib/utils';
import { trackEvent } from '../lib/analytics';
import { motion } from 'motion/react';

export function ProductCard({ product, onOpen, key }: { product: Product, onOpen: () => void, key?: any }) {
  const { mode, rate, wishlist, addToCart, triggerToast } = useAppContext();
  const price = mode === 'mayor' ? product.mayor : product.detal;
  const isWished = wishlist.has(product.id);
  
  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSoftClick();
    if (navigator.vibrate) navigator.vibrate(30);
    addToCart(product, product.sizes[0], product.colors[0].n, 1);
    flyEmoji(product.emoji, e);
    triggerToast(`${product.emoji} Añadido a tu carrito`);
    trackEvent('add_to_cart', { product_id: product.id, product_name: product.name, price });
  };

  const handleWish = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSoftClick();
    const { toggleWish } = useAppContext();
    toggleWish(product.id);
  };

  const refPrice = price * 1.35;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-[#0d0d0b] relative cursor-pointer group flex flex-col items-center p-6 border-b border-r border-gray-100 dark:border-zinc-800"
      onClick={onOpen}
    >
      <div className="relative w-full aspect-[3/4] bg-gray-50 dark:bg-zinc-900 mb-6 flex items-center justify-center overflow-hidden group-hover:bg-gray-100 dark:group-hover:bg-zinc-800 transition-colors">
        <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold italic absolute top-4 left-4 z-10">[ {product.brand} ]</div>
        <div className="text-7xl transition-transform duration-500 group-hover:scale-105">{product.emoji}</div>
        
        {product.badge && (
          <span className={`absolute bottom-4 left-4 px-2 py-1 text-[9px] uppercase tracking-[0.2em] font-semibold ${
            product.badge === 'New' ? 'bg-[#0d0d0b] dark:bg-white text-white dark:text-black' : 
            'bg-[#b8986a] text-white'
          }`}>
            {product.badge}
          </span>
        )}

        <button 
          onClick={handleWish}
          className="absolute top-4 right-4 text-gray-300 dark:text-zinc-600 hover:text-[#b8986a] dark:hover:text-[#b8986a] transition-colors z-10"
        >
          <Heart size={16} fill={isWished ? '#b8986a' : 'none'} stroke={isWished ? '#b8986a' : 'currentColor'} />
        </button>
      </div>

      <div className="text-center w-full">
        <h4 className="text-[10px] uppercase tracking-widest text-[#0d0d0b] dark:text-white font-bold mb-2 truncate px-2">{product.name}</h4>
        
        <div className="flex flex-col items-center justify-center mt-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] text-gray-400 dark:text-zinc-500 line-through tracking-widest">${refPrice.toFixed(2)}</span>
            <span className="text-[9px] text-[#b8986a] uppercase font-bold tracking-widest px-1 py-0.5 border border-[#b8986a]">-26%</span>
          </div>
          <div className="text-2xl font-light tracking-tighter text-[#0d0d0b] dark:text-white mb-1 font-sans flex items-start gap-0.5 justify-center">
            <span className="text-sm pt-1">$</span>
            <span>{price.toFixed(2).split('.')[0]}</span>
            <span className="text-sm pt-1">.{price.toFixed(2).split('.')[1]}</span>
          </div>
        </div>

        <div className="text-[9px] text-gray-400 dark:text-zinc-500 mt-2 uppercase tracking-widest font-medium">
          {product.sold} VENDIDOS · {product.viewers} VIENDO
        </div>
      </div>

      <button 
        onClick={handleAdd}
        className="mt-6 w-full py-3 border border-black dark:border-white text-[10px] uppercase tracking-[0.3em] font-bold text-black dark:text-white hover:bg-[#b8986a] dark:hover:bg-[#b8986a] hover:border-[#b8986a] dark:hover:border-[#b8986a] hover:text-white transition-all"
      >
        Añadir
      </button>
    </motion.div>
  );
}
