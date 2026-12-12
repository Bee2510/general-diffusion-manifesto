import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { Menu, X, MapPin, Phone, Mail, AtSign } from 'lucide-react';
import { brand, nav, units, waLink } from '../data/site';
import { Button, ease, easeCine } from './ui';

/* Focus Farm's mark: orange arc, green check with a leaf (redrawn from the brand logo). */
export function LogoMark({ size = 36, draw = false }) {
  const d = draw ? { initial: { pathLength: 0 }, animate: { pathLength: 1 } } : {};
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="logo-mark">
      <motion.path d="M31 9.5 A16 16 0 1 0 35.5 37" fill="none" stroke="var(--accent)" strokeWidth="3.6" strokeLinecap="round" {...d} transition={{ duration: 1.1, ease }} />
      <motion.path d="M11 25 Q17 28 20 40 Q25 22 36 13" fill="none" stroke="var(--leaf)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" {...d} transition={{ duration: 1, delay: 0.3, ease }} />
      <motion.path d="M29 15 C32 6 41 3.5 46 4.5 C44 12 37 17.5 29 15Z" fill="var(--leaf)"
        initial={draw ? { scale: 0, opacity: 0 } : false} animate={{ scale: 1, opacity: 1 }} style={{ transformOrigin: '29px 15px' }} transition={{ duration: 0.6, delay: 0.9, ease }} />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${brand.name} home`}>
      <LogoMark />
      <span>Focus<em>Farm</em></span>
    </Link>
  );
}

/* Opening title sequence, once per visit. */
export function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    try { return !reduce && !sessionStorage.getItem('ff-intro'); } catch { return !reduce; }
  });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!show) return;
    document.documentElement.classList.add('is-loading');
    const t0 = performance.now();
    let raf = requestAnimationFrame(function tick(t) {
      const p = Math.min(1, (t - t0) / 1900);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { setShow(false); try { sessionStorage.setItem('ff-intro', '1'); } catch { /* private mode */ } }, 250);
    });
    return () => cancelAnimationFrame(raf);
  }, [show]);
  useEffect(() => { if (!show) document.documentElement.classList.remove('is-loading'); }, [show]);
  return (
    <AnimatePresence>
      {show ? (
        <motion.div className="preloader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 1.1, ease: easeCine }} aria-hidden="true">
          <div className="pre-center">
            <LogoMark size={72} draw />
            <div className="pre-title">
              {['Focus', 'Farm'].map((w, i) => (
                <span className="mask" key={w}><motion.span className="word" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.4 + i * 0.12, ease: easeCine }}>{w}</motion.span></span>
              ))}
            </div>
            <motion.p className="pre-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>Poultry · Fish · Crops · Processing</motion.p>
          </div>
          <span className="pre-count">{String(n).padStart(3, '0')}</span>
          <span className="pre-bar" style={{ transform: `scaleX(${n / 100})` }} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > 400 && v > prev + 2 && !open);
  });
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <motion.header className={`nav ${scrolled ? 'is-scrolled' : ''}`} animate={{ y: hidden ? '-110%' : '0%' }} transition={{ duration: 0.5, ease }}>
      <div className="container nav-inner">
        <Logo />
        <nav aria-label="Main" className="nav-links">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className="nav-link">
              {({ isActive }) => (
                <>
                  {n.label}
                  {isActive ? <motion.span layoutId="nav-pill" className="nav-pill" transition={{ duration: 0.5, ease }} /> : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="nav-cta">
          <Button href={waLink('Hello Focus Farm, I would like to place an order.')} variant="accent">Order on WhatsApp</Button>
        </div>
        <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div className="mobile-menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease: easeCine }}>
            <nav aria-label="Mobile">
              {nav.map((n, i) => (
                <span className="mask" key={n.to}>
                  <motion.span className="word" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.2 + 0.06 * i, duration: 0.8, ease: easeCine }}>
                    <NavLink to={n.to} end className="mobile-link">{n.label}</NavLink>
                  </motion.span>
                </span>
              ))}
            </nav>
            <Button href={waLink('Hello Focus Farm, I would like to place an order.')} variant="accent">Order on WhatsApp</Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-big" aria-hidden="true"><span>Farming,</span> <em>in focus.</em></div>
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-note">Poultry, fish, crops and processing from {brand.location}. Fresh food, raised with care and delivered across Lagos.</p>
          </div>
          <div>
            <h3 className="footer-h">Explore</h3>
            <ul>{nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="footer-h">The farm</h3>
            <ul>{units.map((u) => <li key={u.id}><Link to={`/farm#${u.id}`}>{u.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="footer-h">Visit or call</h3>
            <ul className="footer-contact">
              <li><MapPin size={16} aria-hidden="true" />{brand.address}</li>
              {brand.phones.map((p) => <li key={p.tel}><Phone size={16} aria-hidden="true" /><a href={`tel:${p.tel}`}>{p.display}</a></li>)}
              <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
              <li><AtSign size={16} aria-hidden="true" /><a href={brand.instagram.url} target="_blank" rel="noreferrer">{brand.instagram.handle} on Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span>Raised with care in {brand.location}.</span>
        </div>
      </div>
    </footer>
  );
}

export function Page({ children }) {
  return (
    <motion.main id="main"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      transition={{ duration: 0.6, ease }}>
      {children}
    </motion.main>
  );
}

/* A dark curtain sweeps across between pages. */
export function Curtain() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.div key={pathname} className="curtain" aria-hidden="true"
      initial={{ scaleY: 1, transformOrigin: '50% 0%' }} animate={{ scaleY: 0 }}
      transition={{ duration: 0.9, ease: easeCine, delay: 0.05 }} />
  );
}
