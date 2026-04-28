import React from 'react';

export function Footer() {
  return (
    <div className="w-full py-10 border-t border-gray-100 flex flex-col items-center justify-center bg-white gap-6 px-6">
      <div className="flex flex-col text-center space-y-1">
        <span className="block text-[9px] uppercase tracking-widest text-gray-400">Contacto Directo</span>
        <a href="tel:+584242317214" className="text-xs font-medium text-[#0d0d0b]">+58 424 231 7214</a>
      </div>
      <div className="flex flex-col text-center space-y-1">
        <span className="block text-[9px] uppercase tracking-widest text-gray-400">Atención</span>
        <span className="text-xs font-medium text-[#0d0d0b]">ch.mikel82@gmail.com</span>
      </div>

      <div className="flex flex-col items-center gap-2 mt-4 text-center">
        <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#0d0d0b]">
          Desarrollado por <span className="text-[#b8986a]">Scenika.studio</span>
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] text-gray-300 underline underline-offset-4">Privacidad</span>
          <span className="text-[10px] text-gray-300 underline underline-offset-4">Términos</span>
        </div>
      </div>
    </div>
  );
}
