import React, { useEffect, useState } from 'react';
import './HomePage.css';
import DecryptedText from '../components/DecryptedText';
import CountUp from '../components/CountUp';
import ScrollVelocity from '../components/ScrollVelocity';

const BALLOONS = ['🎈','🎈','🎈','🎈','🎈'];

function Balloon({ emoji, delay }) {
  return <span className="balloon" style={{ animationDelay: `${delay}s` }}>{emoji}</span>;
}

function Star({ style }) {
  return <span className="star-sparkle" style={style}>✦</span>;
}

// Pre-calculate stars (stable across renders using useMemo alternative)
const STARS = Array.from({ length: 14 }, () => ({
  top:             `${5  + Math.random() * 88}%`,
  left:            `${3  + Math.random() * 93}%`,
  animationDelay:  `${Math.random() * 3}s`,
  animationDuration:`${1.5 + Math.random() * 2}s`,
  fontSize:        `${8  + Math.random() * 18}px`,
  color: ['#FFD700','#FF8FAB','#d4a8f5','#7fffbc'][Math.floor(Math.random() * 4)],
}));

export default function HomePage({ onNext }) {
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showBadge,    setShowBadge]    = useState(false);
  const [showCount,    setShowCount]    = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);
  const [showBtn,      setShowBtn]      = useState(false);
  const [showScroll,   setShowScroll]   = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setShowSubtitle(true), 2600),
      setTimeout(() => setShowBadge(true),    3100),
      setTimeout(() => setShowCount(true),    3400),
      setTimeout(() => setShowBalloons(true), 3800),
      setTimeout(() => setShowBtn(true),      4400),
      setTimeout(() => setShowScroll(true),   5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="page home-page" id="home">
      {/* Decorative sparkle stars */}
      {STARS.map((s, i) => <Star key={i} style={s} />)}

      {/* ── Hero area ── */}
      <div className="container home-container">

        {/* Crowned panda */}
        <div className="panda-wrap">
          <span className="panda">🐼</span>
          <span className="panda-crown">👑</span>
        </div>

        {/* ── DecryptedText title ── */}
        <h1 className="home-title">
          <DecryptedText
            text="Happy Birthday Sachi!"
            animateOn="view"
            sequential={true}
            revealDirection="center"
            speed={55}
            className="dt-revealed"
            encryptedClassName="dt-encrypted"
            parentClassName="dt-parent"
          />
        </h1>

        {/* Subtitle */}
        <p className={`home-subtitle ${showSubtitle ? 'visible' : ''}`}>
          ✨ The most special day for the most special person ✨
        </p>

        {/* Age badge + CountUp */}
        <div className={`age-section ${showBadge ? 'visible' : ''}`}>
          <div className="age-badge-inner">🎂 It's YOUR Day! 🎂</div>

          {/* CountUp — Sachi's age */}
          <div className={`age-count-wrap ${showCount ? 'visible' : ''}`}>
            <span className="age-count-label">Celebrating</span>
            <span className="age-number">
              <CountUp from={0} to={20} duration={2.2} startWhen={showCount} className="count-num" />
            </span>
            <span className="age-count-label">Years of</span>
            <span className="age-amazing">Pure Magic ✨</span>
          </div>
        </div>

        {/* Balloons */}
        <div className={`balloons-row ${showBalloons ? 'visible' : ''}`}>
          {BALLOONS.map((b, i) => <Balloon key={i} emoji={b} delay={i * 0.35} />)}
        </div>

        {/* CTA */}
        <div className={`cta-wrap ${showBtn ? 'visible' : ''}`}>
          <button className="btn-primary" onClick={onNext} id="btn-see-wishes">
            💌 See Your Wishes
            <span className="btn-arrow">→</span>
          </button>
        </div>

        {/* Decorative rings */}
        <div className="deco-ring ring-1" />
        <div className="deco-ring ring-2" />
        <div className="deco-ring ring-3" />
      </div>

      {/* ── ScrollVelocity banner — bottom of page ── */}
      <div className={`scroll-velocity-wrap ${showScroll ? 'visible' : ''}`}>
        <ScrollVelocity
          texts={[
            '🎂  Happy Birthday Sachiiiii!  🎂',
            '✨  Wishing you all the love and happiness!  ✨',
          ]}
          velocity={70}
          className="sv-text"
          parallaxClassName="sv-parallax"
          scrollerClassName="sv-scroller"
        />
      </div>
    </section>
  );
}
