import { useEffect, useState } from 'react';
import { useAppContext } from '../AppContext';

export function Toast() {
  const { toast } = useAppContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast.msg) return;
    setVisible(true);
    const id = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-stone-950 text-white px-5 py-2.5 text-xs tracking-wider rounded whitespace-nowrap z-[500] animate-in fade-in slide-in-from-bottom-2 duration-300">
      {toast.msg}
    </div>
  );
}
