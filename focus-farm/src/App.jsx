import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Nav, Footer, Preloader, Curtain } from './components/Chrome';
import { Cursor, SmoothScroll, scrollToEl, scrollToY } from './components/ui';
import Home from './pages/Home';
import About from './pages/About';
import Farm from './pages/Farm';
import Order from './pages/Order';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    scrollToY(0);
    if (hash) {
      const t = setTimeout(() => { const el = document.getElementById(hash.slice(1)); if (el) scrollToEl(el); }, 700);
      return () => clearTimeout(t);
    }
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/farm" element={<Farm />} />
        <Route path="/order" element={<Order />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <button type="button" className="skip-link" onClick={() => {
          const m = document.getElementById('main');
          if (m) { m.setAttribute('tabindex', '-1'); m.focus(); }
        }}>Skip to content</button>
        <SmoothScroll />
        <ScrollManager />
        <Preloader />
        <Curtain />
        <Nav />
        <AnimatedRoutes />
        <Footer />
        <Cursor />
      </HashRouter>
    </MotionConfig>
  );
}
