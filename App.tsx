import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider } from './AppContext';
import { Shop } from './pages/Shop';
import { Detail } from './pages/Detail';
import { CartSheet } from './components/CartSheet';
import { Toast } from './components/Toast';
import { Cursor } from './components/Cursor';
import { PRODUCTS } from './data';
import { Heart, ArrowLeft, Loader2 } from 'lucide-react';
import { useAppContext } from './AppContext';
import { ProductCard } from './components/ProductCard';
import { generateFavicon } from './lib/utils';

export default function AppWrapper() {
  return (
    <AppProvider>
      <Cursor />
      <App />
      <Toast />
    </AppProvider>
  );
}

function App() {
  const { cart } = useAppContext();
  const [page, setPage] = useState('splash');
  const [params, setParams] = useState<any>({});
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateFavicon();
    // Initial elegant loader
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const navigate = (p: string, args?: any) => {
    if (p === 'cart') {
      setShowCart(true);
      return;
    }
    setPage(p);
    setParams(args || {});
  };

  return (
    <div className="w-full max-w-[430px] mx-auto h-[100dvh] bg-[#0d0d0b] relative overflow-hidden text-[#0d0d0b] shadow-2xl">
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div 
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#0d0d0b] flex items-center justify-center z-[100]"
          >
            <div className="font-serif text-4xl tracking-widest text-[#ffffff] font-light loader-accent">
              OR<span className="logo-accent">À</span>
            </div>
          </motion.div>
        )}

        {!loading && page === 'splash' && (
          <motion.div 
            key="splash"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 bg-[#0d0d0b] flex flex-col items-center justify-between py-24 px-6 text-center z-10"
            onClick={() => navigate('shop')}
          >
            <div className="w-full flex justify-center mt-12">
              {Object.keys(cart).length > 0 && (
                <div className="bg-[#b8986a] text-white px-6 py-3 text-[10px] uppercase tracking-widest animate-bounce rounded-full truncate whitespace-nowrap shadow-xl">
                  Tienes {Object.values(cart).reduce((a: any, b: any) => a + b.qty, 0)} prenda(s) esperándote 👀
                </div>
              )}
            </div>
            <div>
               <div className="font-serif text-6xl tracking-widest text-[#ffffff] font-light mb-4">
                 OR<span className="logo-accent">À</span>
               </div>
               <div className="text-[10px] uppercase tracking-[0.3em] text-white/50">Moda que te encuentra</div>
               <div className="w-[1px] h-20 bg-gradient-to-b from-[#b8986a] to-transparent mx-auto mt-12 opacity-50" />
            </div>
            
            <div className="flex flex-col items-center gap-6">
              <button className="px-12 py-4 border border-white/20 text-white text-[11px] uppercase tracking-widest hover:bg-white/10 transition-colors rounded-sm">
                Explorar Colección
              </button>
              <span className="text-[9px] uppercase tracking-widest text-white/30 animate-pulse">
                o toca para entrar
              </span>
            </div>
          </motion.div>
        )}

        {!loading && page === 'shop' && (
          <motion.div key="shop" className="absolute inset-0 z-10">
            <Shop onNavigate={navigate} />
          </motion.div>
        )}

        {!loading && page === 'detail' && (
          <motion.div key="detail" className="absolute inset-0 z-20">
            <Detail id={params.id} onNavigate={navigate} />
          </motion.div>
        )}

        {!loading && page === 'wishlist' && (
          <motion.div key="wishlist" className="absolute inset-0 z-20 bg-[#f9f9f9] flex flex-col">
            <WishlistPage onNavigate={navigate} />
          </motion.div>
        )}

        {!loading && page === 'confirm' && (
          <motion.div 
            key="confirm" 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 bg-[#f9f9f9] dark:bg-[#0d0d0b] flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="w-24 h-24 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-4xl mb-8">
              🎉
            </div>
            <h2 className="font-serif text-3xl mb-2 dark:text-white">¡Pedido Listo!</h2>
            <p className="text-sm text-gray-500 mb-2 max-w-[250px]">
              Serás redirigido a WhatsApp para finalizar la compra de forma segura.
            </p>
            {params?.orderId && (
              <p className="text-sm font-bold text-stone-950 dark:text-white mb-8">
                Orden: {params.orderId}
              </p>
            )}
            <button 
              onClick={() => navigate('shop')}
              className="px-8 py-3 bg-stone-950 dark:bg-white text-white dark:text-black text-xs uppercase tracking-widest rounded-sm"
            >
               Volver a la tienda
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {showCart && <CartSheet onClose={() => setShowCart(false)} onNavigate={navigate} />}
    </div>
  );
}

function WishlistPage({ onNavigate }: { onNavigate: (page: string, params?: any) => void }) {
  const { wishlist } = useAppContext();
  const items = Array.from(wishlist).map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100 shrink-0">
        <button onClick={() => onNavigate('shop')} className="p-1">
          <ArrowLeft size={20} strokeWidth={1.5} className="text-gray-500" />
        </button>
        <div className="font-serif text-xl tracking-wide">Favoritos</div>
        <div className="w-6" />
      </div>
      
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {items.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-gray-400 px-6 text-center">
            <Heart size={48} strokeWidth={1} className="mb-6 opacity-30" />
            <p className="text-sm mb-2">Aún no tienes favoritos</p>
            <p className="text-[11px]">Toca el corazón en cualquier prenda para guardarla aquí.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-[1px] bg-gray-200">
            {items.map(p => p && (
              <ProductCard key={p.id as any} product={p} onOpen={() => onNavigate('detail', { id: p.id })} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
