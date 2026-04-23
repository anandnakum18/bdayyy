import React, { useState, useCallback, Suspense, lazy } from 'react';
import CursorTrail from './components/CursorTrail';
import NavDots from './components/NavDots';
import FloatingLines from './components/FloatingLines';

// Lazy-load pages for code splitting (no blocking on initial render)
const HomePage   = lazy(() => import('./pages/HomePage'));
const WishesPage = lazy(() => import('./pages/WishesPage'));
const GiftsPage  = lazy(() => import('./pages/GiftsPage'));

const PAGES = ['home', 'wishes', 'gifts'];

// Pink-to-gold-to-mint gradient that glows on dark bg
const LINES_GRADIENT = ['#FF3B70', '#FF8FAB', '#FFB3C6', '#d4a8f5', '#b388e8', '#7fffbc', '#FFD700'];

function PageLoader() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: '3em', color: '#FF8FAB',
    }}>
      🎂
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('home');

  const navigate = useCallback((target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goNext = useCallback(() => {
    const idx = PAGES.indexOf(page);
    if (idx < PAGES.length - 1) navigate(PAGES[idx + 1]);
  }, [page, navigate]);

  const goPrev = useCallback(() => {
    const idx = PAGES.indexOf(page);
    if (idx > 0) navigate(PAGES[idx - 1]);
  }, [page, navigate]);

  return (
    <>
      {/* FloatingLines as fixed WebGL background — kept subtle so text stays readable */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.22 }}>
        <FloatingLines
          linesGradient={LINES_GRADIENT}
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[4, 7, 5]}
          lineDistance={[5, 4, 4]}
          animationSpeed={0.35}
          interactive={false}
          bendRadius={3}
          bendStrength={-0.2}
          mouseDamping={0.03}
          parallax={false}
          parallaxStrength={0.02}
          mixBlendMode="normal"
        />
      </div>
      {/* Dark overlay to ensure text readability */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'rgba(8, 0, 18, 0.55)' }} />

      <CursorTrail />
      <NavDots current={page} onNavigate={navigate} />

      <Suspense fallback={<PageLoader />}>
        {page === 'home'   && <HomePage   onNext={goNext} />}
        {page === 'wishes' && <WishesPage onNext={goNext} onPrev={goPrev} />}
        {page === 'gifts'  && <GiftsPage  onPrev={goPrev} />}
      </Suspense>
    </>
  );
}
