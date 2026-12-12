import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { Page } from '../components/Chrome';
import { Button, Eyebrow, FocusIn, FocusWords, Photo, SectionHead, ease, scrollToEl } from '../components/ui';
import { CtaBand, Viewfinder } from '../components/sections';
import { Liquid } from '../components/effects';
import { units, processing, faqs, waLink, brand } from '../data/site';

const sections = [...units.map((u) => ({ id: u.id, label: u.name })), { id: 'how-it-works', label: 'How processing works' }];

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let current = sections[0].id;
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < mid) current = s.id;
      });
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return active;
}

function SpecLabel({ u }) {
  return (
    <div className="label-card">
      <div className="lc-head"><span>Focus Farm</span><span>Unit {u.tag}</span></div>
      <dl className="lc-specs">
        {u.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <div className="lc-foot"><span>{brand.address}</span></div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {faqs.map((f, k) => {
        const isOpen = open === k;
        return (
          <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={f.q}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${k}`} onClick={() => setOpen(isOpen ? -1 : k)}>
                <span>{f.q}</span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease }} className="faq-icon"><Plus size={18} aria-hidden="true" /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div id={`faq-${k}`} className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}>
                  <p>{f.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function Farm() {
  const active = useActiveSection();
  return (
    <Page>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <FocusIn delay={0.2}><Eyebrow>The farm</Eyebrow></FocusIn>
            <FocusWords as="h1" text="Five units. One farm. All of it fresh." className="h1 page-h1" delay={0.3} immediate />
            <FocusIn as="p" className="lead page-lead" delay={0.6}>Broilers, layers and eggs, fish and seafood, crops, and a processing unit that turns them into ready-to-use food at your door.</FocusIn>
          </div>
          <FocusIn delay={0.4} y={40}><Viewfinder /></FocusIn>
        </div>
      </section>

      <div className="container farm-layout">
        <nav className="unit-index" aria-label="Farm units">
          <p className="label">On this page</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#/farm#${s.id}`} onClick={(e) => { e.preventDefault(); const el = document.getElementById(s.id); if (el) scrollToEl(el); }}
                  className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'true' : undefined}>
                  {active === s.id ? <motion.span layoutId="unit-index" className="ui-dot" transition={{ duration: 0.4, ease }} /> : null}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="units">
          {units.map((u, k) => (
            <section key={u.id} id={u.id} className={`unit ${k % 2 ? 'flip' : ''}`}>
              <Liquid idle={u.id === 'fish' ? 6 : 0} strength={u.id === 'fish' ? 40 : 28} className="unit-photo">
                <Photo src={u.photo} alt={`${u.name} at Focus Farm`} parallax={8} />
              </Liquid>
              <div className="unit-copy">
                <Eyebrow>Unit {u.tag}</Eyebrow>
                <FocusWords text={u.name} className="h2" />
                <FocusIn as="p" className="lead">{u.body}</FocusIn>
                <FocusIn delay={0.1}><SpecLabel u={u} /></FocusIn>
                <FocusIn delay={0.15}>
                  <Button href={waLink(`Hello Focus Farm, I would like to order from your ${u.name.toLowerCase()} unit.`)} variant="accent">Order {u.name.toLowerCase()}</Button>
                </FocusIn>
              </div>
            </section>
          ))}

          <section id="how-it-works" className="processing">
            <div className="proc-head">
              <Eyebrow>How processing works</Eyebrow>
              <FocusWords text={processing.title} className="h2" />
              <FocusIn as="p" className="lead">{processing.body}</FocusIn>
            </div>
            <motion.ol className="proc-steps" initial="hide" whileInView="show" viewport={{ once: true, margin: '-10%' }} transition={{ staggerChildren: 0.15 }}>
              {processing.steps.map((s) => (
                <motion.li key={s.k} className="proc-step" variants={{ hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}>
                  <span className="proc-k">{s.k}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </motion.li>
              ))}
            </motion.ol>
            <div className="proc-options">
              <p className="label">What we prepare</p>
              <ul className="chips">{processing.options.map((o) => <li key={o} className="chip chip-static">{o}</li>)}</ul>
            </div>
            <Button href={waLink('Hello Focus Farm, I would like a processed (ready-to-cook) order delivered.')} variant="accent">Order ready-to-cook</Button>
          </section>
        </div>
      </div>

      <section className="section">
        <div className="container faq-grid">
          <SectionHead eyebrow="Good questions" title="Before you order." intro="Anything else? Ask us on WhatsApp and someone from the farm will reply." />
          <Faq />
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}
