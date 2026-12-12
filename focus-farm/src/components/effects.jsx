import { useEffect, useId, useRef, useState } from 'react';
import {
  motion, AnimatePresence, animate, useMotionValue, useMotionValueEvent,
  useReducedMotion, useScroll, useSpring, useTransform,
} from 'motion/react';
import { units, moments, team } from '../data/site';
import { Art } from './Art';
import { SectionHead, ease } from './ui';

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
   1. Exploded view: the farm as a stack of layers that pull apart on scroll
   ===================================================================== */
const TILE = {
  yolk: ['#F4B41A', '#C98F0A', '#A8770A'],
  cream: ['#EADCC2', '#CDB993', '#B39F79'],
  clay: ['#D9744C', '#B9532E', '#8F3C1F'],
  pond: ['#3F8394', '#1F5E6E', '#174C59'],
  forest: ['#2F6B3E', '#1E4D2B', '#12301B'],
};
const layers = [
  ...units.map((u) => ({ id: u.id, tag: u.tag, name: u.name, tone: u.tone, art: u.art })),
  { id: 'processing', tag: 'Unit 05', name: 'Processing & delivery', tone: 'forest', art: 'box' },
];

function Tile({ tone }) {
  const [top, left, right] = TILE[tone];
  return (
    <svg viewBox="0 0 300 172" className="x-tile" aria-hidden="true">
      <path d="M10 80 L150 150 L150 170 L10 100Z" fill={left} />
      <path d="M150 150 L290 80 L290 100 L150 170Z" fill={right} />
      <path d="M150 10 L290 80 L150 150 L10 80Z" fill={top} stroke="#16241B" strokeOpacity=".25" strokeWidth="1.5" />
      <path d="M150 30 L250 80 L150 130 L50 80Z" fill="none" stroke="#FBF8F1" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="4 6" />
    </svg>
  );
}

