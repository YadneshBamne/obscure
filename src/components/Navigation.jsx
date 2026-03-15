import React, { useEffect, useState } from 'react';
import MagneticButton from './MagneticButton';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 50) {
        setScrolled(true);
        if (scrollY > lastScroll + 10) {
          setHidden(true); // scrolling down
        } else if (scrollY < lastScroll - 10) {
          setHidden(false); // scrolling up
        }
      } else {
        setScrolled(false);
        setHidden(false);
      }
      lastScroll = scrollY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: '1.5rem 5%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      zIndex: 100,
      transition: 'transform 0.4s ease, background 0.4s, backdrop-filter 0.4s',
      transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
      background: scrolled ? 'rgba(10, 10, 10, 0.7)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      mixBlendMode: scrolled ? 'normal' : 'difference',
      color: 'var(--color-text)'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <a href="#" style={{ 
          fontSize: '1.5rem', 
          fontWeight: 900, 
          textDecoration: 'none', 
          color: 'inherit',
          letterSpacing: '-0.05em',
          lineHeight: 1
        }}>
          OBSCURA GRAPHIKOS
        </a>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', fontWeight: 500, opacity: 0.8, letterSpacing: '0.02em' }}>
          Animation · Motion · Branding · Film
        </div>
        <div style={{ marginTop: '0.1rem', fontSize: '0.65rem', opacity: 0.5, letterSpacing: '0.02em', fontStyle: 'italic' }}>
          Made in India, made with care
        </div>
      </div>
      <div className="nav-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginTop: '0.2rem' }}>
        <a href="#work" style={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase' }}><MagneticButton>Work</MagneticButton></a>
        <a href="#services" style={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase' }}><MagneticButton>Services</MagneticButton></a>
        <a href="#contact" style={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase' }}><MagneticButton>Contact</MagneticButton></a>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
