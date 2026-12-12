import { Page } from '../components/Chrome';
import { Eyebrow, FocusIn, FocusWords, Photo, ScrollWords, SectionHead } from '../components/ui';
import { Liquid } from '../components/effects';
import { CtaBand, Recognition } from '../components/sections';
import { brand, values, vision } from '../data/site';

// Drawn from the founder's Women in Agrinnovation feature and the farm's own description.
const story = [
  `Focus Farm, also known as Fokus Royalty Farm, is an agribusiness in ${brand.location} that produces and processes agricultural produce: poultry, fish and crops.`,
  'The farm pairs efficient production with value addition. Raising the animals and growing the crops is only half the work. Processing them into dressed chicken, smoked fish and cold-pressed coconut oil means more good food reaches people, and less is lost after harvest.',
  `It is led by its founder, ${brand.founder.name}, who has been recognised with a Merit Award and celebrated as one of the women driving innovation in Nigerian agriculture.`,
];

export default function About() {
  return (
    <Page>
      <section className="about-hero">
        <Photo src="founder.jpg" alt={`${brand.founder.name}, founder of Focus Farm, in the broiler house`} className="about-hero-img" parallax={10} reveal={false} cursor="" />
        <div className="container about-hero-copy">
          <FocusIn delay={0.3}><Eyebrow>Our story</Eyebrow></FocusIn>
          <FocusWords as="h1" text="Rooted in Epe. Run with focus." className="h1" delay={0.4} immediate />
        </div>
      </section>

      <section className="section story">
        <div className="container story-grid">
          <div className="story-img">
            <Liquid>
              <Photo src="field-work.jpg" alt="Tending the crop field at Focus Farm" parallax={6} />
            </Liquid>
          </div>
          <div className="story-copy">
            <FocusIn><Eyebrow>The farm</Eyebrow></FocusIn>
            {story.map((p, k) => <FocusIn as="p" key={k} delay={k * 0.1} className={k === 0 ? 'story-first' : ''}>{p}</FocusIn>)}
          </div>
        </div>
      </section>

      <section className="section vision">
        <div className="container">
          <FocusIn><Eyebrow>The founder’s vision</Eyebrow></FocusIn>
          <ScrollWords text={`“${vision}”`} className="vision-text" />
          <FocusIn className="vision-by"><strong>{brand.founder.name}</strong><span>{brand.founder.role}, Focus Farm</span></FocusIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What guides us" title="Four commitments behind every product." />
          <ol className="values">
            {values.map((v, k) => (
              <FocusIn as="li" key={v.t} delay={k * 0.08} className="value">
                <span className="value-k">0{k + 1}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </FocusIn>
            ))}
          </ol>
        </div>
      </section>

      <section className="mosaic" aria-label="Around the farm">
        <div className="container mosaic-grid">
          {[['brooder.jpg', 'Chicks in the brooder house'], ['cucumber.jpg', 'Cucumber on the vine'], ['eggs-delivery.jpg', 'Crates of eggs ready for delivery'], ['maize.jpg', 'The maize field'], ['garden.jpg', 'The vegetable garden']].map(([src, alt], k) => (
            <Liquid key={src} className={`mosaic-${k}`}>
              <Photo src={src} alt={alt} parallax={k % 2 ? 6 : 0} />
            </Liquid>
          ))}
        </div>
      </section>

      <Recognition />

      <CtaBand title="Come and see the farm for yourself." body={`Visits are welcome by appointment at ${brand.address}.`} />
    </Page>
  );
}
