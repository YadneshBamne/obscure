import React from 'react';
import TextReveal from '../components/TextReveal';

export default function IntroSection() {
  return (
    <section style={{
      padding: '15vh 5%',
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
      gap: '4rem',
      alignItems: 'center',
      backgroundColor: '#0f0f0f'
    }}>
      <div>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1 }}>
          <TextReveal>We craft digital experiences that leave a lasting impression.</TextReveal>
        </h2>
      </div>
      <div>
        <TextReveal as="p" style={{ 
          fontSize: '1.2rem', 
          lineHeight: 1.6, 
          opacity: 0.7, 
          marginBottom: '2rem' 
        }}>
          Fusing cutting-edge WebGL technology with meticulous design systems, we build brands that don't just exist online, but thrive and resonate. Driven by innovation, tailored for the future.
        </TextReveal>
        <a href="#about" style={{
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          fontSize: '0.9rem'
        }} data-cursor-hover="true">
          About Us
        </a>
      </div>
      <style>{`
        @media (max-width: 768px) {
          section { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
