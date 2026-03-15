import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hovText, setHovText] = useState('');

  useEffect(() => {
    let mouse = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };
    let animationFrameId;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    const updateCursor = () => {
      pos.x += (mouse.x - pos.x) * 0.1;
      pos.y += (mouse.y - pos.y) * 0.1;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(calc(${pos.x}px - 50%), calc(${pos.y}px - 50%), 0)`;
      }
      animationFrameId = requestAnimationFrame(updateCursor);
    };
    updateCursor();

    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor-hover]');
      if (target) {
        setIsHovered(true);
        const text = target.getAttribute('data-cursor-text') || '';
        setHovText(text);
      } else {
        setIsHovered(false);
        setHovText('');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: isHovered ? (hovText ? 80 : 60) : 20,
        height: isHovered ? (hovText ? 80 : 60) : 20,
        backgroundColor: isHovered ? 'var(--color-text)' : 'transparent',
        border: isHovered ? 'none' : '1px solid var(--color-text)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'width 0.3s, height 0.3s, background-color 0.3s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mixBlendMode: isHovered ? 'normal' : 'difference',
        color: 'var(--color-bg)',
        fontSize: '10px',
        fontWeight: 'bold',
        textTransform: 'uppercase'
      }}
    >
      {isHovered && hovText && <span>{hovText}</span>}
    </div>
  );
}
