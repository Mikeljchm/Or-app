import { useState, useEffect } from 'react';

export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const isTouch = 'ontouchstart' in window;
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (target && (target.tagName.toLowerCase() === 'button' || target.closest('button') || target.closest('a') || target.tagName.toLowerCase() === 'input')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };
    
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div 
      className={`custom-cursor ${hovering ? 'hovering' : ''}`} 
      style={{ left: pos.x, top: pos.y }}
    />
  );
}
