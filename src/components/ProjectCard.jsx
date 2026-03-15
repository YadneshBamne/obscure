import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const ProjectCard = React.memo(({ image, title, category, link }) => {
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Parallax effect on scroll could be added here, simplified for memo usage
  }, []);

  const handleMouseEnter = () => {
    gsap.to(imgRef.current, { scale: 1.05, duration: 0.6, ease: 'power3.out' });
  };

  const handleMouseLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 0.6, ease: 'power3.out' });
  };

  return (
    <article 
      className="project" 
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor-hover="true"
      data-cursor-text="View"
      style={{ cursor: 'pointer', position: 'relative' }}
    >
      <div 
        style={{ 
          position: 'relative', 
          overflow: 'hidden', 
          borderRadius: '8px', 
          aspectRatio: '4/5',
          backgroundColor: '#111'
        }}
      >
        <img 
          ref={imgRef}
          src={image} 
          alt={title} 
          className="img-cover" 
          style={{ willChange: 'transform' }}
        />
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(45deg, rgba(91,33,182,0.4), transparent)',
          opacity: 0,
          transition: 'opacity 0.5s',
          mixBlendMode: 'overlay',
          pointerEvents: 'none'
        }} className="project-img-overlay" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{title}</h3>
        <span style={{ opacity: 0.6, fontSize: '0.9rem', textTransform: 'uppercase' }}>{category}</span>
      </div>
    </article>
  );
});

export default ProjectCard;
