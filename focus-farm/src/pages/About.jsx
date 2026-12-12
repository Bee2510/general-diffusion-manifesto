import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Page } from '../components/Chrome';
import { PageHero } from '../components/PageHero';
import { Art } from '../components/Art';
import { Counter, FocusFrame, FocusIn, SectionHead } from '../components/ui';
import { CtaBand } from '../components/sections';
import { ImageAccordion, Liquid } from '../components/effects';
import { brand, values, milestones } from '../data/site';

// SAMPLE story: the founder can replace this copy later.
const story = [
  `Focus Farm began in 2016 with fifty broiler chicks in ${brand.location} and one simple belief from our founder, ${brand.founder.name}: raise animals properly, and people can taste the difference.`,
  'She fed them well, kept their water clean and stayed with them through every stage. The birds grew healthy, the neighbours came back for more, and fifty birds slowly became a farm.',
  'Today Focus Farm raises broilers, layers, turkey and catfish, runs its own processing unit and delivers across Lagos. The farm has grown a lot. The rule has not changed: stay focused on doing it right.',
];

export default function About() {
  const rail = useRef(null);
  const { scrollXProgress } = useScroll({ container: rail });
  const bar = useSpring(scrollXProgress, { stiffness: 120, damping: 24 });

  return (
    <Page>
      <PageHero eyebrow="Our story" title="It started with fifty birds and a promise."
        intro="Meet the farm, the founder and the simple rules behind every egg, bird and fish we sell." />

      <section className="section story">
        <div className="container story-grid">
          <div>
            <FocusFrame className="portrait" tone="yolk">
              <Liquid>
                <div className="portrait-inner">
                  <Art name="eggs" />
                  <span className="photo-note">Founder photo</span>
                </div>
              </Liquid>
            </FocusFrame>
            <div className="portrait-cap"><strong>{brand.founder.name}</strong><span>{brand.founder.role}</span></div>
          </div>
          <div className="story-copy">
            {story.map((p, k) => <FocusIn as="p" key={k} delay={k * 0.1} className={k === 0 ? 'story-first' : ''}>{p}</FocusIn>)}
          </div>
        </div>
      </section>

      <section className="section letter-sec">
        <div className="container">
          <FocusIn className="letter" y={40}>
            <span className="letter-stamp" aria-hidden="true">Ekpe · Lagos</span>
            <p className="letter-hi">A note from Olaitan</p>
            <p>When people ask why the farm is called Focus, I tell them it is a reminder.</p>
            <p>Farming is full of shortcuts: cheaper feed, skipped vaccines, birds sold before they are ready. Each one saves a little money and costs a lot of trust. We do not take them.</p>
            <p>Every crate of eggs and every bird that leaves this farm carries my name. I want you to be proud to serve it to your family.</p>
            <p>Thank you for trusting us with your table.</p>
            <p className="signature">Olaitan</p>
          </FocusIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What focus means here" title="Four rules we never bend." />
          <ol className="values">
            {values.map((v, k) => (
              <FocusIn as="li" key={v.t} delay={k * 0.06} className="value">
                <span className="value-k">0{k + 1}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </FocusIn>
            ))}
          </ol>
        </div>
      </section>

      <ImageAccordion />

      <section className="section timeline-sec">
        <div className="container">
          <SectionHead eyebrow="How we grew" title="From a backyard to a Lagos supplier." intro="Scroll sideways through the years." />
        </div>
        <div className="rail" ref={rail} tabIndex={0} aria-label="Farm timeline">
          {milestones.map((m, k) => (
            <motion.article key={m.y} className="milestone" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, root: rail }} transition={{ delay: k * 0.05 }}>
              <span className="ms-year">{m.y}</span>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
            </motion.article>
          ))}
        </div>
        <div className="container"><div className="rail-bar"><motion.span style={{ scaleX: bar }} /></div></div>
      </section>

      {/* SAMPLE figures: update with the farm's real numbers. */}
      <section className="numbers" aria-label="Focus Farm in numbers">
        <div className="container numbers-grid">
          {[
            [10, '+', 'years of farming'],
            [4, '', 'farm units'],
            [5000, '+', 'birds raised each cycle'],
            [300, '+', 'regular customers'],
          ].map(([v, s, l]) => (
            <FocusIn key={l} className="num"><strong><Counter value={v} suffix={s} /></strong><span>{l}</span></FocusIn>
          ))}
        </div>
      </section>

      <CtaBand title="Come and see the farm for yourself." body={`Visits are welcome by appointment. See the pens, meet the team and pick your birds in ${brand.location}.`} />
    </Page>
  );
}
