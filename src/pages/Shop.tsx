import { useState, useMemo } from 'react';
import { PRODUCTS, CATS } from '../data';
import { useAppContext } from '../AppContext';
import { motion } from 'motion/react';
import { Search, Heart, ShoppingBag, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { playSoftClick } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';
import Fuse from 'fuse.js';

export function Shop({ onNavigate }: { onNavigate: (page: string, params?: any) => void }) {
  const { mode, setMode, rate, wishlist, cart } = useAppContext();
  const [activeCat, setActiveCat] = useState("Todos");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sort, setSort] = useState('rec');
  const [view, setView] = useState<'grid'|'list'>('grid');
  
  const cartTotalInfo = (Object.values(cart) as any[]).reduce((acc, item) => acc + item.qty, 0);

  const fuse = useMemo(() => new Fuse(PRODUCTS, { keys: ['name', 'cat', 'desc'] }), []);
  
  const filtered = useMemo(() => {
    let result = search ? fuse.search(search).map(r => r.item) : PRODUCTS;
    
    if (activeCat !== "Todos") result = result.filter((p:any) => p.cat === activeCat);
    
    result = [...result].sort((a:any, b:any) => {
      const getPrice = (p:any) => mode === 'mayor' ? p.mayor : p.detal;
      if (sort === 'asc') return getPrice(a) - getPrice(b);
      if (sort === 'desc') return getPrice(b) - getPrice(a);
      if (sort === 'news') return a.badge === 'New' ? -1 : 1;
      if (sort === 'best') return b.sold - a.sold;
      return 0; // rec
    });
    return result;
  }, [search, activeCat, sort, mode, fuse]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="flex flex-col h-full bg-[#ffffff]"
    >
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100 shrink-0">
        <div className="font-serif text-3xl tracking-tighter cursor-pointer select-none" onClick={() => onNavigate('splash')}>
          <span className="italic">OR</span><span className="italic text-[#b8986a]">À</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-1" onClick={() => onNavigate('wishlist')}>
            <Heart size={20} strokeWidth={1.5} />
            {wishlist.size > 0 && <span className="absolute -top-1 -right-1 bg-[#b8986a] text-white w-4 h-4 rounded-full text-[9px] flex items-center justify-center">{wishlist.size}</span>}
          </button>
          <button className="relative p-1" onClick={() => onNavigate('cart')}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartTotalInfo > 0 && <span className="absolute -top-1 -right-1 bg-[#b8986a] text-white w-4 h-4 rounded-full text-[9px] flex items-center justify-center">{cartTotalInfo}</span>}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-100 shrink-0">
        <div className="flex border border-gray-200">
          <button 
            className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${mode === 'detal' ? 'bg-[#0d0d0b] text-white' : 'text-gray-500 bg-white'}`}
            onClick={() => setMode('detal')}
          >
            Detal
          </button>
          <button 
            className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${mode === 'mayor' ? 'bg-[#0d0d0b] text-white' : 'text-gray-500 bg-white'}`}
            onClick={() => setMode('mayor')}
          >
            Mayor
          </button>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          <div className="w-1.5 h-1.5 rounded-full bg-[#b8986a] animate-pulse" />
          BCV {rate.toFixed(2)}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-20">
        <div className="flex px-6 py-4 gap-6 overflow-x-auto hide-scrollbar border-b border-gray-100 bg-white">
          {CATS.map(c => (
            <button 
              key={c}
              onClick={() => setActiveCat(c)}
              className={`shrink-0 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors ${activeCat === c ? 'text-[#0d0d0b] border-b border-[#0d0d0b]' : 'text-gray-400 hover:text-[#b8986a]'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-white px-6 py-6 pb-2 relative mb-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" strokeWidth={1.5} />
              <input 
                type="text" 
                placeholder="Buscar prendas..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-transparent rounded-sm text-sm outline-none focus:bg-white focus:border-stone-950 transition-colors"
              />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className={`p-3 border rounded-sm transition-colors ${showFilters ? 'bg-black text-white border-black' : 'bg-gray-50 border-transparent text-black'}`}>
              <SlidersHorizontal size={18} strokeWidth={1.5} />
            </button>
            <div className="flex border border-gray-200 rounded-sm">
               <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-gray-100' : 'bg-white'}`}><List size={18} strokeWidth={1.5} className="text-gray-600" /></button>
               <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-gray-100' : 'bg-white'}`}><LayoutGrid size={18} strokeWidth={1.5} className="text-gray-600" /></button>
            </div>
          </div>
          
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="overflow-hidden mb-4 border-t border-gray-100 pt-4">
              <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2">Ordenar Por</div>
              <select value={sort} onChange={e => setSort(e.target.value)} className="w-full p-3 bg-white border border-gray-200 text-xs mb-4 outline-none">
                 <option value="rec">Recomendado</option>
                 <option value="news">Más Nuevos</option>
                 <option value="best">Más Vendidos</option>
                 <option value="asc">Menor Precio</option>
                 <option value="desc">Mayor Precio</option>
              </select>
            </motion.div>
          )}
        </div>

        <div className="px-6 mb-6 mt-4 flex items-center justify-between">
          <h2 className="font-serif italic text-4xl">{activeCat === "Todos" ? "Para ti" : activeCat}</h2>
          <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{filtered.length} prendas</span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 px-6 text-center text-gray-500 text-sm">
            <p className="mb-2">Aún no tenemos algo así en ORÀ —</p>
            <p className="text-xs">pero podría cambiar pronto.</p>
          </div>
        ) : (
          <div className={`grid ${view === 'grid' ? 'grid-cols-2' : 'grid-cols-1'} bg-white border-t border-l border-gray-100`}>
            {filtered.map(p => (
              <div key={p.id as any} className={view === 'list' ? 'flex border-b border-gray-100 p-4' : ''}>
                {view === 'list' ? (
                   <div className="flex gap-4 w-full cursor-pointer" onClick={() => { playSoftClick(); onNavigate('detail', { id: p.id }); }}>
                     <div className="w-24 h-32 bg-gray-50 flex items-center justify-center text-5xl shrink-0">{p.emoji}</div>
                     <div className="flex-1 flex flex-col justify-center">
                       <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">{p.brand}</div>
                       <div className="text-sm font-bold uppercase tracking-widest mb-2">{p.name}</div>
                       <div className="text-xl font-serif mb-2">${(mode === 'mayor' ? p.mayor : p.detal).toFixed(2)}</div>
                       <div className="text-[10px] text-gray-500 uppercase">{p.sold} vendidos</div>
                     </div>
                   </div>
                ) : (
                  <ProductCard product={p} onOpen={() => {
                    playSoftClick();
                    onNavigate('detail', { id: p.id });
                  }} />
                )}
              </div>
            ))}
          </div>
        )}
        <Footer />
      </div>
    </motion.div>
  );
}
