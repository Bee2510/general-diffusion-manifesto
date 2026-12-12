import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useInView, animate, useReducedMotion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import Lenis from 'lenis';
import { ArrowUpRight } from 'lucide-react';

export const ease = [0.22, 1, 0.36, 1];
export const easeCine = [0.76, 0, 0.24, 1];
export const img = (f) => `${import.meta.env.BASE_URL}photos/${f}`;

/* Smooth, weighted scrolling (off for reduced motion). */
let lenisRef = null;
export const scrollToY = (y) => (lenisRef ? lenisRef.scrollTo(y, { immediate: true }) : window.scrollTo(0, y));
export const scrollToEl = (el) => (lenisRef ? lenisRef.scrollTo(el, { offset: -90 }) : el.scrollIntoView({ behavior: 'smooth' }));
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    // lerp-based smoothing: responsive, no lag, no overshoot
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
    lenisRef = lenis;
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef = null; };
  }, [reduce]);
  return null;
}

/* Soft reveal: fades up and comes into focus. */
export function FocusIn({ children, delay = 0, y = 28, as = 'div', className, ...rest }) {
  const M = motion[as];
  return (
    <M className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay, ease }}
      {...rest}>
      {children}
    </M>
  );
}

/* Cinematic headline: each word rises out of a mask. */
export function FocusWords({ text, as = 'h2', className, delay = 0, immediate = false }) {
  const M = motion[as];
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <M className={className} aria-label={text} initial="hide" {...trigger}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="mask" aria-hidden="true">
            <motion.span className="word"
              variants={{ hide: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 1.1, ease: easeCine } } }}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </M>
  );
}

/* Image that wipes open and settles from a slow zoom; optional parallax. */
export function Photo({ src, alt = '', className = '', parallax = 0, reveal = true, children, cursor = 'View', ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  return (
    <motion.figure ref={ref} className={`photo ${className}`} data-cursor={cursor}
      initial={reveal && !reduce ? { clipPath: 'inset(18% 12% 18% 12% round 28px)' } : false}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.4, ease: easeCine }} {...rest}>
      <motion.img src={img(src)} alt={alt} loading="lazy" draggable="false"
        style={parallax && !reduce ? { y, scale: 1 + parallax / 50 } : undefined}
        initial={reveal && !reduce && !parallax ? { scale: 1.3 } : false}
        whileInView={parallax ? undefined : { scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease }} />
      {children}
    </motion.figure>
  );
}

/* Paragraph whose words light up as you scroll through it. */
function LitWord({ w, i, n, progress }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, Math.min(1, start + 1.5 / n)], [0.16, 1]);
  return <motion.span style={{ opacity }}>{w} </motion.span>;
}
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={`scroll-words ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => <LitWord key={i} w={w} i={i} n={words.length} progress={scrollYProgress} />)}
      </span>
    </p>
  );
}

export function Counter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.8, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return <span ref={ref}>{prefix}{n.toLocaleString('en-NG')}{suffix}</span>;
}

export function Marquee({ items, speed = 40, className = '' }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div className={`marquee ${className}`}>
      <motion.div className="marquee-track" animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}>
        {row.map((it, i) => <span className="marquee-item" key={i} aria-hidden={i >= items.length}>{it}</span>)}
      </motion.div>
    </div>
  );
}

export function Button({ to, href, children, variant = 'primary', icon = true, ...rest }) {
  const cls = `btn btn-${variant}`;
  const inner = (
    <>
      <span className="btn-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>
      {icon ? <span className="btn-icon"><ArrowUpRight size={16} aria-hidden="true" /></span> : null}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function Eyebrow({ children }) {
  return <p className="eyebrow"><span className="dot" aria-hidden="true" />{children}</p>;
}

export function SectionHead({ eyebrow, title, intro, align = 'left' }) {
  return (
    <div className={`section-head ${align === 'center' ? 'center' : ''}`}>
      {eyebrow ? <FocusIn><Eyebrow>{eyebrow}</Eyebrow></FocusIn> : null}
      <FocusWords text={title} className="h2" />
      {intro ? <FocusIn delay={0.2} as="p" className="lead">{intro}</FocusIn> : null}
    </div>
  );
}

/* Custom cursor: a dot plus a ring that grows into a label over images. */
export function Cursor() {
  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
  const reduce = useReducedMotion();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });
  const [label, setLabel] = useState('');
  const [hover, setHover] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setLabel(''); setHover(false); }, [pathname]);
  useEffect(() => {
    if (!fine || reduce) return;
    document.documentElement.classList.add('has-cursor');
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target.closest?.('[data-cursor], a, button, label, input, textarea');
      setLabel(t?.dataset?.cursor || '');
      setHover(!!t);
    };
    window.addEventListener('pointermove', move);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.classList.remove('has-cursor'); };
  }, [fine, reduce, x, y]);
  if (!fine || reduce) return null;
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden="true" />
      <motion.div className={`cursor-ring ${label ? 'has-label' : ''} ${hover && !label ? 'is-hover' : ''}`} style={{ x: sx, y: sy }} aria-hidden="true">
        <span className="ring-c"><span className="ring-l">{label}</span></span>
      </motion.div>
    </>
  );
}

/* Delay for hero entrances: wait for the opening sequence only when it plays. */
export function introDelay() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
    return sessionStorage.getItem('ff-intro') ? 0.15 : 2.2;
  } catch { return 0.15; }
}
