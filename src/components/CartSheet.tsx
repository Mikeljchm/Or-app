import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Smartphone, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../AppContext';
import { playSoftClick, generateOrderNum } from '../lib/utils';
import { trackEvent } from '../lib/analytics';

const WA_NUMBER = "584242317214";
const DELIVERIES = ["Pick-Up (Sambil Chacao)", "Envío Nacional (MRW)", "Delivery (Caracas)"];

export function CartSheet({ onClose, onNavigate }: { onClose: () => void, onNavigate: (p:string, args?:any) => void }) {
  const { cart, updateQty, removeFromCart, mode, rate } = useAppContext();
  const [delivery, setDelivery] = useState(DELIVERIES[0]);
  const [notes, setNotes] = useState("");

  const items = (Object.entries(cart) as [string, any][]);
  const subtotal = items.reduce((acc, [, i]) => acc + (i.price * i.qty), 0);
  const totalItems = items.reduce((acc, [, i]) => acc + i.qty, 0);
  
  const hasFreeShipping = subtotal > 50;
  const shipping = hasFreeShipping || delivery.includes('Pick-Up') ? 0 : 5;
  const total = subtotal + shipping;
  const missingForFree = 50 - subtotal;

  const handleWA = () => {
    if (items.length === 0) return;
    playSoftClick();
    
    const orderId = generateOrderNum();
    let msg = `🛍️ *Pedido ORÀ [${orderId}]*\n`;
    msg += `📋 Precio ${mode === 'mayor' ? 'MAYORISTA' : 'DETAL'}\n━━━━━━━━━━━━━━━━\n`;
    
    items.forEach(([, i]) => {
      msg += `${i.product.emoji} *${i.product.name}*\n  Talla: ${i.size} | Color: ${i.color}\n  x${i.qty} → $${(i.price * i.qty).toFixed(2)}\n`;
    });
    
    const bsTotal = rate ? (total * rate).toLocaleString('es-VE', { maximumFractionDigits: 0 }) : "—";
    
    msg += `━━━━━━━━━━━━━━━━\n`;
    msg += `💵 *Subtotal: $${subtotal.toFixed(2)}*\n`;
    msg += `🚚 *Envío: ${shipping === 0 ? "Gratis" : "+$" + shipping.toFixed(2)}*\n`;
    msg += `✅ *TOTAL: $${total.toFixed(2)}*\n`;
    msg += `🇻🇪 *Bs ${bsTotal}* (tasa ${rate.toFixed(2)})\n`;
    msg += `📦 *Entrega: ${delivery}*\n`;
    if (notes) msg += `📝 *Notas: ${notes}*\n`;
    msg += `\nAl aceptar, confirmo los términos de Privacidad.`;

    trackEvent('checkout_whatsapp', { orderId, total, items: totalItems });
    onClose();
    onNavigate('confirm', { orderId });
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-[#0d0d0b]/80 z-50 flex justify-end"
      >
        <motion.div 
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-white dark:bg-[#0d0d0b] h-full flex flex-col shadow-2xl relative"
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-zinc-800 shrink-0 bg-white dark:bg-[#0d0d0b]">
            <h2 className="font-serif italic text-3xl dark:text-white">Shopping Bag</h2>
            <button onClick={onClose} className="p-2 border border-gray-100 dark:border-zinc-800 rounded-full hover:bg-gray-50 dark:hover:bg-zinc-800 text-black dark:text-white transition-colors">
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto hide-scrollbar p-6 bg-white dark:bg-[#0d0d0b]">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 dark:text-zinc-500">
                <span className="text-4xl mb-6">🛒</span>
                <p className="text-sm font-medium">The bag is empty</p>
                <p className="text-[11px] mt-2">Encuentra tu próximo esencial</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-gray-400 dark:text-zinc-500 pb-2 border-b border-gray-100 dark:border-zinc-800">
                  <span>{totalItems} Piezas</span>
                  <span>Modo {mode}</span>
                </div>

                {!hasFreeShipping && subtotal > 0 && (
                  <div className="mb-6">
                    <div className="text-[11px] text-gray-500 dark:text-zinc-400 mb-2">Te faltan <span className="font-medium text-stone-950 dark:text-white">${missingForFree.toFixed(2)}</span> para envío gratis</div>
                    <div className="h-1.5 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#b8986a] transition-all duration-500" style={{ width: `${(subtotal / 50) * 100}%` }} />
                    </div>
                  </div>
                )}
                {hasFreeShipping && subtotal > 0 && (
                  <div className="mb-6 text-[11px] font-medium text-[#b8986a] bg-[#b8986a]/10 dark:bg-[#b8986a]/20 p-2 border border-[#b8986a]/20 text-center flex items-center justify-center gap-2 uppercase tracking-widest">
                    <CheckCircle2 size={14} /> Envío Nacional Gratuito Desbloqueado
                  </div>
                )}

                <div className="space-y-6">
                {items.map(([key, item]) => (
                  <div key={key} className="flex gap-4 group">
                    <div className="w-20 h-24 bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 flex items-center justify-center text-4xl relative shrink-0">
                      {item.product.emoji}
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="text-[11px] uppercase tracking-widest font-bold text-[#0d0d0b] dark:text-white max-w-[150px] truncate pr-4">{item.product.name}</h4>
                          <button onClick={() => removeFromCart(key)} className="text-gray-300 dark:text-zinc-600 hover:text-red-500 transition-colors p-1">
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="text-[10px] text-gray-400 dark:text-zinc-500 uppercase tracking-widest mt-1">
                          {item.size} · {item.color}
                        </div>
                      </div>
                      
                      <div className="flex items-end justify-between mt-4">
                        <div className="flex items-center gap-3 border border-gray-200 dark:border-zinc-700 p-1 rounded-full bg-white dark:bg-zinc-900 text-black dark:text-white">
                          <button onClick={() => updateQty(key, -1)} className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                            <Minus size={14} strokeWidth={1.5} />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(key, 1)} className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                            <Plus size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="font-price font-medium dark:text-white">${(item.price * item.qty).toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                ))}
                </div>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="px-6 py-6 border-t border-gray-100 dark:border-zinc-800 shrink-0 bg-white dark:bg-[#0d0d0b]">
              <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-4 mb-4">
                <div className="flex justify-between text-xs text-gray-500 dark:text-zinc-400 mb-2">
                  <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 dark:text-zinc-400 mb-4 border-b border-gray-200 dark:border-zinc-700 pb-4">
                  <span>Envío</span><span>{shipping === 0 ? "Gratis" : `+$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-price text-2xl text-stone-950 dark:text-white mb-1">
                  <span>$ {total.toFixed(2).split('.')[0]}<span className="text-base text-gray-400">.{total.toFixed(2).split('.')[1]}</span></span>
                </div>
                <div className="text-left text-[10px] text-gray-400 dark:text-zinc-500 uppercase tracking-widest mt-2 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#b8986a] animate-pulse" />
                  Bs {(total * rate).toLocaleString('es-VE', { maximumFractionDigits: 0 })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {DELIVERIES.slice(0, 2).map(d => (
                  <button 
                    key={d}
                    onClick={() => setDelivery(d)}
                    className={`p-3 border text-[10px] uppercase tracking-widest font-bold transition-all ${delivery === d ? 'border-[#0d0d0b] dark:border-white bg-[#0d0d0b] dark:bg-white text-white dark:text-black' : 'border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-400 bg-white dark:bg-zinc-900'}`}
                  >
                    {d.replace(/ \(.*\)/, '')}
                  </button>
                ))}
              </div>

              <textarea 
                placeholder="Notas del pedido (opcional)..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full p-3 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs mb-4 resize-none h-20 outline-none focus:border-black dark:focus:border-white text-black dark:text-white transition-colors"
              />

              <button 
                onClick={handleWA}
                className="w-full bg-[#0d0d0b] dark:bg-white text-white dark:text-black py-5 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.3em] font-bold hover:bg-[#b8986a] dark:hover:bg-[#b8986a] transition-all"
              >
                Completar Checkout
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
