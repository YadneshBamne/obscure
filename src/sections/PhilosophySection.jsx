import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    gsap.to(textRef.current, {
      backgroundPosition: '200% center',
      ease: 'none',
      scrollTrigger: {
        trigger: textRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  }, []);

  return (
    <section style={{
      padding: '20vh 5%',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(180deg, #0a0a0a, #111)'
    }}>
      <h2 
        ref={textRef}
        style={{
          fontSize: 'clamp(3rem, 8vw, 100px)',
          textAlign: 'center',
          maxWidth: '1200px',
          fontWeight: 900,
          background: 'linear-gradient(90deg, #fff, #5b21b6, #ff007a, #fff)',
          backgroundSize: '300% auto',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.1,
          margin: 0
        }}
      >
        Design is not just what it looks like and feels like. Design is how it works.
      </h2>
    </section>
  );
}
