import { Eyebrow, FocusIn, FocusWords } from './ui';

export function PageHero({ eyebrow, title, intro, children, aside }) {
  return (
    <section className="page-hero">
      <div className={`container ${aside ? 'page-hero-grid' : ''}`}>
        <div>
          <FocusIn><Eyebrow>{eyebrow}</Eyebrow></FocusIn>
          <FocusWords as="h1" text={title} className="h1 page-h1" delay={0.3} immediate />
          {intro ? <FocusIn as="p" className="lead page-lead" delay={0.3}>{intro}</FocusIn> : null}
          {children}
        </div>
        {aside ? <FocusIn delay={0.2} y={40}>{aside}</FocusIn> : null}
      </div>
    </section>
  );
}
