import { useState, useEffect } from 'react';

export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export function playSoftClick() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    // Soft elegant click sound
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {
    // Silent fail if audio is not supported
  }
}

export function generateFavicon() {
  try {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50%" x="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="50" font-weight="200" fill="#0d0d0b">OR<tspan fill="#b8986a">À</tspan></text></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = url;
  } catch(e) {}
}

export function useCountdown(initialMinutes: number = 15) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(id);
  }, [timeLeft]);

  const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');
  
  return `${m}:${s}`;
}

export function flyEmoji(emoji: string, evt: any) {
  try {
    const btn = evt.currentTarget || evt.target;
    const bRect = btn.getBoundingClientRect();
    const fly = document.createElement("div");
    fly.className = "fixed text-5xl pointer-events-none z-[9999] transition-all duration-700 ease-in-out font-sans";
    fly.textContent = emoji;
    fly.style.left = bRect.left + "px";
    fly.style.top = bRect.top + "px";
    document.body.appendChild(fly);
    
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fly.style.transform = `translate(${window.innerWidth/2 - bRect.left}px, ${20 - bRect.top}px) scale(0.2)`;
        fly.style.opacity = "0.2";
      });
    });
    
    setTimeout(() => fly.remove(), 700);
  } catch(e) {}
}

export function generateOrderNum() {
  return "FS-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random()*9000)+1000);
}