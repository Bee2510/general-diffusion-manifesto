import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Page } from '../components/Chrome';
import { Button, Eyebrow, FocusIn, FocusWords, Marquee, Photo, ScrollWords, img, introDelay } from '../components/ui';
import { ExplodedStack, SpiralGallery, UnitsAccordion } from '../components/effects';
import { WaySwitch, ProductReel, EggCrate, Festive, Audiences, Recognition, CtaBand } from '../components/sections';
import { brand, statement, products } from '../data/site';

export default function Home() {
  const heroRef = useRef(null);
  const [d] = useState(introDelay);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end end'] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const copyY = useTransform(scrollYProgress, [0, 0.8], ['0%', '-18%']);
  const copyFade = useTransform(scrollYProgress, [0.55, 0.9], [1, 0.15]);

  return (
    <Page>
      <section className="hero-x" ref={heroRef}>
        <div className="hero-sticky">
          <motion.div className="hero-bg" style={{ scale: bgScale }} aria-hidden="true">
            <img src={img('founder.jpg')} alt="" />
          </motion.div>
          <div className="container hero-grid">
            <motion.div className="hero-copy" style={{ y: copyY, opacity: copyFade }}>
              <FocusIn delay={d}><Eyebrow>Poultry · Fish · Crops · Processing — {brand.location}</Eyebrow></FocusIn>
              <FocusWords as="h1" text="Farming, in focus." className="h1" delay={d + 0.1} immediate />
              <FocusIn as="p" className="lead hero-lead" delay={d + 0.5}>
                Fresh eggs, broilers, fish and crops from our farm in {brand.location}, sold live, or processed, packed and delivered to your door.
              </FocusIn>
              <FocusIn className="hero-actions" delay={d + 0.7}>
                <Button to="/order" variant="accent">Start an order</Button>
                <Button to="/farm" variant="ghost">Tour the farm</Button>
              </FocusIn>
            </motion.div>
            <ExplodedStack sectionRef={heroRef} />
          </div>
          <div className="letterbox top" aria-hidden="true" /><div className="letterbox bottom" aria-hidden="true" />
        </div>
      </section>

      <section className="section statement">
        <div className="container">
          <FocusIn><Eyebrow>Who we are</Eyebrow></FocusIn>
          <ScrollWords text={statement} />
        </div>
      </section>

      <section className="band" aria-label="The layer house">
        <Photo src="layers.jpg" alt="Rows of laying hens in the Focus Farm layer house" className="band-photo" parallax={12} cursor="" />
        <div className="band-caption container">
          <FocusWords text="Raised with care, every single day." className="h2" />
        </div>
      </section>

      <UnitsAccordion />
      <SpiralGallery />
      <WaySwitch />
      <ProductReel />
      <EggCrate />
      <Festive />
      <Audiences />
      <Recognition />

      <section className="marquee-sec" aria-label="What we sell">
        <Marquee items={products.map((p) => p.name)} speed={55} />
      </section>

      <CtaBand />
    </Page>
  );
}
