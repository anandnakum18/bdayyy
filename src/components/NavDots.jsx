import React from 'react';
import './NavDots.css';

const DOTS = [
  { id: 'home',   label: 'Home' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'gifts',  label: 'Gifts' },
];

export default function NavDots({ current, onNavigate }) {
  return (
    <nav className="nav-dots" aria-label="Page navigation">
      {DOTS.map((d) => (
        <button
          key={d.id}
          className={`nav-dot ${current === d.id ? 'active' : ''}`}
          onClick={() => onNavigate(d.id)}
          aria-label={d.label}
          title={d.label}
        />
      ))}
    </nav>
  );
}
