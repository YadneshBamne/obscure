import React, { useRef } from 'react';
import gsap from 'gsap';

export default function MagneticButton({ children, strength = 0.5, className = '' }) {
  const wrapRef = useRef(null);
  const elementRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!wrapRef.current || !elementRef.current) return;
    
    const rect = wrapRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(elementRef.current, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.1,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    if (!elementRef.current) return;
    gsap.to(elementRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-wrap ${className}`}
      style={{ display: 'inline-block', padding: '20px', margin: '-20px', cursor: 'pointer' }}
      data-cursor-hover="true"
    >
      <div ref={elementRef} className="magnetic">
        {children}
      </div>
    </div>
  );
}