// Each layer is drawn twice: tiles (upper ones in front, like a real stack),
// then the animals on a separate plane above every tile, so none get hidden.
function Layer({ l, i, spread, reveal, artScale, artFade, part }) {
  const y = useTransform(spread, (s) => (i - (layers.length - 1) / 2) * s);
  const lineScale = useTransform(reveal, [0, 1], [0, 1]);
  const isArt = part === 'art';
  return (
    <motion.div className={`x-layer ${isArt ? 'x-layer-art' : ''}`} style={{ zIndex: isArt ? 20 + i : 10 - i }}
      initial={{ opacity: 0, y: -160 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25 + (layers.length - i) * 0.09, ease }}>
      <motion.div className="x-layer-inner" style={{ y }}>
        {isArt ? (
          <motion.div className="x-art" style={{ scale: artScale, opacity: i === 0 ? 1 : artFade }}><Art name={l.art} /></motion.div>
        ) : (
          <>
            <Tile tone={l.tone} />
            <motion.div className="x-label" style={{ opacity: reveal }}>
              <motion.span className="x-line" style={{ scaleX: lineScale }} aria-hidden="true" />
              <span className="x-tag">{l.tag}</span>
              <strong>{l.name}</strong>
            </motion.div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export function ExplodedStack({ sectionRef }) {
  const desktop = useMedia('(min-width: 901px)');
  const reduce = useReducedMotion();
  const stackRef = useRef(null);
  // Desktop: the hero is pinned, so progress follows the whole hero section.
  // Mobile: no pinning, so progress follows the stack crossing the screen.
  const { scrollYProgress: pSection } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const { scrollYProgress: pStack } = useScroll({ target: stackRef, offset: ['start 85%', 'center 35%'] });
  const raw = desktop ? pSection : pStack;
  const p = useSpring(raw, { stiffness: 110, damping: 26, mass: 0.4 });
  const done = useMotionValue(1);
  const progress = reduce ? done : p;
  const [min, max] = desktop ? [44, 112] : [30, 74];
  const spread = useTransform(progress, [0, 0.75], [min, max]);
  const reveal = useTransform(progress, [0.18, 0.6], [0, 1]);
  const artScale = useTransform(progress, [0, 0.55], [0.62, 1]);
  const artFade = useTransform(progress, [0.12, 0.45], [0, 1]);
  const hint = useTransform(progress, [0, 0.15], [1, 0]);

  return (
    <div className="x-wrap" ref={stackRef}>
      <div className="x-stack" role="img" aria-label="An exploded view of Focus Farm: broiler house, layers and eggs, turkey yard, fish ponds, and processing and delivery.">
        {['tile', 'art'].map((part) => layers.map((l, i) => (
          <Layer key={`${part}-${l.id}`} part={part} l={l} i={i} spread={spread} reveal={reveal} artScale={artScale} artFade={artFade} />
        )))}
      </div>
      <motion.p className="x-hint" style={{ opacity: hint }} aria-hidden="true">Scroll to open up the farm</motion.p>
      {['tl', 'tr', 'br', 'bl'].map((c) => <span key={c} className={`corner ${c}`} aria-hidden="true" />)}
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
   3. Spiral gallery: cards on a 3D helix that turns as you scroll
   ===================================================================== */
export function SpiralGallery() {
  const ref = useRef(null);
  const desktop = useMedia('(min-width: 901px)');
  const n = moments.length;
  const angle = 360 / n;
  const step = desktop ? 70 : 54;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });
  const f = useTransform(p, [0.05, 0.95], [0, n - 1], { clamp: true });
  const rotateY = useTransform(f, (v) => -v * angle);
  const y = useTransform(f, (v) => -v * step);
  const [cur, setCur] = useState(0);
  useMotionValueEvent(f, 'change', (v) => setCur(Math.min(n - 1, Math.max(0, Math.round(v)))));
  const m = moments[cur];

  return (
    <section className="spiral-sec" ref={ref} style={{ height: `${n * 42 + 100}vh` }} aria-label="Life on the farm gallery">
      <div className="spiral-sticky">
        <div className="container spiral-grid">
          <div className="spiral-copy">
            <SectionHead eyebrow="Life on the farm" title="One day at Focus Farm, from first light to delivery." />
            <div className="spiral-now" aria-live="polite">
              <span className="spiral-count">{String(cur + 1).padStart(2, '0')} / {n}</span>
              <AnimatePresence mode="wait">
                <motion.div key={cur} initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
                  <span className="spiral-time">{m.time}</span>
                  <p className="spiral-title">{m.t}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="spiral-stage" aria-hidden="true">
            <motion.div className="helix" style={{ rotateY, y }}>
              {moments.map((mo, i) => (
                <div key={i} className="helix-card" data-tone={mo.tone}
                  style={{ transform: `translateY(${i * step}px) rotateY(${i * angle}deg) translateZ(var(--r))` }}>
                  <Art name={mo.art} />
                  <span className="helix-time">{mo.time}</span>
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
   4. Image accordion: photo panels that open on hover, focus or tap
   ===================================================================== */
export function ImageAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="The people behind the farm" title="Small teams, each with one job done properly." />
        <div className="acc">
          {team.map((t, k) => {
            const isOpen = open === k;
            return (
              <div key={t.role} className={`acc-panel ${isOpen ? 'is-open' : ''}`} data-tone={t.tone} onMouseEnter={() => setOpen(k)}>
                <button type="button" className="acc-btn" aria-expanded={isOpen} aria-controls={`acc-${k}`} onClick={() => setOpen(k)} onFocus={() => setOpen(k)}>
                  <span className="acc-k">0{k + 1}</span>
                  <span className="acc-role">{t.role}</span>
                </button>
                <motion.div className="acc-art" aria-hidden="true" animate={{ scale: isOpen ? 1 : 0.7, opacity: isOpen ? 1 : 0.45 }} transition={{ duration: 0.6, ease }}>
                  <Art name={t.art} />
                </motion.div>
                <AnimatePresence>
                  {isOpen ? (
                    <motion.div id={`acc-${k}`} className="acc-body"
                      initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay: 0.25, duration: 0.5, ease } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                      <span className="acc-who">{t.who}</span>
                      <p>{t.d}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
                <span className="photo-note acc-note">Team photo</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
