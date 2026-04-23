import React, { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import './GiftsPage.css';
import MagicRings from '../components/MagicRings';
import CircularGallery from '../components/CircularGallery';

const GIFT_DATA = [
  {
    id: 1, icon: '💎', label: 'Gift 1', hint: 'Something precious',
    name: '💎 Pendant Necklace "Sachi"',
    description: 'A beautiful pendant engraved with your name — a timeless piece to carry you everywhere.',
    svgBg: '#1a0a2e',
    svgContent: `
      <circle cx="200" cy="145" r="85" fill="#FFD700" stroke="#FF8FAB" stroke-width="4"/>
      <text x="200" y="155" font-family="Georgia,serif" font-size="32" fill="#FF8FAB" text-anchor="middle" font-weight="bold">Sachi</text>
      <path d="M200 233 Q180 260 200 400" stroke="#FFD700" stroke-width="4" fill="none"/>
      <text x="200" y="352" font-family="Arial" font-size="19" fill="#ffb3c6" text-anchor="middle">A precious pendant</text>
      <text x="200" y="378" font-family="Arial" font-size="15" fill="#d4a8f5" text-anchor="middle">engraved with love 💕</text>
    `,
  },
  {
    id: 2, icon: '🧸', label: 'Gift 2', hint: 'Something cuddly',
    name: '🧸 Adorable Plush Toy',
    description: 'A cuddly companion just for you — always there for hugs whenever you need one.',
    svgBg: '#0a1a12',
    svgContent: `
      <circle cx="150" cy="120" r="38" fill="#FFB3C6"/>
      <circle cx="250" cy="120" r="38" fill="#FFB3C6"/>
      <ellipse cx="200" cy="205" rx="95" ry="105" fill="#FFB3C6"/>
      <circle cx="178" cy="185" r="9" fill="#1a0a2e"/>
      <circle cx="222" cy="185" r="9" fill="#1a0a2e"/>
      <ellipse cx="200" cy="215" rx="16" ry="22" fill="#FF8FAB"/>
      <path d="M185 225 Q200 235 215 225" stroke="#1a0a2e" stroke-width="2.5" fill="none"/>
      <text x="200" y="355" font-family="Arial" font-size="19" fill="#7fffbc" text-anchor="middle">Your cuddly friend</text>
      <text x="200" y="380" font-family="Arial" font-size="15" fill="#d4a8f5" text-anchor="middle">Always here for hugs! 🤗</text>
    `,
  },
  {
    id: 3, icon: '👕', label: 'Gift 3', hint: 'Something stylish',
    name: '👕 "S Ac H I" Element T-Shirt',
    description: 'Your name in periodic-table elements — wear your chemistry of cuteness proudly! ⚗️',
    svgBg: '#130228',
    svgContent: `
      <rect x="50" y="100" width="300" height="210" rx="12" fill="rgba(255,255,255,0.1)"/>
      <g transform="translate(75,140)"><rect width="52" height="52" fill="#FF8FAB" rx="6"/><text x="26" y="28" font-size="26" fill="white" text-anchor="middle" dominant-baseline="middle">S</text><text x="26" y="44" font-size="11" fill="white" text-anchor="middle">16</text></g>
      <g transform="translate(138,140)"><rect width="52" height="52" fill="#FFD700" rx="6"/><text x="26" y="28" font-size="22" fill="white" text-anchor="middle" dominant-baseline="middle">Ac</text><text x="26" y="44" font-size="11" fill="white" text-anchor="middle">89</text></g>
      <g transform="translate(201,140)"><rect width="52" height="52" fill="#00CED1" rx="6"/><text x="26" y="28" font-size="26" fill="white" text-anchor="middle" dominant-baseline="middle">H</text><text x="26" y="44" font-size="11" fill="white" text-anchor="middle">1</text></g>
      <g transform="translate(264,140)"><rect width="52" height="52" fill="#9370DB" rx="6"/><text x="26" y="28" font-size="26" fill="white" text-anchor="middle" dominant-baseline="middle">I</text><text x="26" y="44" font-size="11" fill="white" text-anchor="middle">53</text></g>
      <text x="200" y="352" font-family="Arial" font-size="19" fill="#FFB3C6" text-anchor="middle">Chemistry of cuteness</text>
      <text x="200" y="378" font-family="Arial" font-size="15" fill="#d4a8f5" text-anchor="middle">Wear your elements proudly! ⚗️</text>
    `,
  },
  {
    id: 4, icon: '🦋', label: 'Gift 4', hint: 'Something beautiful',
    name: '🦋 Butterfly Phone Case',
    description: 'Beautiful butterflies to brighten your day — flutter into style and protect your phone beautifully!',
    svgBg: '#07111e',
    svgContent: `
      <rect x="120" y="50" width="160" height="300" rx="22" fill="rgba(255,255,255,0.08)" stroke="#FF8FAB" stroke-width="2"/>
      <g transform="translate(200,162)">
        <ellipse cx="-22" cy="-16" rx="27" ry="38" fill="#FF8FAB" opacity="0.8"/>
        <ellipse cx="-22" cy="16" rx="27" ry="38" fill="#FFB3C6" opacity="0.8"/>
        <ellipse cx="22" cy="-16" rx="27" ry="38" fill="#FF8FAB" opacity="0.8"/>
        <ellipse cx="22" cy="16" rx="27" ry="38" fill="#FFB3C6" opacity="0.8"/>
        <line x1="0" y1="-28" x2="0" y2="28" stroke="white" stroke-width="2"/>
      </g>
      <g transform="translate(200,258)" opacity="0.6">
        <ellipse cx="-16" cy="-11" rx="19" ry="26" fill="#d4a8f5"/>
        <ellipse cx="-16" cy="11" rx="19" ry="26" fill="#7fffbc"/>
        <ellipse cx="16" cy="-11" rx="19" ry="26" fill="#d4a8f5"/>
        <ellipse cx="16" cy="11" rx="19" ry="26" fill="#7fffbc"/>
        <line x1="0" y1="-22" x2="0" y2="22" stroke="white" stroke-width="1.5"/>
      </g>
      <text x="200" y="372" font-family="Arial" font-size="18" fill="#FFB3C6" text-anchor="middle">Flutter into style</text>
      <text x="200" y="393" font-family="Arial" font-size="14" fill="#d4a8f5" text-anchor="middle">Protect beautifully 🦋</text>
    `,
  },
];

// Gallery items for CircularGallery — birthday celebration images!
const GALLERY_ITEMS = [
  { image: '/assets/images/cake.png',  text: '🎂 Sweet Cake' },
  { image: '/assets/images/balloons.png',  text: '🎈 Party Time' },
  { image: '/assets/images/present.png',  text: '🎁 Surprises' },
  { image: '/assets/images/cake.png',  text: '🍰 Make a Wish' },
  { image: '/assets/images/balloons.png',  text: '🎊 Celebration' },
  { image: '/assets/images/present.png',  text: '🎉 Happy Day' },
];

function buildSvgDataUrl(gift) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect fill="${gift.svgBg}" width="400" height="400"/>
    ${gift.svgContent}
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function GiftBox({ gift, onOpen }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`gift-box ${hovered ? 'hovered' : ''}`}
      onClick={() => onOpen(gift)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button" tabIndex={0}
      aria-label={`Open ${gift.label}`}
      onKeyDown={e => e.key === 'Enter' && onOpen(gift)}
    >
      <div className="gift-shimmer" />
      <div className="gift-content">
        <div className="gift-icon-wrap">
          <span className="gift-icon">{gift.icon}</span>
          <span className="gift-ripple" />
        </div>
        <div className="gift-label">{gift.label}</div>
        <div className="gift-hint">{gift.hint}</div>
        <div className="gift-open-hint">Click to reveal! 🎉</div>
      </div>
    </div>
  );
}

