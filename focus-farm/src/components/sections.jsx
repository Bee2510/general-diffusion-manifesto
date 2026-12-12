import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { Check, Minus, Plus, ArrowRight, MessageCircle, CheckCheck } from 'lucide-react';
import { units, ways, journey, eggSizes, chats, audiences, waLink, brand } from '../data/site';
import { Art } from './Art';
import { Button, Eyebrow, FocusIn, FocusWords, SectionHead, ease } from './ui';

/* ---------- Hero viewfinder ---------- */
export function Viewfinder() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % units.length), 3600);
    return () => clearInterval(t);
  }, [paused, reduce]);
  const u = units[i];
  const time = ['06:12', '07:05', '09:40', '11:18'][i];

  return (
    <div className="viewfinder-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="viewfinder" data-tone={u.tone}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={u.id} className="vf-art"
            initial={{ opacity: 0, scale: 1.12, filter: 'blur(18px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(12px)' }}
            transition={{ duration: 0.9, ease }}>
            <Art name={u.art} title={u.name} />
          </motion.div>
        </AnimatePresence>
        <div className="vf-hud" aria-hidden="true">
          <span className="vf-rec"><i />AF · LOCKED</span>
          <span>{time}</span>
          <motion.span key={`fp-${u.id}`} className="vf-focus" initial={{ scale: 1.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 0.35, ease }} />
          <span className="vf-label">{u.tag} · {u.hud}</span>
          <div className="vf-scale">{Array.from({ length: 21 }).map((_, k) => <b key={k} />)}
            <motion.em animate={{ left: `${15 + i * 22}%` }} transition={{ duration: 0.8, ease }} />
          </div>
        </div>
        {['tl', 'tr', 'br', 'bl'].map((c) => <span key={c} className={`corner ${c}`} aria-hidden="true" />)}
      </div>
      <div className="vf-tabs" role="group" aria-label="Choose a farm unit">
        {units.map((x, k) => (
          <button key={x.id} type="button" className="vf-tab" aria-pressed={k === i} onClick={() => setI(k)}>
            {k === i ? <motion.span layoutId="vf-tab" className="vf-tab-bg" transition={{ duration: 0.35, ease }} /> : null}
            <span>{x.short}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Ear-tag unit cards ---------- */
export function PenTags() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Four units, one standard" title="Everything we raise, raised properly."
          intro="Each part of the farm has its own team, its own routine and the same rule: clean water, good feed, and nothing leaves until it is ready." />
        <div className="tags">
          {units.map((u, k) => (
            <FocusIn key={u.id} delay={k * 0.08}>
              <Link to={`/farm#${u.id}`} className="tag" data-tone={u.tone}>
                <motion.div className="tag-body" whileHover={{ rotate: k % 2 ? 2.5 : -2.5, y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
                  <span className="tag-hole" aria-hidden="true" />
                  <span className="tag-no">{u.tag}</span>
                  <Art name={u.art} className="tag-art" />
                  <h3 className="tag-name">{u.name}</h3>
                  <p className="tag-line">{u.line}</p>
                  <span className="tag-more">See the unit <ArrowRight size={16} aria-hidden="true" /></span>
                </motion.div>
              </Link>
            </FocusIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Live vs ready-to-cook switch ---------- */
export function WaySwitch() {
  const [mode, setMode] = useState('processed');
  const w = ways[mode];
  return (
    <section className="section way" data-mode={mode}>
      <div className="container way-grid">
        <div>
          <Eyebrow tone="yolk">Your bird, your way</Eyebrow>
          <div className="switch" role="radiogroup" aria-label="How do you want it?">
            {Object.entries(ways).map(([k, v]) => (
              <button key={k} type="button" role="radio" aria-checked={mode === k} className="switch-opt" onClick={() => setMode(k)}>
                {mode === k ? <motion.span layoutId="switch-thumb" className="switch-thumb" transition={{ type: 'spring', stiffness: 400, damping: 32 }} /> : null}
                <span>{v.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }} transition={{ duration: 0.45, ease }}>
              <h2 className="h2 on-dark">{w.title}</h2>
              <p className="lead on-dark-muted">{w.body}</p>
              <ul className="checks">
                {w.points.map((p) => <li key={p}><Check size={18} aria-hidden="true" />{p}</li>)}
              </ul>
              <Button href={waLink(`Hello Focus Farm, I would like to ${mode === 'live' ? 'book a farm pickup' : 'order ready-to-cook chicken/fish'}.`)} variant="yolk">{w.cta}</Button>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="way-visual" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div key={mode} className="way-art"
              initial={{ opacity: 0, rotate: -8, scale: 0.9, filter: 'blur(14px)' }}
              animate={{ opacity: 1, rotate: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, rotate: 8, scale: 0.9, filter: 'blur(14px)' }}
              transition={{ duration: 0.6, ease }}>
              <Art name={mode === 'live' ? 'broiler' : 'box'} />
              <span className="way-stamp">{mode === 'live' ? 'From the pen' : 'Packed & chilled'}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Scroll-drawn farm-to-door journey ---------- */
export function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const truckY = useTransform(draw, [0, 1], ['0%', '100%']);
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Farm to door" title="Five stops between our pens and your plate." align="center"
          intro="No middlemen and no cold chain gaps. The same people who raise your food are the ones who bring it to you." />
        <div className="journey" ref={ref}>
          <svg className="journey-line" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M20 0 C 40 100, 0 200, 20 300 S 40 500, 20 600 S 0 800, 20 1000" className="jl-bg" />
            <motion.path d="M20 0 C 40 100, 0 200, 20 300 S 40 500, 20 600 S 0 800, 20 1000" className="jl-fg" style={{ pathLength: draw }} />
          </svg>
          <motion.span className="journey-dot" style={{ top: truckY }} aria-hidden="true" />
          <ol className="journey-stops">
            {journey.map((s, k) => (
              <li key={s.k} className={`stop ${k % 2 ? 'right' : 'left'}`}>
                <FocusIn className="stop-card">
                  <span className="stop-k">{String(k + 1).padStart(2, '0')} · {s.k}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </FocusIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Egg crate builder ---------- */
const naira = (n) => `₦${n.toLocaleString('en-NG')}`;

export function EggCrate() {
  const [size, setSize] = useState('large');
  const [crates, setCrates] = useState(2);
  const s = eggSizes.find((e) => e.id === size);
  const total = s.price * crates;
  const msg = `Hello Focus Farm, I would like ${crates} crate${crates > 1 ? 's' : ''} of ${s.label.toLowerCase()} eggs (${crates * 30} eggs).`;
  return (
    <section className="section crate-sec">
      <div className="container crate-grid">
        <div>
          <SectionHead eyebrow="Build your crate" tone="yolk" title="Fresh eggs, picked this morning."
            intro="Choose a size and how many crates. We will confirm on WhatsApp and deliver, or have them ready for pickup." />
          <fieldset className="field-group">
            <legend className="label">Egg size</legend>
            <div className="chips">
              {eggSizes.map((e) => (
                <label key={e.id} className={`chip ${size === e.id ? 'is-on' : ''}`}>
                  <input type="radio" name="egg-size" value={e.id} checked={size === e.id} onChange={() => setSize(e.id)} />
                  {e.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field-group">
            <span className="label" id="crate-label">Crates (30 eggs each)</span>
            <div className="stepper" role="group" aria-labelledby="crate-label">
              <button type="button" aria-label="Remove a crate" onClick={() => setCrates((c) => Math.max(1, c - 1))} disabled={crates <= 1}><Minus size={18} /></button>
              <output aria-live="polite">{crates}</output>
              <button type="button" aria-label="Add a crate" onClick={() => setCrates((c) => Math.min(20, c + 1))} disabled={crates >= 20}><Plus size={18} /></button>
            </div>
          </div>
          <div className="crate-total">
            <div>
              <span className="label">Estimated total</span>
              <motion.strong key={total} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{naira(total)}</motion.strong>
              <span className="fine">{crates * 30} eggs · sample prices, confirmed on order</span>
            </div>
            <Button href={waLink(msg)} variant="primary">Send my order</Button>
          </div>
        </div>
        <div className="tray-wrap" aria-hidden="true">
          <div className="tray">
            {Array.from({ length: 30 }).map((_, k) => (
              <span className="cell" key={k}>
                <motion.i key={`${size}-${k}`} className={`egg egg-${size}`}
                  initial={{ scale: 0, y: -20 }} animate={{ scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 18, delay: (k % 6) * 0.03 + Math.floor(k / 6) * 0.05 }} />
              </span>
            ))}
          </div>
          <AnimatePresence>
            <motion.span key={crates} className="tray-badge" initial={{ scale: 0.6, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: -6, opacity: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
              × {crates}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Festive pre-order countdown ---------- */
function nextDeadline() {
  const now = new Date();
  let d = new Date(now.getFullYear(), 11, 20, 23, 59, 59); // pre-orders close 20 Dec
  if (d < now) d = new Date(now.getFullYear() + 1, 11, 20, 23, 59, 59);
  return d;
}
function Digit({ value, label }) {
  const v = String(value).padStart(2, '0');
  return (
    <div className="cd-unit">
      <div className="cd-num">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={v} initial={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }} exit={{ y: '60%', opacity: 0 }} transition={{ duration: 0.4, ease }}>{v}</motion.span>
        </AnimatePresence>
      </div>
      <span className="cd-label">{label}</span>
    </div>
  );
}
export function Festive() {
  const deadline = useMemo(nextDeadline, []);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const diff = Math.max(0, deadline - now);
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  return (
    <section className="section festive">
      <div className="container festive-grid">
        <FocusIn className="festive-art"><Art name="turkey" /></FocusIn>
        <div>
          <Eyebrow tone="clay">Festive pre-orders</Eyebrow>
          <FocusWords text="The Christmas turkey list is open." className="h2" />
          <FocusIn as="p" className="lead" delay={0.1}>Turkeys sell out every December. Reserve yours now with a small deposit: pick your size and day, and we will have it dressed and at your door in time for the feast.</FocusIn>
          <div className="countdown" role="timer" aria-label={`Pre-orders close in ${d} days, ${h} hours`}>
            <Digit value={d} label="days" /><Digit value={h} label="hours" /><Digit value={m} label="mins" /><Digit value={s} label="secs" />
          </div>
          <Button href={waLink('Hello Focus Farm, I would like to reserve a festive turkey.')} variant="clay">Reserve my turkey</Button>
        </div>
      </div>
    </section>
  );
}

/* ---------- WhatsApp-style testimonials ---------- */
export function ChatProof() {
  return (
    <section className="section chat-sec">
      <div className="container chat-grid">
        <SectionHead eyebrow="Straight from our WhatsApp" title="Our customers say it better than we can."
          intro="Most of our orders start and end on WhatsApp. These are the kind of messages that keep us going." />
        <div className="phone">
          <div className="phone-top">
            <span className="phone-avatar" aria-hidden="true">FF</span>
            <div><strong>{brand.name}</strong><span>online</span></div>
            <MessageCircle size={20} aria-hidden="true" />
          </div>
          <motion.ul className="chat" initial="hide" whileInView="show" viewport={{ once: true, margin: '-15%' }} transition={{ staggerChildren: 0.55 }}>
            {chats.map((c, k) => (
              <motion.li key={k} className={`bubble ${c.from}`}
                variants={{ hide: { opacity: 0, y: 16, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 22 } } }}>
                {c.name ? <span className="bubble-name">{c.name}</span> : null}
                {c.text}
                {c.from === 'us' ? <CheckCheck size={14} className="ticks" aria-label="Read" /> : null}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Who we supply ---------- */
export function Audiences() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Who we feed" title="From one crate to a whole wedding." />
        <div className="aud">
          {audiences.map((a, k) => (
            <motion.div key={a.t} className={`aud-item ${open === k ? 'is-open' : ''}`} onMouseEnter={() => setOpen(k)}
              layout transition={{ duration: 0.5, ease }}>
              <h3>
                <button type="button" className="aud-btn" onClick={() => setOpen(k)} aria-expanded={open === k} aria-controls={`aud-${k}`}>
                  <span className="aud-k">0{k + 1}</span>
                  <motion.span layout="position" className="aud-t">{a.t}</motion.span>
                </button>
              </h3>
              <AnimatePresence>
                {open === k ? (
                  <motion.p id={`aud-${k}`} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)', transition: { delay: 0.15 } }} exit={{ opacity: 0 }}>{a.d}</motion.p>
                ) : null}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */
export function CtaBand({ title = 'Your next order is one message away.', body = 'Tell us what you need on WhatsApp. We will confirm the price, the weight and the delivery day, usually within the hour.' }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <FocusWords text={title} className="h2 on-dark" />
        <FocusIn as="p" className="lead on-dark-muted" delay={0.1}>{body}</FocusIn>
        <FocusIn className="cta-actions" delay={0.2}>
          <Button href={waLink('Hello Focus Farm, I would like to place an order.')} variant="yolk">Order on WhatsApp</Button>
          <Button to="/farm" variant="ghost-dark">Explore the farm</Button>
        </FocusIn>
      </div>
    </section>
  );
}
