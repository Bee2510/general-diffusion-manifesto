import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { brand, nav, units, waLink } from '../data/site';
import { LogoMark } from './Art';
import { Button, ease } from './ui';

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${brand.name} home`}>
      <LogoMark />
      <span>Focus<em>Farm</em></span>
    </Link>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <Logo />
        <nav aria-label="Main" className="nav-links">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className="nav-link">
              {({ isActive }) => (
                <>
                  {n.label}
                  {isActive ? <motion.span layoutId="nav-pill" className="nav-pill" transition={{ duration: 0.4, ease }} /> : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="nav-cta">
          <Button href={waLink('Hello Focus Farm, I would like to place an order.')} variant="primary">Order on WhatsApp</Button>
        </div>
        <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
            <nav aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.05, ease }}>
                  <NavLink to={n.to} end className="mobile-link">{n.label}</NavLink>
                </motion.div>
              ))}
            </nav>
            <Button href={waLink('Hello Focus Farm, I would like to place an order.')}>Order on WhatsApp</Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-big" aria-hidden="true">Farming, in focus.</div>
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-note">Broilers, eggs, turkey and catfish from {brand.location}. Sold live or ready to cook, and delivered across Lagos.</p>
          </div>
          <div>
            <h3 className="footer-h">Explore</h3>
            <ul>{nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="footer-h">The farm</h3>
            <ul>
              {units.map((u) => <li key={u.id}><Link to={`/farm#${u.id}`}>{u.name}</Link></li>)}
              <li><Link to="/farm#processing">Processing & delivery</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-h">Visit or call</h3>
            <ul className="footer-contact">
              <li><MapPin size={16} aria-hidden="true" />{brand.address}</li>
              <li><Phone size={16} aria-hidden="true" /><a href={`tel:+${brand.whatsapp}`}>{brand.phoneDisplay}</a></li>
              <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
              <li><Clock size={16} aria-hidden="true" />{brand.hours[0][0]}, {brand.hours[0][1]}</li>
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

// Page wrapper: each page focuses in on arrival.
export function Page({ children }) {
  return (
    <motion.main id="main"
      initial={{ opacity: 0, filter: 'blur(8px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(8px)', transition: { duration: 0.25 } }}
      transition={{ duration: 0.6, ease }}>
      {children}
    </motion.main>
  );
}