function GiftModal({ gift, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!gift) return null;

  return (
    <div
      className="modal-overlay"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={gift.name}
    >
      <div className="modal-box glass-card">
        {/* ── MagicRings animation background ── */}
        <div className="modal-magic-bg">
          <MagicRings
            color="#FF8FAB"
            colorTwo="#d4a8f5"
            ringCount={5}
            speed={0.85}
            attenuation={9}
            lineThickness={2.5}
            baseRadius={0.3}
            radiusStep={0.12}
            opacity={0.85}
            noiseAmount={0.05}
            ringGap={1.4}
            fadeIn={0.6}
            fadeOut={0.5}
            followMouse={true}
            mouseInfluence={0.15}
            hoverScale={1.15}
            parallax={0.04}
            clickBurst={true}
          />
        </div>

        {/* Modal content (above rings) */}
        <div className="modal-inner">
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
          <div className="modal-emoji">{gift.icon}</div>
          <img
            className="modal-img"
            src={buildSvgDataUrl(gift)}
            alt={gift.name}
            loading="lazy"
          />
          <div className="modal-name">{gift.name}</div>
          <p className="modal-desc">{gift.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function GiftsPage({ onPrev }) {
  const [activeGift, setActiveGift] = useState(null);
  const [opened,     setOpened]     = useState([]);

  const handleOpen = useCallback((gift) => {
    setActiveGift(gift);
    setOpened(prev => prev.includes(gift.id) ? prev : [...prev, gift.id]);
    if (window.confetti) {
      window.confetti({
        particleCount: 180, spread: 100, origin: { y: 0.55 },
        colors: ['#FF8FAB','#FFB3C6','#d4a8f5','#7fffbc','#FFD700'],
      });
      setTimeout(() => window.confetti({ particleCount: 90, spread: 130, origin: { y: 0.4 } }), 350);
    }
  }, []);

  const handleClose = useCallback(() => setActiveGift(null), []);

  return (
    <section className="page gifts-page" id="gifts">
      <div className="container">

        {/* ── Header card ── */}
        <div className="gifts-header glass-card">
          <div className="gifts-header-emoji">🎁</div>
          <h2 className="gifts-title">Your Lucky Draw Gifts!</h2>
          <p className="gifts-subtitle">Click on each gift to reveal your surprise! 🎊</p>
          <div className="gifts-progress">
            <span>{opened.length} / {GIFT_DATA.length} opened</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(opened.length / GIFT_DATA.length) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* ── Gifts grid ── */}
        <div className="gifts-grid">
          {GIFT_DATA.map((gift) => (
            <GiftBox key={gift.id} gift={gift} onOpen={handleOpen} />
          ))}
        </div>

        {/* ── Footer ── */}
        <div className="gifts-footer">
          <span className="heart-burst">💗</span>
          Made with love for the most amazing Sachi!
          <span className="heart-burst" style={{ animationDelay: '0.4s' }}>💗</span>
        </div>

        {/* ── CircularGallery — Birthday Memories ── */}
        <div className="gallery-section">
          <div className="gallery-header">
            <h3 className="gallery-title">💝 Birthday Memories</h3>
            <p className="gallery-subtitle">Drag · Scroll · Explore</p>
          </div>
          <div className="gallery-container">
            <CircularGallery
              items={GALLERY_ITEMS}
              bend={3}
              textColor="#FFB3C6"
              borderRadius={0.08}
              scrollSpeed={2.5}
              scrollEase={0.04}
            />
          </div>
        </div>

        {/* ── Back button ── */}
        <div style={{ textAlign: 'center', marginTop: '32px', paddingBottom: '40px' }}>
          <button className="btn-primary btn-outline" onClick={onPrev} id="btn-back-wishes">
            ← Back to Wishes
          </button>
        </div>
      </div>

      {/* ── Gift reveal modal ── */}
      <GiftModal gift={activeGift} onClose={handleClose} />
    </section>
  );
}
