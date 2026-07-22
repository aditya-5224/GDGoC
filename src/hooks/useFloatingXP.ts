import { useState, useCallback } from 'react';

export interface FloatingPoint {
  id: number;
  text: string;
  x: number;
  y: number;
}

export function useFloatingXP() {
  const [floatingPoints, setFloatingPoints] = useState<FloatingPoint[]>([]);

  const spawnXP = useCallback((text: string, x?: number, y?: number) => {
    const finalX = x ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 300);
    const finalY = y ?? (typeof window !== 'undefined' ? window.innerHeight / 2 : 300);
    const id = Date.now() + Math.random();
    
    setFloatingPoints(prev => [...prev, { id, text, x: finalX, y: finalY }]);
    
    setTimeout(() => {
      setFloatingPoints(prev => prev.filter(p => p.id !== id));
    }, 1200);
  }, []);

  return { floatingPoints, spawnXP };
}
