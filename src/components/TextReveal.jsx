import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({ children, delay = 0, splitBy = 'words', as: Component = 'div', className = '', ...props }) {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    const split = new SplitType(textRef.current, { types: splitBy });
    
    const elements = splitBy === 'words' ? split.words : split.chars;
    
    gsap.set(elements, { y: 100, opacity: 0 });
    
    const trigger = ScrollTrigger.create({
      trigger: textRef.current,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
      animation: gsap.to(elements, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.03,
        ease: 'power4.out',
        delay: delay
      })
    });

    return () => {
      trigger.kill();
      split.revert();
    };
  }, [delay, splitBy]);

  return (
    <Component ref={textRef} className={className} {...props}>
      {children}
    </Component>
  );
}
