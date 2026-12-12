import { useEffect, useId, useRef, useState } from 'react';
import {
  motion, AnimatePresence, animate, useMotionValue, useMotionValueEvent,
  useReducedMotion, useScroll, useSpring, useTransform,
} from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { units, moments } from '../data/site';
import { SectionHead, ease, easeCine, img } from './ui';

export function useMedia(query) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches;
  const [match, setMatch] = useState(get);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

/* =====================================================================
   1. Exploded view: the farm's five units as photo plates that separate
   ===================================================================== */
function Plate({ u, i, n, spread, reveal }) {
  const y = useTransform(spread, (s) => (i - (n - 1) / 2) * s);
  const lineScale = useTransform(reveal, [0, 1], [0, 1]);
  return (
    <motion.div className="x-layer" style={{ zIndex: 10 - i }}
      initial={{ opacity: 0, y: -220 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.3, delay: 0.5 + (n - i) * 0.12, ease: easeCine }}>
      <motion.div className="x-layer-inner" style={{ y }}>
        <div className="x-plate-wrap">
          <div className="x-plate"><img src={img(u.photo)} alt="" draggable="false" /></div>
        </div>
        <motion.div className="x-label" style={{ opacity: reveal }}>
          <motion.span className="x-line" style={{ scaleX: lineScale }} aria-hidden="true" />
          <span className="x-tag">Unit {u.tag}</span>
          <strong>{u.name}</strong>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function ExplodedStack({ sectionRef }) {
  const desktop = useMedia('(min-width: 901px)');
  const reduce = useReducedMotion();
  const stackRef = useRef(null);
  const { scrollYProgress: pSection } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const { scrollYProgress: pStack } = useScroll({ target: stackRef, offset: ['start 85%', 'center 35%'] });
  const p = useSpring(desktop ? pSection : pStack, { stiffness: 170, damping: 34, mass: 0.25, restDelta: 0.0005 });
  const done = useMotionValue(1);
  const progress = reduce ? done : p;
  const [min, max] = desktop ? [34, 112] : [24, 74];
  const spread = useTransform(progress, [0, 0.7], [min, max]);
  const reveal = useTransform(progress, [0.2, 0.6], [0, 1]);
  const tilt = useTransform(progress, [0, 1], [0, -6]);
  const hint = useTransform(progress, [0, 0.12], [1, 0]);

  return (
    <div className="x-wrap" ref={stackRef}>
      <motion.div className="x-stack" style={{ rotate: tilt }} role="img"
        aria-label="An exploded view of Focus Farm's five units: broilers, layers and eggs, fish and seafood, crops, and processing.">
        {units.map((u, i) => <Plate key={u.id} u={u} i={i} n={units.length} spread={spread} reveal={reveal} />)}
      </motion.div>
      <motion.p className="x-hint" style={{ opacity: hint }} aria-hidden="true"><span />Scroll to open the farm</motion.p>
    </div>
  );
}

/* =====================================================================
   2. Liquid distortion: an SVG displacement ripple, on hover or always on
   ===================================================================== */
export function Liquid({ children, className = '', strength = 34, idle = 0 }) {
  const id = `liquid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const reduce = useReducedMotion();
  const turb = useRef(null);
  const disp = useRef(null);
  const scale = useMotionValue(reduce ? 0 : idle);
  const [active, setActive] = useState(!reduce && idle > 0);

  useMotionValueEvent(scale, 'change', (v) => {
    disp.current?.setAttribute('scale', v.toFixed(2));
    const on = v > 0.3;
    setActive((a) => (a === on ? a : on));
  });

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const k = (t - t0) / 1000;
      turb.current?.setAttribute('baseFrequency', `${(0.011 + Math.sin(k * 1.1) * 0.003).toFixed(4)} ${(0.028 + Math.cos(k * 0.8) * 0.007).toFixed(4)}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const to = (v, d) => { if (!reduce) animate(scale, v, { duration: d, ease }); };

  return (
    <>
      <svg className="svg-defs" aria-hidden="true" focusable="false">
        <filter id={id} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.011 0.028" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="noise" scale={reduce ? 0 : idle} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className={`liquid ${className}`} style={{ filter: active ? `url(#${id})` : 'none' }}
        onPointerEnter={() => to(strength, 0.7)} onPointerLeave={() => to(idle, 1.1)}>
        {children}
      </div>
    </>
  );
}

/* =====================================================================
   3. Spiral gallery: farm photos on a 3D helix that turns as you scroll
   ===================================================================== */
export function SpiralGallery() {
  const ref = useRef(null);
  const desktop = useMedia('(min-width: 901px)');
  const n = moments.length;
  const angle = 360 / n;
  const step = desktop ? 64 : 48;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.3, restDelta: 0.0005 });
  const f = useTransform(p, [0.04, 0.96], [0, n - 1], { clamp: true });
  const rotateY = useTransform(f, (v) => -v * angle);
  const y = useTransform(f, (v) => -v * step);
  const [cur, setCur] = useState(0);
  useMotionValueEvent(f, 'change', (v) => setCur(Math.min(n - 1, Math.max(0, Math.round(v)))));
  const m = moments[cur];

  return (
    <section className="spiral-sec" ref={ref} style={{ height: `${n * 38 + 100}vh` }} aria-label="Life on the farm gallery">
      <div className="spiral-sticky">
        <div className="container spiral-grid">
          <div className="spiral-copy">
            <SectionHead eyebrow="Life on the farm" title="A walk through Focus Farm." />
            <div className="spiral-now" aria-live="polite">
              <span className="spiral-count">{String(cur + 1).padStart(2, '0')} <i>/ {n}</i></span>
              <div className="spiral-title-wrap">
                <AnimatePresence mode="wait">
                  <motion.p key={cur} className="spiral-title" initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5, ease: easeCine }}>{m.t}</motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div className="spiral-stage" aria-hidden="true">
            <motion.div className="helix" style={{ rotateY, y }}>
              {moments.map((mo, i) => (
                <div key={i} className="helix-card" style={{ transform: `translateY(${i * step}px) rotateY(${i * angle}deg) translateZ(var(--r))` }}>
                  <img src={img(mo.photo)} alt="" loading="lazy" draggable="false" />
                  <span className="helix-t">{mo.t}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   4. Image accordion: the farm's units as photo panels that open up
   ===================================================================== */
export function UnitsAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="What we raise and grow" title="Five units. One standard of care." />
        <div className="acc">
          {units.map((u, k) => {
            const isOpen = open === k;
            return (
              <div key={u.id} className={`acc-panel ${isOpen ? 'is-open' : ''}`} onMouseEnter={() => setOpen(k)} data-cursor={isOpen ? '' : 'Open'}>
                <motion.img className="acc-img" src={img(u.photo)} alt="" loading="lazy" draggable="false"
                  animate={{ scale: isOpen ? 1 : 1.25 }} transition={{ duration: 1.2, ease }} />
                <span className="acc-shade" aria-hidden="true" />
                <h3 className="acc-h">
                  <button type="button" className="acc-btn" aria-expanded={isOpen} aria-controls={`acc-${k}`} onClick={() => setOpen(k)} onFocus={() => setOpen(k)}>
                    <span className="acc-k">{u.tag}</span>
                    <span className="acc-role">{u.name}</span>
                  </button>
                </h3>
                <AnimatePresence>
                  {isOpen ? (
                    <motion.div id={`acc-${k}`} className="acc-body"
                      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.7, ease } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                      <p>{u.line}</p>
                      <Link to={`/farm#${u.id}`} className="acc-link">Inside the unit <ArrowRight size={16} aria-hidden="true" /></Link>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
