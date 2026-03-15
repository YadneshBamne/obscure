import React from 'react';
import MagneticButton from '../components/MagneticButton';
import TextReveal from '../components/TextReveal';

export default function DevelopmentSection() {
  return (
    <section style={{ padding: '10vh 5%', backgroundColor: '#0a0a0a' }}>
      <div style={{
        border: '1px dashed rgba(91, 33, 182, 0.4)',
        borderRadius: '24px',
        padding: '6rem 5%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        backgroundColor: 'rgba(15,15,15,0.5)'
      }}>
        
        {/* Subtle animated background noise/gradient simulation */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(45deg, rgba(51,51,255,0.05), rgba(255,51,51,0.05))',
          pointerEvents: 'none',
          zIndex: 0,
          backgroundSize: '400% 400%',
          animation: 'gradientBG 15s ease infinite'
        }}></div>

        <div style={{ zIndex: 1, width: '100%', maxWidth: '700px' }}>
          <div style={{ 
            fontSize: '0.75rem', 
            fontWeight: 700, 
            letterSpacing: '4px', 
            color: 'var(--color-accent)',
            marginBottom: '2rem'
          }}>
            IN DEVELOPMENT
          </div>
          
          <h2 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            lineHeight: 1.1, 
            marginBottom: '1.5rem',
            fontWeight: 900
          }}>
            Original Animated Series
          </h2>
          
          <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '0.5rem', lineHeight: 1.5 }}>
            An original world — built entirely in-house by the OG team.
          </p>
          <p style={{ fontSize: '1rem', opacity: 0.5, marginBottom: '3rem', fontStyle: 'italic' }}>
            More details soon.
          </p>
          
          <form style={{
            display: 'flex',
            maxWidth: '450px',
            margin: '0 auto',
            position: 'relative',
            gap: '1rem'
          }} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-accent)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              data-cursor-hover="true"
            />
            <button style={{
                padding: '0 2rem',
                backgroundColor: '#fff',
                color: '#000',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 700,
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '1px'
            }} data-cursor-hover="true"
            onMouseEnter={(e) => e.target.style.opacity = '0.9'}
            onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              Get Notified
            </button>
          </form>
        </div>
      </div>
      <style>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
          100% { background-position: 0% 50% }
        }
        @media (max-width: 600px) {
          form { flexDirection: column; }
          button { padding: 1rem !important; }
        }
      `}</style>
    </section>
  );
}
