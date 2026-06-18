'use client';
import { useEffect, useRef } from 'react';

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    let animFrame;
    import('lenis').then(({ default: Lenis }) => {
      const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenisRef.current = lenis;

      function raf(time) {
        lenis.raf(time);
        animFrame = requestAnimationFrame(raf);
      }
      animFrame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(animFrame);
      lenisRef.current?.destroy();
    };
  }, []);

  return <>{children}</>;
}
