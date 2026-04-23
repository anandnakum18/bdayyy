import React, { useEffect, useRef, useState } from 'react';
import './WishesPage.css';

const WISHES = [
  {
    emoji: '🌟',
    title: 'You Shine Brighter Than Stars',
    text: 'Every room you walk into becomes warmer, brighter, and full of energy. Your smile is literally contagious and we are all infected — in the best way possible!',
    color: '#FFD700',
  },
  {
    emoji: '💗',
    title: 'Kindest Soul in the Universe',
    text: 'You have the biggest heart we know. Your warmth, care, and love for everyone around you is truly one-of-a-kind. The world is better because you are in it.',
    color: '#FF8FAB',
  },
  {
    emoji: '🦋',
    title: 'Born to Fly High',
    text: 'May this birthday mark the start of new wings and new heights. You are capable of absolutely anything you set your mind to. Dream big, Sachi — the sky is just the beginning!',
    color: '#C9A7E8',
  },
  {
    emoji: '🌸',
    title: 'Blooming Every Single Day',
    text: 'Like a cherry blossom that makes everyone pause and stare, you bring beauty and grace into everything you do. Keep blooming, season after season.',
    color: '#FFB3C6',
  },
  {
    emoji: '✨',
    title: 'May All Your Dreams Come True',
    text: 'May this year be your most magical yet — filled with laughter, surprises, adventures, cozy moments, and every little thing that makes your heart happy. You deserve the absolute best!',
    color: '#C5F9D7',
  },
  {
    emoji: '🎂',
    title: 'Many Many Happy Returns!',
    text: 'Here\'s to another lap around the sun with you — may every single one of your birthday wishes come true. We are so grateful to celebrate you today and always! 🥳',
    color: '#FFD700',
  },
];

function WishCard({ wish, index, isVisible }) {
  return (
    <article
      className={`wish-card glass-card ${isVisible ? 'visible' : ''}`}
      style={{ '--accent': wish.color, animationDelay: `${index * 0.15}s` }}
    >
      <div className="wish-emoji" style={{ '--c': wish.color }}>{wish.emoji}</div>
      <h3 className="wish-title">{wish.title}</h3>
      <p className="wish-text">{wish.text}</p>
      <div className="wish-deco" />
    </article>
  );
}

export default function WishesPage({ onNext, onPrev }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    // Stagger each card visible state
    WISHES.forEach((_, i) => {
      setTimeout(() => setVisible(v => [...v, i]), i * 180 + 200);
    });
  }, []);

  function shootConfetti() {
    if (!window.confetti) return;
    const fire = (ratio, opts) =>
      window.confetti({
        particleCount: Math.floor(120 * ratio),
        colors: ['#FFE5EC','#FFB3C6','#FF8FAB','#E0BBE4','#C5F9D7','#FFD700'],
        origin: { y: 0.6 },
        ...opts,
      });
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2,  { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  }

  return (
    <section className="page wishes-page" id="wishes" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="wishes-header">
          <h2 className="wishes-main-title">
            <span className="wmt-emoji">💌</span>
            With All Our Love, Sachi
          </h2>
          <p className="wishes-desc">
            A few words from the heart, written just for you on your special day
          </p>
          <div className="header-divider">
            {['✦','💗','✦','💗','✦'].map((s,i) => (
              <span key={i} style={{ animationDelay: `${i * 0.2}s` }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="wishes-grid">
          {WISHES.map((w, i) => (
            <WishCard
              key={i}
              wish={w}
              index={i}
              isVisible={visible.includes(i)}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="wishes-nav">
          <button className="btn-primary btn-outline" onClick={onPrev} id="btn-back-home">
            ← Back to Home
          </button>
          <button
            className="btn-primary"
            id="btn-see-gifts"
            onClick={() => { shootConfetti(); setTimeout(onNext, 600); }}
          >
            🎁 Open Your Gifts!
          </button>
        </div>
      </div>
    </section>
  );
}
