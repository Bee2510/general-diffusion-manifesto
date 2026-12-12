import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { Page } from '../components/Chrome';
import { PageHero } from '../components/PageHero';
import { Art } from '../components/Art';
import { Button, Eyebrow, FocusFrame, FocusIn, FocusWords, SectionHead, ease } from '../components/ui';
import { CtaBand, Viewfinder } from '../components/sections';
import { Liquid } from '../components/effects';
import { units, processing, faqs, waLink } from '../data/site';

const sections = [...units.map((u) => ({ id: u.id, label: u.name })), { id: 'processing', label: 'Processing & delivery' }];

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

function ProduceLabel({ u }) {
  return (
    <div className="label-card" data-tone={u.tone}>
      <div className="lc-head">
        <span>Focus Farm</span>
        <span>{u.tag}</span>
      </div>
      <p className="lc-name">{u.name}</p>
      <dl className="lc-specs">
        {u.specs.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="lc-foot" aria-hidden="true">
        <span className="lc-bars">{Array.from({ length: 28 }).map((_, i) => <i key={i} style={{ width: (i * 7) % 3 + 1 }} />)}</span>
        <span>Raised in Ekpe, Lagos</span>
      </div>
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
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3, ease }} className="faq-icon"><Plus size={20} aria-hidden="true" /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div id={`faq-${k}`} className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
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
      <PageHero eyebrow="The farm" title="Four units. One farm. All of it fresh."
        intro="Broilers, eggs, turkey and catfish, plus a processing unit that turns any of them into ready-to-cook food at your door."
        aside={<Viewfinder />} />

      <div className="container farm-layout">
        <nav className="unit-index" aria-label="Farm units">
          <p className="label">On this page</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#/farm#${s.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }}
                  className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'true' : undefined}>
                  {active === s.id ? <motion.span layoutId="unit-index" className="ui-dot" transition={{ duration: 0.35, ease }} /> : null}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="units">
          {units.map((u, k) => (
            <section key={u.id} id={u.id} className={`unit ${k % 2 ? 'flip' : ''}`}>
              <FocusFrame className="unit-photo" tone={u.tone === 'cream' ? 'yolk' : u.tone}>
                <Liquid idle={u.id === 'fish' ? 7 : 0} strength={u.id === 'fish' ? 40 : 30}>
                  <div className="unit-photo-inner" data-tone={u.tone}>
                    <Art name={u.art} title={u.name} />
                    <span className="photo-note">{u.name} photo</span>
                  </div>
                </Liquid>
              </FocusFrame>
              <div className="unit-copy">
                <Eyebrow tone={u.tone}>{u.tag}</Eyebrow>
                <FocusWords text={u.name} className="h2" />
                <FocusIn as="p" className="lead">{u.body}</FocusIn>
                <FocusIn delay={0.1}><ProduceLabel u={u} /></FocusIn>
                <FocusIn delay={0.15}>
                  <Button href={waLink(`Hello Focus Farm, I would like to order from the ${u.name.toLowerCase()}.`)}>Order {u.short.toLowerCase()}</Button>
                </FocusIn>
              </div>
            </section>
          ))}

          <section id="processing" className="processing">
            <div className="proc-head">
              <Eyebrow tone="yolk">Processing & delivery</Eyebrow>
              <FocusWords text={processing.title} className="h2 on-dark" />
              <FocusIn as="p" className="lead on-dark-muted">{processing.body}</FocusIn>
            </div>
            <motion.ol className="proc-steps" initial="hide" whileInView="show" viewport={{ once: true, margin: '-10%' }} transition={{ staggerChildren: 0.15 }}>
              {processing.steps.map((s) => (
                <motion.li key={s.k} className="proc-step" variants={{ hide: { opacity: 0, y: 20, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease } } }}>
                  <span className="proc-k">{s.k}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </motion.li>
              ))}
            </motion.ol>
            <div className="proc-options">
              <p className="label on-dark-muted">Ways we can prepare it</p>
              <ul className="chips">{processing.options.map((o) => <li key={o} className="chip chip-dark">{o}</li>)}</ul>
            </div>
            <Button href={waLink('Hello Focus Farm, I would like a processed (ready-to-cook) order delivered.')} variant="yolk">Order ready-to-cook</Button>
          </section>
        </div>
      </div>

      <section className="section">
        <div className="container faq-grid">
          <SectionHead eyebrow="Good questions" title="Before you order." intro="Anything else? Ask us on WhatsApp. A real person from the farm will answer." />
          <Faq />
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}
