import { useState, useEffect, useCallback, useRef } from 'react';
import { lerp } from '@/lib/physics';

interface MouseState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isMoving: boolean;
  speed: number;
}

interface ClickRipple {
  x: number;
  y: number;
  startTime: number;
  id: number;
}

export function useMousePhysics() {
  const [mouse, setMouse] = useState<MouseState>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    vx: 0,
    vy: 0,
    isMoving: false,
    speed: 0,
  });
  
  const [clickRipples, setClickRipples] = useState<ClickRipple[]>([]);
  const rippleIdRef = useRef(0);
  
  const prevMouseRef = useRef({ x: mouse.x, y: mouse.y });
  const velocityRef = useRef({ vx: 0, vy: 0 });
  const moveTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newVx = e.clientX - prevMouseRef.current.x;
      const newVy = e.clientY - prevMouseRef.current.y;
      
      velocityRef.current = {
        vx: lerp(velocityRef.current.vx, newVx, 0.3),
        vy: lerp(velocityRef.current.vy, newVy, 0.3),
      };
      
      const speed = Math.sqrt(newVx * newVx + newVy * newVy);
      
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
      
      setMouse({
        x: e.clientX,
        y: e.clientY,
        vx: velocityRef.current.vx,
        vy: velocityRef.current.vy,
        isMoving: true,
        speed,
      });
      
      if (moveTimeoutRef.current) {
        clearTimeout(moveTimeoutRef.current);
      }
      
      moveTimeoutRef.current = window.setTimeout(() => {
        setMouse((prev) => ({ ...prev, isMoving: false, speed: 0 }));
        velocityRef.current = { vx: 0, vy: 0 };
      }, 100);
    };
    
    const handleClick = (e: MouseEvent) => {
      const newRipple: ClickRipple = {
        x: e.clientX,
        y: e.clientY,
        startTime: performance.now(),
        id: rippleIdRef.current++,
      };
      
      setClickRipples((prev) => [...prev, newRipple]);
      
      // Remove ripple after animation completes
      setTimeout(() => {
        setClickRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 1500);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      if (moveTimeoutRef.current) {
        clearTimeout(moveTimeoutRef.current);
      }
    };
  }, []);
  
  const triggerRipple = useCallback((x: number, y: number) => {
    const newRipple: ClickRipple = {
      x,
      y,
      startTime: performance.now(),
      id: rippleIdRef.current++,
    };
    
    setClickRipples((prev) => [...prev, newRipple]);
    
    setTimeout(() => {
      setClickRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1500);
  }, []);
  
  return { mouse, clickRipples, triggerRipple };
}
