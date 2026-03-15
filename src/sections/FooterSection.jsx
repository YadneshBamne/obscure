import React from 'react';
import MagneticButton from '../components/MagneticButton';
import TextReveal from '../components/TextReveal';

export default function FooterSection() {
  return (
    <footer id="contact" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '5%',
      position: 'relative',
      backgroundColor: '#0a0a0a',
      color: '#fff',
      borderTop: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
        gap: '4rem',
        alignItems: 'center',
        paddingTop: '15vh'
      }} className="footer-grid">
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <TextReveal as="h2" style={{
            fontSize: 'clamp(4rem, 10vw, 150px)',
            fontWeight: 900,
            textTransform: 'uppercase',
            marginBottom: '1rem',
            lineHeight: 1,
            letterSpacing: '-0.02em'
          }}>
            Contact Us
          </TextReveal>
          <TextReveal as="p" delay={0.2} style={{ 
            fontSize: '1.2rem', 
            opacity: 0.7, 
            marginBottom: '4rem',
            maxWidth: '400px',
            lineHeight: 1.5 
          }}>
            Have a project in mind?<br/>We reply fast.
          </TextReveal>
          
          <MagneticButton strength={0.3}>
            <a href="mailto:hello@obscuragraphikos.com" style={{
              display: 'inline-block',
              padding: '1.2rem 3rem',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '50px',
              textTransform: 'uppercase',
              fontSize: '0.9rem',
              fontWeight: 700,
              letterSpacing: '1px',
              transition: 'background-color 0.3s, color 0.3s, border-color 0.3s',
              cursor: 'none'
            }}
            data-cursor-hover="true"
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#fff';
              e.target.style.color = '#000';
              e.target.style.borderColor = '#fff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#fff';
              e.target.style.borderColor = 'rgba(255,255,255,0.4)';
            }}
            >
              Send Us a Message
            </a>
          </MagneticButton>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }} className="footer-right">
          <div style={{ marginBottom: '1rem', fontSize: '0.85rem', textTransform: 'uppercase', opacity: 0.5, letterSpacing: '2px', fontWeight: 600 }}>
            General Inquiries
          </div>
          <a href="mailto:hello@obscuragraphikos.com" style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            fontWeight: 500,
            textDecoration: 'underline',
            textUnderlineOffset: '8px',
            transition: 'color 0.3s',
            wordBreak: 'break-all'
          }} data-cursor-hover="true"
          onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
          onMouseLeave={(e) => e.target.style.color = '#fff'}
          >
            hello@obscuragraphikos.com
          </a>
        </div>
      </div>

      <div style={{
        marginTop: '15vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        textTransform: 'uppercase',
        fontSize: '0.75rem',
        letterSpacing: '1px',
        fontWeight: 600,
        opacity: 0.8
      }} className="footer-bottom">
        <div>© 2026 Obscura Graphikos<br/><span style={{opacity: 0.5, fontStyle: 'italic', textTransform: 'none', letterSpacing: '0px'}}>Made in India.</span></div>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <MagneticButton><a href="#">Instagram</a></MagneticButton>
          <MagneticButton><a href="#">Vimeo</a></MagneticButton>
          <MagneticButton><a href="#">Behance</a></MagneticButton>
          <MagneticButton><a href="#">LinkedIn</a></MagneticButton>
        </div>
        <div style={{ textAlign: 'right', opacity: 0.5 }}>Design inspired by<br/>Lusion.co</div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 6rem !important; }
          .footer-right { margin-top: 2rem; }
          .footer-bottom { flex-direction: column; gap: 2rem; text-align: center; }
          .footer-bottom > div { text-align: center !important; }
        }
      `}</style>
    </footer>
  );
}
