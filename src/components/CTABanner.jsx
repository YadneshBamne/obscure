import React from 'react';
import MagneticButton from '../components/MagneticButton';
import TextReveal from '../components/TextReveal';

export default function CTABanner() {
  return (
    <section style={{
      padding: '12vh 5%',
      backgroundColor: '#0f0f0f',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background radial gradient */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60vw',
        height: '60vw',
        background: 'radial-gradient(circle, rgba(91,33,182,0.1) 0%, transparent 70%)',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>

      <div style={{ zIndex: 1, maxWidth: '800px' }}>
        <h2 style={{ 
          fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
          lineHeight: 1.1, 
          marginBottom: '1.5rem',
          fontWeight: 900
        }}>
          <TextReveal>Ready to Create Something Extraordinary?</TextReveal>
        </h2>
        <p style={{ 
          fontSize: '1.2rem', 
          opacity: 0.7, 
          marginBottom: '3rem',
          maxWidth: '600px',
          margin: '0 auto 3rem auto'
        }}>
          We're hungry for the right projects. Tell us what you're building.
        </p>

        <MagneticButton strength={0.4}>
          <a href="#contact" style={{
            display: 'inline-block',
            padding: '1.2rem 3rem',
            backgroundColor: 'var(--color-accent)',
            color: '#fff',
            borderRadius: '50px',
            textTransform: 'uppercase',
            fontWeight: 700,
            letterSpacing: '1px',
            fontSize: '1rem',
            border: 'none',
            outline: 'none',
            cursor: 'none'
          }}
          data-cursor-hover="true"
          >
            Get In Touch
          </a>
        </MagneticButton>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .cta-btn {
            display: block;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
