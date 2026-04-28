import React, { useState, useEffect } from 'react';
import { PRODUCTS, REVIEWS } from '../data';
import { useAppContext } from '../AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShoppingBag, Heart, Share2, Ruler, Star, CheckCircle2 } from 'lucide-react';
import { playSoftClick, flyEmoji } from '../lib/utils';
import { trackEvent } from '../lib/analytics';
import { ProductCard } from '../components/ProductCard';

export function Detail({ id, onNavigate }: { id: number, onNavigate: (page: string, params?: any) => void }) {
  const p = PRODUCTS.find((x: any) => x.id === id);
  const { mode, rate, wishlist, toggleWish, addToCart, triggerToast, cart } = useAppContext();
  
  if (!p) return null;

  const [color, setColor] = useState(p.colors[0].n);
  const [size, setSize] = useState(p.sizes[0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSizeModal, setShowSizeModal] = useState(false);
  
  // Real Urgency Timer Mock
  const [urgency, setUrgency] = useState(Math.floor(Math.random() * 5) + 2);

  useEffect(() => {
     const i = setInterval(() => { if (urgency > 1) setUrgency(u => u - 1); }, 45000);
     return () => clearInterval(i);
  }, [urgency]);

  const price = mode === 'mayor' ? p.mayor : p.detal;
  const adjPrice = price + (p.sizePrice?.[size] || 0) + (p.colorPrice?.[color] || 0);
  const isWished = wishlist.has(p.id);
  const sizeStock = p.stock[size] !== undefined ? p.stock[size] : 99;

  const cartTotalInfo = (Object.values(cart) as any[]).reduce((acc, item) => acc + item.qty, 0);
  const crossSell = PRODUCTS.filter((x: any) => x.id !== p.id && x.cat === p.cat).slice(0, 4);
  const productReviews = REVIEWS.filter(r => r.product === p.name || r.name); // Mock picking reviews

  const handleAdd = (e: React.MouseEvent) => {
    if (sizeStock === 0) return;
    playSoftClick();
    if(navigator.vibrate) navigator.vibrate(30);
    addToCart(p, size, color, 1);
    flyEmoji(p.emoji, e);
    triggerToast(`${p.emoji} Añadido · ${size} · ${color}`);
    trackEvent('add_to_cart', { product_id: p.id, size, color, price: adjPrice });
  };

  const handleShare = async () => {
    trackEvent('share_product', { product_id: p.id });
    try {
      if (navigator.share) {
        await navigator.share({ title: p.name, text: `Mira este producto en ORÀ: ${p.name}` });
      } else {
        triggerToast('Enlace copiado al portapapeles');
      }
    } catch (e) {
      console.log('Share canceled or not supported', e);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full bg-white dark:bg-[#0d0d0b] relative"
    >
      <div className="flex items-center justify-between p-4 bg-white dark:bg-[#0d0d0b] border-b border-gray-100 dark:border-zinc-800 shrink-0 sticky top-0 z-10 w-full">
        <button onClick={() => { playSoftClick(); onNavigate('shop'); }} className="p-1 text-[#0d0d0b] dark:text-white">
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <div className="font-serif text-3xl tracking-tighter select-none text-[#0d0d0b] dark:text-white">
          <span className="italic">OR</span><span className="italic text-[#b8986a]">À</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleShare} className="p-1 text-[#0d0d0b] dark:text-white"><Share2 size={18} strokeWidth={1.5}/></button>
          <button className="relative p-1 text-[#0d0d0b] dark:text-white" id="cartIconBtn" onClick={() => onNavigate('cart')}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartTotalInfo > 0 && <span className="absolute -top-1 -right-1 bg-[#b8986a] text-white w-4 h-4 rounded-full text-[9px] flex items-center justify-center">{cartTotalInfo}</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        {/* Full Image Mockup Box */}
        <div className="relative aspect-[3/4] w-full bg-gray-50 dark:bg-[#1a1a1a] flex items-center justify-center overflow-hidden group">
          <div className="absolute inset-0 bg-[#0d0d0b] opacity-0 group-hover:opacity-10 dark:group-hover:opacity-30 transition-opacity"></div>
          
          <div className="absolute top-6 left-6 z-10 space-y-2">
            <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 italic">[ Editorial Image ]</div>
            {sizeStock > 0 && sizeStock <= 5 && (
              <div className="inline-flex items-center gap-1.5 bg-red-600 text-white px-3 py-1 rounded-sm text-[9px] tracking-widest font-bold uppercase animate-pulse">
                ¡Vuelan! Quedan {sizeStock} uds.
              </div>
            )}
          </div>

          <motion.div layoutId={`emoji-${p.id}`} className="text-[140px] drop-shadow-sm select-none z-0">{p.emoji}</motion.div>
          
          <button 
            onClick={() => setIsFullscreen(true)}
            className="absolute bottom-6 right-6 border border-gray-300 dark:border-gray-600 text-black dark:text-white border-dashed bg-white/80 dark:bg-black/80 p-3 text-[9px] uppercase tracking-[0.2em] font-medium opacity-50 hover:opacity-100 transition-opacity"
          >
            Expandir (3 Vistas)
          </button>

          {p.badge && (
            <span className={`absolute top-6 right-6 px-3 py-1.5 text-[9px] uppercase tracking-widest font-bold ${
              p.badge === 'New' ? 'bg-[#0d0d0b] dark:bg-white text-white dark:text-black' : 
              'bg-[#b8986a] text-white'
            }`}>
              {p.badge}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="p-8 border-b border-gray-100 dark:border-zinc-800 bg-white dark:bg-[#0d0d0b]">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold mb-4">{p.brand}</div>
          <h1 className="font-serif italic text-4xl leading-tight mb-4 text-[#0d0d0b] dark:text-white">{p.name}</h1>
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 dark:text-zinc-500 line-through tracking-widest mb-1">${(adjPrice * 1.35).toFixed(2)}</span>
              <div className="font-price text-5xl font-light tracking-tighter text-[#0d0d0b] dark:text-white flex items-start gap-0.5">
                <span className="text-xl pt-2">$</span>
                <span>{adjPrice.toFixed(2).split('.')[0]}</span>
                <span className="text-xl pt-2">.{adjPrice.toFixed(2).split('.')[1]}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8 text-xs text-gray-400 dark:text-zinc-500 uppercase tracking-widest border-t border-gray-100 dark:border-zinc-800 pt-6">
            <span>Ref-{String(p.id).padStart(4, "0")}</span>
            <span className="w-1 h-1 bg-[#b8986a] rounded-full"></span>
            <span className="flex items-center gap-1.5 text-[#b8986a]">
              ★<span className="text-gray-400 dark:text-zinc-400 underline decoration-gray-200">({p.reviews})</span>
            </span>
            <span className="w-1 h-1 bg-gray-200 dark:bg-zinc-700 rounded-full ml-auto"></span>
            <span>{p.viewers} Viendo</span>
          </div>

          {/* Color Details */}
          <div className="mb-8">
            <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Color — <strong className="text-[#0d0d0b] dark:text-white">{color}</strong></div>
            <div className="flex gap-4">
              {p.colors.map((c: any) => (
                <button 
                  key={c.n} 
                  onClick={() => setColor(c.n)}
                  className={`w-10 h-10 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center transition-all ${c.n === color ? 'bg-gray-100 dark:bg-zinc-800 scale-110' : 'bg-transparent'}`}
                >
                   <div className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: c.h }} />
                </button>
              ))}
            </div>
          </div>

          {/* Size Info */}
          <div className="mb-10 p-6 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-100 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-6">
              <div className="text-[10px] uppercase tracking-widest font-bold text-gray-500">
                Talla — <strong className="text-[#0d0d0b] dark:text-white">{size}</strong> 
              </div>
              <button 
                onClick={() => setShowSizeModal(true)}
                className="text-[10px] bg-black dark:bg-white text-white dark:text-black px-3 py-1.5 uppercase tracking-widest font-bold"
              >
                Smart Tool
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {p.sizes.map((s: string) => {
                const st = p.stock[s] !== undefined ? p.stock[s] : 99;
                return (
                  <button 
                    key={s}
                    disabled={st === 0}
                    onClick={() => setSize(s)}
                    className={`flex-1 py-3 text-[11px] font-bold uppercase tracking-widest border transition-colors ${
                      st === 0 ? 'opacity-30 border-dashed bg-transparent cursor-not-allowed text-gray-400' :
                      s === size ? 'bg-[#0d0d0b] dark:bg-white text-white dark:text-black border-[#0d0d0b] dark:border-white' : 'bg-white dark:bg-black text-[#0d0d0b] dark:text-white border-black dark:border-zinc-700'
                    }`}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 text-right text-[10px] uppercase tracking-widest text-gray-400">
              {sizeStock} piezas disponibles
            </div>
          </div>

          <p className="text-sm leading-8 text-gray-600 dark:text-zinc-400 mb-8 font-serif">
            {p.desc}
          </p>

          {/* Attributes */}
          <div className="grid grid-cols-2 gap-y-6 pb-6 border-b border-gray-100 dark:border-zinc-800">
            {Object.entries(p.attrs).map(([key, val]) => (
              <div key={key}>
                <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#b8986a] mb-1">{key}</div>
                <div className="text-xs text-gray-600 dark:text-zinc-400 tracking-wider uppercase">{val as React.ReactNode}</div>
              </div>
            ))}
          </div>

          {/* Reviews Social Proof */}
          <div className="py-12 border-b border-gray-100 dark:border-zinc-800">
             <h3 className="font-serif italic text-2xl mb-8 dark:text-white">Lo que dicen en ORÀ</h3>
             <div className="space-y-8">
                {productReviews.slice(0, 3).map((r, i) => (
                  <div key={i} className="flex gap-4">
                     <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center shrink-0 text-gray-400 dark:text-zinc-500 font-serif">
                       {r.name[0]}
                     </div>
                     <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-bold uppercase tracking-widest dark:text-white">{r.name}</span>
                          <CheckCircle2 size={12} className="text-[#b8986a]" />
                       </div>
                       <div className="flex gap-0.5 mb-2">
                          {[...Array(5)].map((_,j) => <Star key={j} size={10} fill={j < r.stars ? '#b8986a' : 'transparent'} className={j < r.stars ? 'text-[#b8986a]' : 'text-gray-300 dark:text-zinc-700'} />)}
                       </div>
                       <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed">
                         "{r.body}"
                       </p>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {crossSell.length > 0 && (
            <div className="mt-12 mb-6">
              <h3 className="font-serif italic text-2xl mb-6 dark:text-white">También Desearás</h3>
              <div className="grid grid-cols-2 gap-4">
                {crossSell.map((cp: any) => (
                  <div key={cp.id as any} onClick={() => onNavigate('detail', { id: cp.id })} className="cursor-pointer group">
                    <div className="bg-gray-50 dark:bg-zinc-900 aspect-[3/4] flex justify-center items-center text-5xl mb-4 group-hover:bg-gray-100 dark:group-hover:bg-zinc-800 transition-colors">
                      {cp.emoji}
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-[#0d0d0b] dark:text-white truncate">{cp.name}</div>
                      <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-1 uppercase">${(mode==='mayor'?cp.mayor:cp.detal).toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 py-4 px-6 bg-white dark:bg-[#0d0d0b] border-t border-gray-100 dark:border-zinc-800 flex gap-4">
        <button 
          onClick={handleAdd}
          disabled={sizeStock === 0}
          className={`flex-1 py-4 text-[11px] uppercase tracking-[0.3em] font-bold border transition-all ${
            sizeStock === 0 ? 'border-gray-200 text-gray-400 bg-gray-50 dark:bg-zinc-900 border-dashed' : 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black hover:bg-[#b8986a] dark:hover:bg-[#b8986a] hover:border-[#b8986a] text-center'
          }`}
        >
          {sizeStock === 0 ? 'Agotado' : 'Añadir al carrito'}
        </button>
        <button 
          onClick={() => { playSoftClick(); toggleWish(p.id); }}
          className="w-14 items-center justify-center flex border border-gray-200 dark:border-zinc-800 text-[#0d0d0b] dark:text-white hover:border-[#b8986a] transition-colors"
        >
          <Heart size={20} fill={isWished ? '#b8986a' : 'none'} className={isWished ? 'text-[#b8986a]' : ''} strokeWidth={1.5} />
        </button>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
           <motion.div 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 bg-stone-950 z-50 flex items-center justify-center"
           >
             <button onClick={() => setIsFullscreen(false)} className="absolute top-8 right-8 text-white p-2 border border-white/20 text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors">Cerrar</button>
             <div className="flex flex-col items-center gap-12">
               <motion.div layoutId={`emoji-${p.id}`} className="text-[200px] pointer-events-none drop-shadow-2xl">
                 {p.emoji}
               </motion.div>
               <div className="flex gap-4">
                 <div className="w-16 h-16 border border-white/20 flex justify-center items-center text-3xl opacity-50 hover:opacity-100 transition-opacity">{p.emoji}</div>
                 <div className="w-16 h-16 border border-white/20 flex justify-center items-center text-3xl opacity-50 hover:opacity-100 transition-opacity bg-white/5">{p.emoji}</div>
                 <div className="w-16 h-16 border border-white/20 flex justify-center items-center text-3xl opacity-50 hover:opacity-100 transition-opacity bg-white/10">{p.emoji}</div>
               </div>
             </div>
           </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSizeModal && (
          <SizeModal onClose={() => setShowSizeModal(false)} onSelect={(s) => { setSize(s); setShowSizeModal(false); }} />
        )}
      </AnimatePresence>

    </motion.div>
  );
}

function SizeModal({ onClose, onSelect }: { onClose: () => void, onSelect: (s:string) => void }) {
  const [h, setH] = useState("165");
  const [w, setW] = useState("60");
  const [fit, setFit] = useState("Regular");
  const [res, setRes] = useState("");

  const calc = () => {
    if (!h || !w) return;
    const height = parseInt(h);
    const weight = parseInt(w);
    let s = "M";
    if (height < 160 && weight < 55) s = "XS";
    else if (height < 165 && weight < 62) s = "S";
    else if (height > 175 || weight > 75) s = "L";
    if (weight > 85) s = "XL";
    
    if (fit === 'Oversize' && s !== 'XL') {
       const sizes = ["XS", "S", "M", "L", "XL"];
       s = sizes[sizes.indexOf(s)+1] || "XL";
    }
    if (fit === 'Ajustado' && s !== 'XS') {
       const sizes = ["XS", "S", "M", "L", "XL"];
       s = sizes[sizes.indexOf(s)-1] || "XS";
    }
    
    setRes(s);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white dark:bg-[#0d0d0b] z-[60] flex flex-col pt-12 px-8 overflow-y-auto"
    >
        <button onClick={onClose} className="self-end mb-8 border border-gray-200 dark:border-zinc-800 px-4 py-2 text-[10px] uppercase font-bold tracking-widest text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">Volver</button>
        <div className="mb-10">
          <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-black dark:bg-white text-white dark:text-black rounded-sm">Smart Tool</span>
          <h3 className="text-4xl font-serif mt-6 dark:text-white">Encuentra tu t<span className="italic">alla</span> ideal</h3>
          <p className="text-xs text-gray-500 mt-4 leading-6 border-b border-gray-100 dark:border-zinc-800 pb-8">Responde estas medidas. Nuestra IA cruzará los datos con la mordería y silueta de ORÀ para evitar devoluciones.</p>
        </div>

        <div className="space-y-8 mb-10">
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <label className="text-[10px] uppercase font-bold text-[#b8986a] tracking-wider">¿Cuánto mides?</label>
              <span className="font-serif italic text-2xl dark:text-white">{h} cm</span>
            </div>
            <input type="range" className="w-full accent-[#b8986a]" min="140" max="200" value={h} onChange={e=>setH(e.target.value)} />
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <label className="text-[10px] uppercase font-bold text-[#b8986a] tracking-wider">¿Cuánto pesas?</label>
              <span className="font-serif italic text-2xl dark:text-white">{w} kg</span>
            </div>
            <input type="range" className="w-full accent-[#b8986a]" min="40" max="120" value={w} onChange={e=>setW(e.target.value)} />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase font-bold text-[#b8986a] tracking-wider">¿Cómo prefieres el fit?</label>
            <div className="flex gap-2">
              {['Ajustado', 'Regular', 'Oversize'].map(f => (
                <button 
                   key={f}
                   onClick={() => setFit(f)}
                   className={`flex-1 py-4 border text-[10px] uppercase tracking-widest font-bold transition-all ${
                     fit === f ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' : 'border-gray-200 dark:border-zinc-800 text-gray-500'
                   }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {!res ? (
          <button onClick={calc} className="w-full py-5 text-[11px] font-bold uppercase tracking-[0.3em] bg-[#b8986a] border border-[#b8986a] text-white">
             Analizar Silueta
          </button>
        ) : (
          <div className="animate-in fade-in zoom-in duration-500 mb-8 pb-8">
            <div className="bg-white dark:bg-black p-8 border border-gray-200 dark:border-zinc-800 text-center relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white dark:bg-black px-4 text-[10px] uppercase tracking-widest font-bold text-[#b8986a]">Ajuste Perfecto</div>
              <span className="text-7xl font-serif italic text-black dark:text-white my-4 block">{res}</span>
              <button 
                onClick={() => onSelect(res)} 
                className="w-full py-4 text-[11px] uppercase tracking-[0.3em] font-bold bg-black dark:bg-white text-white dark:text-black"
              >
                 Elegir Talla {res}
              </button>
            </div>
          </div>
        )}
    </motion.div>
  );
}
