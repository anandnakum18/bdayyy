import React, { useEffect } from 'react';

const TRAIL = ['💕','💗','💖','✨','🌟','⭐'];

export default function CursorTrail() {
  useEffect(() => {
    let last = 0;
    const handler = (e) => {
      const now = Date.now();
      if (now - last < 100) return; // throttle
      last = now;
      if (Math.random() > 0.75) return; // only 25% chance

      const el = document.createElement('div');
      el.className = 'cursor-trail';
      el.textContent = TRAIL[Math.floor(Math.random() * TRAIL.length)];
      el.style.left = e.clientX + 'px';
      el.style.top  = e.clientY + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 950);
    };

    document.addEventListener('mousemove', handler);
    return () => document.removeEventListener('mousemove', handler);
  }, []);

  return null;
}
