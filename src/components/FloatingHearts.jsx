import React, { useEffect, useRef } from 'react';

const SYMBOLS = ['💕','💗','💖','💝','✨','⭐','🌸','🎀','🦋','🌟'];

export default function FloatingHearts() {
  const bgRef = useRef(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    const particles = [];
    for (let i = 0; i < 28; i++) {
      const el = document.createElement('div');
      el.className = 'heart-particle';
      el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.fontSize = (12 + Math.random() * 18) + 'px';
      el.style.animationDelay = (Math.random() * 18) + 's';
      el.style.animationDuration = (12 + Math.random() * 14) + 's';
      bg.appendChild(el);
      particles.push(el);
    }

    return () => particles.forEach(p => p.remove());
  }, []);

  return <div className="hearts-bg" ref={bgRef} />;
}
