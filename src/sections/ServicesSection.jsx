import React, { useEffect, useRef } from 'react';
import { Film, Sparkles, Gamepad2, Palette, Zap, Box } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: <Film size={32} strokeWidth={1.5} />,
    title: 'Show & Title Packaging',
    description: 'Reality shows, broadcast titles, opening sequences and on-air identity systems.'
  },
  {
    icon: <Sparkles size={32} strokeWidth={1.5} />,
    title: 'Motion & Visual Design',
    description: 'Motion graphics, kinetic typography, animated brand content and social-first motion.'
  },
  {
    icon: <Gamepad2 size={32} strokeWidth={1.5} />,
    title: 'Esports Graphics',
    description: 'Broadcast overlays, team identity, tournament packaging and in-game visual systems.'
  },
  {
    icon: <Palette size={32} strokeWidth={1.5} />,
    title: 'Title & Graphic Design',
    description: 'Brand identity, logo design, print, digital and advertising design across all formats.'
  },
  {
    icon: <Zap size={32} strokeWidth={1.5} />,
    title: 'VFX & Compositing',
    description: 'Chroma replacement, camera tracking, rotoscoping and visual effects for film and broadcast.'
  },
  {
    icon: <Box size={32} strokeWidth={1.5} />,
    title: '3D Animation & CGI',
    description: '3D modelling, animation, cinematic renders and in-house original animated content.'
  }
];

export default function ServicesSection() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;
    
    const cards = gridRef.current.querySelectorAll('.service-card');
    gsap.fromTo(cards, 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.15, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <section id="services" style={{ padding: '15vh 5%', backgroundColor: '#0a0a0a' }}>
      <div style={{ marginBottom: '6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ 
            fontSize: '1rem', 
            fontWeight: 700, 
            letterSpacing: '2px', 
            textTransform: 'uppercase', 
            color: 'var(--color-accent)' 
          }}>
            What We Do
          </h2>
          <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
        </div>
        <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', maxWidth: '800px', lineHeight: 1.1 }}>
          <TextReveal delay={0.1}>The craft we've executed — and keep executing.</TextReveal>
        </h3>
      </div>

      <div ref={gridRef} className="services-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem'
      }}>
        {services.map((svc, i) => (
          <div key={i} className="service-card" style={{
            backgroundColor: '#111',
            border: '1px solid #222',
            borderRadius: '16px',
            padding: '3rem 2rem',
            transition: 'border-color 0.4s, transform 0.4s ease, box-shadow 0.4s',
            cursor: 'default'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-accent)';
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 10px 40px rgba(91,33,182,0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#222';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          data-cursor-hover="true"
          data-cursor-text="Service"
          >
            <div style={{ 
              marginBottom: '2rem',
              color: 'var(--color-text)',
              opacity: 0.9,
              display: 'inline-block',
              background: 'linear-gradient(135deg, #ff3333, #3333ff)', // default Lusion purple/blue is used, but added Obscura RGB touch
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              {svc.icon}
            </div>
            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
              {svc.title}
            </h4>
            <p style={{ opacity: 0.7, lineHeight: 1.5, fontSize: '1rem' }}>
              {svc.description}
            </p>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
