import { useRef } from 'react';
import { Scale, Snowflake, Truck } from 'lucide-react';
import { Page } from '../components/Chrome';
import { Button, Counter, Eyebrow, FocusIn, FocusWords, Marquee } from '../components/ui';
import { PenTags, WaySwitch, Journey, EggCrate, Festive, ChatProof, Audiences, CtaBand } from '../components/sections';
import { ExplodedStack, SpiralGallery } from '../components/effects';
import { brand, pulse, areas } from '../data/site';

export default function Home() {
  const heroRef = useRef(null);
  return (
    <Page>
      <section className="hero hero-x" ref={heroRef}>
        <div className="hero-sticky">
        <div className="container hero-grid">
          <div className="hero-copy">
            <FocusIn><Eyebrow>Poultry & fish farm · {brand.location}</Eyebrow></FocusIn>
            <FocusWords as="h1" text="Farming, in focus." className="h1" delay={0.1} />
            <FocusIn as="p" className="lead hero-lead" delay={0.35}>
              Broilers, fresh eggs, turkey and catfish, raised with care in {brand.location}. Buy them live from the farm, or let us clean, pack and deliver them to your door.
            </FocusIn>
            <FocusIn className="hero-actions" delay={0.5}>
              <Button to="/order">Start an order</Button>
              <Button to="/farm" variant="ghost">Tour the farm</Button>
            </FocusIn>
            <FocusIn as="ul" className="hero-trust" delay={0.65}>
              <li><Scale size={18} aria-hidden="true" />Weighed before it leaves</li>
              <li><Snowflake size={18} aria-hidden="true" />Processed the same day</li>
              <li><Truck size={18} aria-hidden="true" />Delivered across Lagos</li>
            </FocusIn>
          </div>
          <ExplodedStack sectionRef={heroRef} />
        </div>
        </div>
      </section>

      <section className="pulse" aria-label="The farm today">
        <div className="container pulse-inner">
          <span className="pulse-live"><i aria-hidden="true" />Farm pulse</span>
          <ul className="pulse-list">
            {pulse.map((p) => (
              <li key={p.label}><strong><Counter value={p.value} /></strong><span>{p.label}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <PenTags />
      <SpiralGallery />
      <WaySwitch />
      <Journey />
      <EggCrate />
      <Festive />
      <ChatProof />
      <Audiences />

      <section className="areas" aria-label="Delivery areas">
        <p className="areas-title">We deliver to</p>
        <Marquee items={areas} speed={45} />
      </section>

      <CtaBand />
    </Page>
  );
}
