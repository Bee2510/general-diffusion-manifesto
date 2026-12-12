import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Nav, Footer } from './components/Chrome';
import Home from './pages/Home';
import About from './pages/About';
import Farm from './pages/Farm';
import Order from './pages/Order';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 350);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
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
        <ScrollManager />
        <Nav />
        <AnimatedRoutes />
        <Footer />
      </HashRouter>
    </MotionConfig>
  );
}
