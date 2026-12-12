import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion, useMotionValue } from 'motion/react';
import { Check, Minus, Plus, ArrowUpRight } from 'lucide-react';
import { units, ways, products, eggSizes, audiences, recognition, waLink, brand } from '../data/site';
import { Button, Eyebrow, FocusIn, FocusWords, Photo, SectionHead, ease, easeCine, img } from './ui';
import { useMedia } from './effects';

/* ---------- Camera viewfinder cycling through real farm photos ---------- */
export function Viewfinder() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % units.length), 4000);
    return () => clearInterval(t);
  }, [paused, reduce]);
  const u = units[i];
  return (
    <div className="viewfinder-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="viewfinder">
        <AnimatePresence initial={false}>
          <motion.img key={u.id} src={img(u.photo)} alt={u.name} className="vf-img"
            initial={{ opacity: 0, scale: 1.15, filter: 'blur(16px)' }}
            animate={{ opacity: 1, scale: 1.02, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1.2, ease }} />
        </AnimatePresence>
        <div className="vf-hud" aria-hidden="true">
          <span className="vf-rec"><i />REC</span>
          <span className="vf-tc">FOCUS · AF-C</span>
          <motion.span key={`fp-${u.id}`} className="vf-focus" initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, delay: 0.4, ease }} />
          <span className="vf-label">Unit {u.tag} · {u.hud}</span>
        </div>
        {['tl', 'tr', 'br', 'bl'].map((c) => <span key={c} className={`corner ${c}`} aria-hidden="true" />)}
      </div>
      <div className="vf-tabs" role="group" aria-label="Choose a farm unit">
        {units.map((x, k) => (
          <button key={x.id} type="button" className="vf-tab" aria-pressed={k === i} onClick={() => setI(k)}>
            {k === i ? <motion.span layoutId="vf-tab" className="vf-tab-bg" transition={{ duration: 0.4, ease }} /> : null}
            <span>{x.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Live vs ready-to-cook switch ---------- */
export function WaySwitch() {
  const [mode, setMode] = useState('processed');
  const w = ways[mode];
  return (
    <section className="section way">
      <div className="container way-grid">
        <div>
          <Eyebrow>Your bird, your way</Eyebrow>
          <div className="switch" role="radiogroup" aria-label="How do you want it?">
            {Object.entries(ways).map(([k, v]) => (
              <button key={k} type="button" role="radio" aria-checked={mode === k} className="switch-opt" onClick={() => setMode(k)}>
                {mode === k ? <motion.span layoutId="switch-thumb" className="switch-thumb" transition={{ type: 'spring', stiffness: 380, damping: 34 }} /> : null}
                <span>{v.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease }}>
              <h2 className="h2">{w.title}</h2>
              <p className="lead">{w.body}</p>
              <ul className="checks">{w.points.map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}</ul>
              <Button href={waLink(`Hello Focus Farm, I would like to ${mode === 'live' ? 'book a farm pickup' : 'order ready-to-cook chicken or fish'}.`)} variant="accent">{w.cta}</Button>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="way-visual">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img key={mode} src={img(w.photo)} alt={mode === 'live' ? 'Live broilers in the broiler house' : 'Focus Farm premium farm-fresh chicken, packed'}
              initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.2 }} animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }} exit={{ opacity: 0.4 }}
              transition={{ duration: 1.1, ease: easeCine }} />
          </AnimatePresence>
          <span className="way-stamp">{mode === 'live' ? 'From the house' : 'Packed & sealed'}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pinned horizontal product reel ---------- */
export function ProductReel() {
  const ref = useRef(null);
  const track = useRef(null);
  const desktop = useMedia('(min-width: 901px)');
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 80));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(useSpring(scrollYProgress, { stiffness: 90, damping: 26 }), [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const zero = useMotionValue(0);

  return (
    <section ref={ref} className="reel-sec" style={{ height: desktop ? `calc(100vh + ${dist}px)` : 'auto' }} aria-label="Our products">
      <div className="reel-sticky">
        <div className="container reel-head">
          <SectionHead eyebrow="From the farm" title="Fresh, smoked, pressed and packed." />
          <div className="reel-bar" aria-hidden="true"><motion.span style={{ scaleX: desktop ? bar : zero }} /></div>
        </div>
        <motion.ul ref={track} className="reel" style={{ x: desktop ? x : zero }}>
          {products.map((p, k) => (
            <li key={p.name} className="reel-card">
              <a href={waLink(`Hello Focus Farm, I would like to order: ${p.name}.`)} target="_blank" rel="noreferrer" data-cursor="Order">
                <div className="reel-img"><img src={img(p.photo)} alt="" loading="lazy" draggable="false" /></div>
                <div className="reel-meta">
                  <span className="reel-k">{String(k + 1).padStart(2, '0')}</span>
                  <h3>{p.name}</h3>
                  <p>{p.note}</p>
                  <span className="reel-cta">Order on WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></span>
                </div>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- Egg crate builder ---------- */
export function EggCrate() {
  const [size, setSize] = useState('large');
  const [crates, setCrates] = useState(2);
  const s = eggSizes.find((e) => e.id === size);
  const msg = `Hello Focus Farm, I would like ${crates} crate${crates > 1 ? 's' : ''} of ${s.label.toLowerCase()} eggs (${crates * 30} eggs). Please send today's price.`;
  return (
    <section className="section crate-sec">
      <div className="container crate-grid">
        <div>
          <SectionHead eyebrow="Build your crate" title="Fresh eggs, collected every day."
            intro="Choose a size and how many crates. We will reply on WhatsApp with today's price and a delivery or pickup time." />
          <fieldset className="field-group">
            <legend className="label">Egg size</legend>
            <div className="chips">
              {eggSizes.map((e) => (
                <label key={e.id} className={`chip ${size === e.id ? 'is-on' : ''}`}>
                  <input type="radio" name="egg-size" value={e.id} checked={size === e.id} onChange={() => setSize(e.id)} />{e.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field-group">
            <span className="label" id="crate-label">Crates (30 eggs each)</span>
            <div className="stepper" role="group" aria-labelledby="crate-label">
              <button type="button" aria-label="Remove a crate" onClick={() => setCrates((c) => Math.max(1, c - 1))} disabled={crates <= 1}><Minus size={18} /></button>
              <output aria-live="polite">{crates}</output>
              <button type="button" aria-label="Add a crate" onClick={() => setCrates((c) => Math.min(50, c + 1))} disabled={crates >= 50}><Plus size={18} /></button>
            </div>
          </div>
          <div className="crate-total">
            <div>
              <span className="label">Your order</span>
              <motion.strong key={crates} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{crates * 30} eggs</motion.strong>
              <span className="fine">{crates} crate{crates > 1 ? 's' : ''} · {s.label.toLowerCase()} · price confirmed on WhatsApp</span>
            </div>
            <Button href={waLink(msg)} variant="accent">Send my order</Button>
          </div>
        </div>
        <div className="tray-wrap" aria-hidden="true">
          <div className="tray">
            {Array.from({ length: 30 }).map((_, k) => (
              <span className="cell" key={k}>
                <motion.i key={`${size}-${k}`} className={`egg egg-${size}`} initial={{ scale: 0, y: -24 }} animate={{ scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 20, delay: (k % 6) * 0.03 + Math.floor(k / 6) * 0.05 }} />
              </span>
            ))}
          </div>
          <motion.span key={crates} className="tray-badge" initial={{ scale: 0.6, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: -6, opacity: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>× {crates}</motion.span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Christmas countdown ---------- */
function nextChristmas() {
  const now = new Date();
  let d = new Date(now.getFullYear(), 11, 25);
  if (now > new Date(now.getFullYear(), 11, 25, 23, 59, 59)) d = new Date(now.getFullYear() + 1, 11, 25);
  return d;
}
function Digit({ value, label }) {
  const v = String(value).padStart(2, '0');
  return (
    <div className="cd-unit">
      <div className="cd-num">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={v} initial={{ y: '-70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '70%', opacity: 0 }} transition={{ duration: 0.5, ease: easeCine }}>{v}</motion.span>
        </AnimatePresence>
      </div>
      <span className="cd-label">{label}</span>
    </div>
  );
}
export function Festive() {
  const target = useMemo(nextChristmas, []);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  return (
    <section className="festive">
      <Photo src="chicken-pack.jpg" alt="Focus Farm premium farm-fresh chicken, packed and labelled" className="festive-bg" parallax={8} reveal={false} cursor="" />
      <div className="container festive-inner">
        <Eyebrow>Festive orders</Eyebrow>
        <FocusWords text="Christmas is coming. Book your chicken early." className="h2" />
        <FocusIn as="p" className="lead" delay={0.15}>Festive chicken, turkey and fish go fast every December. Send us your order and date now, and we will have it ready, dressed and packed, in time for the feast.</FocusIn>
        <div className="countdown" role="timer" aria-label={`${d} days, ${h} hours to Christmas`}>
          <Digit value={d} label="days" /><Digit value={h} label="hours" /><Digit value={m} label="mins" /><Digit value={s} label="secs" />
        </div>
        <Button href={waLink('Hello Focus Farm, I would like to book a Christmas order.')} variant="accent">Book my Christmas order</Button>
      </div>
    </section>
  );
}

/* ---------- Who we supply: list with a cursor-following photo ---------- */
export function Audiences() {
  const [hover, setHover] = useState(-1);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 26 }), sy = useSpring(y, { stiffness: 200, damping: 26 });
  const listRef = useRef(null);
  const move = (e) => {
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left); y.set(e.clientY - r.top);
  };
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Who we feed" title="From one crate to a whole wedding." />
        <div className="aud" ref={listRef} onPointerMove={move} onPointerLeave={() => setHover(-1)}>
          {audiences.map((a, k) => (
            <FocusIn key={a.t} delay={k * 0.06} className="aud-row" onPointerEnter={() => setHover(k)}>
              <span className="aud-k">0{k + 1}</span>
              <h3 className="aud-t">{a.t}</h3>
              <p className="aud-d">{a.d}</p>
            </FocusIn>
          ))}
          <motion.div className="aud-float" style={{ x: sx, y: sy }} aria-hidden="true"
            animate={{ opacity: hover >= 0 ? 1 : 0, scale: hover >= 0 ? 1 : 0.7 }} transition={{ duration: 0.35, ease }}>
            {audiences.map((a, k) => (
              <motion.img key={a.photo + k} src={img(a.photo)} alt="" animate={{ opacity: hover === k ? 1 : 0 }} transition={{ duration: 0.3 }} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Recognition ---------- */
export function Recognition() {
  const [award, feature] = recognition;
  return (
    <section className="section recog">
      <div className="container recog-grid">
        <Photo src={award.photo} alt={`${brand.founder.name} receiving a Merit Award`} className="recog-photo" parallax={6}>
          <figcaption>{brand.founder.name} receiving a Merit Award</figcaption>
        </Photo>
        <div>
          <SectionHead eyebrow="Recognition" title="Honoured for farming that feeds Lagos." />
          <ul className="recog-list">
            {[award, feature].map((r, k) => (
              <FocusIn as="li" key={r.t} delay={k * 0.1}>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </FocusIn>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */
export function CtaBand({ title = 'Your next order is one message away.', body = 'Tell us what you need on WhatsApp. We will confirm the price, the weight and the delivery day.' }) {
  return (
    <section className="cta-band">
      <Photo src="crop-team.jpg" alt="" className="cta-bg" parallax={10} reveal={false} cursor="" />
      <div className="container cta-inner">
        <FocusWords text={title} className="h2 cta-h" />
        <FocusIn as="p" className="lead" delay={0.15}>{body}</FocusIn>
        <FocusIn className="cta-actions" delay={0.25}>
          <Button href={waLink('Hello Focus Farm, I would like to place an order.')} variant="accent">Order on WhatsApp</Button>
          <Button href={`tel:${brand.phones[0].tel}`} variant="ghost" icon={false}>Call {brand.phones[0].display}</Button>
        </FocusIn>
      </div>
    </section>
  );
}
