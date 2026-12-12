import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, animate, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export const ease = [0.22, 1, 0.36, 1];

// Signature reveal: content "comes into focus" (blur to sharp) as it enters.
export function FocusIn({ children, delay = 0, y = 24, as = 'div', className, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  );
}

// Headline whose words focus in one after another.
export function FocusWords({ text, as = 'h2', className, delay = 0 }) {
  const M = motion[as];
  const words = text.split(' ');
  return (
    <M className={className} aria-label={text}
      initial="hide" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      {words.map((w, i) => (
        <motion.span key={i} aria-hidden="true" className="word"
          variants={{
            hide: { opacity: 0, filter: 'blur(12px)', y: '0.3em' },
            show: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.7, ease } },
          }}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </M>
  );
}

// Camera-style focus brackets that snap in around their content.
export function FocusFrame({ children, className = '', tone = 'yolk' }) {
  const corner = {
    hide: { opacity: 0, scale: 1.25 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease } },
  };
  return (
    <motion.div className={`focus-frame ${className}`} initial="hide" whileInView="show" viewport={{ once: true }}
      style={{ '--frame': `var(--${tone})` }}>
      {children}
      {['tl', 'tr', 'br', 'bl'].map((c) => (
        <motion.span key={c} className={`corner ${c}`} variants={corner} aria-hidden="true" />
      ))}
    </motion.div>
  );
}

export function Counter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return <span ref={ref}>{prefix}{n.toLocaleString('en-NG')}{suffix}</span>;
}

export function Marquee({ items, speed = 40, className = '' }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div className={`marquee ${className}`}>
      <motion.div className="marquee-track"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}>
        {row.map((it, i) => (
          <span className="marquee-item" key={i} aria-hidden={i >= items.length}>{it}</span>
        ))}
      </motion.div>
    </div>
  );
}

export function Button({ to, href, children, variant = 'primary', icon = true, ...rest }) {
  const cls = `btn btn-${variant}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon ? <ArrowUpRight size={18} aria-hidden="true" className="btn-icon" /> : null}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function Eyebrow({ children, tone }) {
  return <p className="eyebrow" data-tone={tone}><span className="dot" aria-hidden="true" />{children}</p>;
}

export function SectionHead({ eyebrow, title, intro, align = 'left', tone }) {
  return (
    <div className={`section-head ${align === 'center' ? 'center' : ''}`}>
      {eyebrow ? <FocusIn><Eyebrow tone={tone}>{eyebrow}</Eyebrow></FocusIn> : null}
      <FocusWords text={title} className="h2" />
      {intro ? <FocusIn delay={0.15} as="p" className="lead">{intro}</FocusIn> : null}
    </div>
  );
}
