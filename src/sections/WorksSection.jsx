import React from 'react';
import TextReveal from '../components/TextReveal';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function WorksSection() {
  return (
    <section id="work" style={{ padding: '15vh 5%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <h2 style={{ 
            fontSize: '1rem', 
            fontWeight: 700, 
            letterSpacing: '2px', 
            textTransform: 'uppercase', 
            color: 'var(--color-accent)' 
          }}>
            Selected Works
          </h2>
          <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
        </div>
        <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', maxWidth: '800px', lineHeight: 1.1 }}>
          <TextReveal delay={0.1}>Show packaging, brand work and music videos. More coming.</TextReveal>
        </h3>
      </div>

      <div className="work-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '4rem'
      }}>
        {projects.map((proj, i) => (
          <div key={proj.id} style={{ marginTop: i % 2 !== 0 ? '8rem' : '0' }} className="project-wrapper">
            <ProjectCard {...proj} />
          </div>
        ))}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '6rem' }}>
        <a href="#vimeo" style={{
            textTransform: 'uppercase', 
            fontWeight: 700, 
            textDecoration: 'none',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid currentColor',
            opacity: 0.8,
            letterSpacing: '1px'
        }} data-cursor-hover="true">
          View full archive on Vimeo
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .work-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .project-wrapper { margin-top: 0 !important; }
        }
      `}</style>
    </section>
  );
}
