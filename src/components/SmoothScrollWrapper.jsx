import React, { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollWrapper({ children }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);
    
    let currentSkew = 0;
    
    lenis.on('scroll', (e) => {
      const maxSkew = 5;
      let targetSkew = e.velocity * 0.05;
      targetSkew = Math.max(-maxSkew, Math.min(maxSkew, targetSkew));
      
      currentSkew += (targetSkew - currentSkew) * 0.1;
      
      if (contentRef.current) {
        if (Math.abs(currentSkew) > 0.01) {
          contentRef.current.style.transform = `skewY(${currentSkew}deg)`;
        } else {
          contentRef.current.style.transform = `skewY(0deg)`;
        }
      }
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return (
    <div ref={contentRef} style={{ width: '100%', transformOrigin: 'center top', willChange: 'transform' }}>
      {children}
    </div>
  );
}
