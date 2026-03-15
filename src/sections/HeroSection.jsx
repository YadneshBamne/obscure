import React from 'react';
import WebGLBackground from '../components/WebGLBackground';
import TextReveal from '../components/TextReveal';
import MagneticButton from '../components/MagneticButton';

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '0 5%',
      overflow: 'hidden'
    }}>
      <WebGLBackground />
      <div style={{ zIndex: 1, width: '100%' }}>
        <h1 style={{
          fontSize: 'clamp(3rem, 8vw, 110px)',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
          lineHeight: 1.05,
          fontWeight: 900
        }}>
          <TextReveal as="span" style={{ display: 'block' }}>Animation, VFX &</TextReveal>
          <TextReveal as="span" delay={0.1} style={{ display: 'block' }}>Creative Studio</TextReveal>
        </h1>
        <TextReveal as="p" delay={0.3} style={{
          fontSize: 'clamp(1rem, 2vw, 1.5rem)',
          fontWeight: 400,
          opacity: 0.8,
          maxWidth: '600px',
          margin: '0 auto',
          letterSpacing: '0.02em',
          fontStyle: 'italic'
        }}>
          Made in India, made with care
        </TextReveal>
        
        <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center' }}>
          <MagneticButton strength={0.3} className="hero-btn">
            <a href="#showreel" style={{
              display: 'inline-block',
              padding: '1rem 2.5rem',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '50px',
              textTransform: 'uppercase',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '1px',
              transition: 'border-color 0.3s, background-color 0.3s'
            }}
            data-cursor-hover="true"
            onMouseEnter={(e) => {
              e.target.style.borderColor = '#fff';
              e.target.style.backgroundColor = 'rgba(255,255,255,0.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(255,255,255,0.4)';
              e.target.style.backgroundColor = 'transparent';
            }}
            >
              View Showreel
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
