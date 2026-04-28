import React from 'react';
import { createContext, useContext, useState, useEffect } from 'react';
import { Product } from './data';


export interface CartItem {
  product: Product;
  size: string;
  color: string;
  qty: number;
  price: number;
}

interface AppContextType {
  cart: Record<string, CartItem>;
  addToCart: (p: Product, size: string, color: string, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  wishlist: Set<number>;
  toggleWish: (id: number) => void;
  rate: number;
  mode: 'detal' | 'mayor';
  setMode: (m: 'detal' | 'mayor') => void;
  toast: { msg: string, v: number };
  triggerToast: (msg: string) => void;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [mode, setMode] = useState<'detal' | 'mayor'>('detal');
  const [rate, setRate] = useState<number>(40.20);
  const [toast, setToast] = useState({ msg: '', v: 0 });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem('ora_cart');
      if (c) setCart(JSON.parse(c));
      const w = localStorage.getItem('ora_wish');
      if (w) setWishlist(new Set(JSON.parse(w)));
      const m = localStorage.getItem('ora_mode');
      if (m) setMode(m as any);
      const d = localStorage.getItem('ora_dark');
      if (d === '1') setDarkMode(true);
    } catch(e) {}

    // Fetch BCV
    fetch('https://ve.dolarapi.com/v1/dolares/oficial')
      .then(r => r.json())
      .then(d => setRate(parseFloat(d.promedio)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem('ora_cart', JSON.stringify(cart));
    localStorage.setItem('ora_wish', JSON.stringify(Array.from(wishlist)));
    localStorage.setItem('ora_mode', mode);
    localStorage.setItem('ora_dark', darkMode ? '1' : '0');
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [cart, wishlist, mode, darkMode]);

  const addToCart = (p: Product, size: string, color: string, qty = 1) => {
    setCart(prev => {
      const key = `${p.id}-${size}-${color}`;
      const item = prev[key] || { product: p, size, color, qty: 0, price: 0 };
      item.qty += qty;
      
      let finalPrice = mode === 'mayor' ? p.mayor : p.detal;
      if (p.sizePrice?.[size]) finalPrice += p.sizePrice[size];
      if (p.colorPrice?.[color]) finalPrice += p.colorPrice[color];
      item.price = finalPrice;

      return { ...prev, [key]: item };
    });
  };

  const updateQty = (key: string, delta: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (!newCart[key]) return prev;
      newCart[key].qty += delta;
      if (newCart[key].qty <= 0) delete newCart[key];
      return newCart;
    });
  };

  const removeFromCart = (key: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[key];
      return newCart;
    });
  };

  const toggleWish = (id: number) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const triggerToast = (msg: string) => {
    setToast({ msg, v: Date.now() });
  };

  return (
    <AppContext.Provider value={{
      cart, addToCart, updateQty, removeFromCart,
      wishlist, toggleWish, rate, mode, setMode,
      toast, triggerToast, darkMode, setDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("Missing AppProvider");
  return ctx;
}
