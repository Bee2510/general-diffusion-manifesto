import { Eyebrow, FocusIn, FocusWords } from './ui';

export function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <FocusIn><Eyebrow>{eyebrow}</Eyebrow></FocusIn>
        <FocusWords as="h1" text={title} className="h1 page-h1" delay={0.1} />
        {intro ? <FocusIn as="p" className="lead page-lead" delay={0.3}>{intro}</FocusIn> : null}
        {children}
      </div>
    </section>
  );
}
