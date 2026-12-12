import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, AtSign } from 'lucide-react';
import { Page } from '../components/Chrome';
import { PageHero } from '../components/PageHero';
import { Button, FocusIn, ease } from '../components/ui';
import { brand, waLink } from '../data/site';

const products = ['Eggs', 'Live broilers', 'Dressed chicken', 'Turkey', 'Fresh fish', 'Smoked fish', 'Seafood', 'Cucumbers', 'Peppers', 'Coconut oil'];

export default function Order() {
  const [f, setF] = useState({ name: '', phone: '', items: [], how: 'processed', area: '', date: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (p) => setF((s) => ({ ...s, items: s.items.includes(p) ? s.items.filter((x) => x !== p) : [...s.items, p] }));

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Please tell us your name.';
    if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number we can reach you on, e.g. 0803 000 0000.';
    if (!f.items.length) e.items = 'Pick at least one thing you would like.';
    if (f.how === 'processed' && !f.area.trim()) e.area = 'Tell us where to deliver.';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    const lines = [
      `Hello ${brand.name}, I would like to place an order.`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Order: ${f.items.join(', ')}`,
      `Option: ${f.how === 'live' ? 'Live, farm pickup' : 'Ready to cook, delivered'}`,
      f.area && `Delivery area: ${f.area}`,
      f.date && `Preferred date: ${f.date}`,
      f.notes && `Notes: ${f.notes}`,
    ].filter(Boolean);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  };

  const err = (k) => errors[k] ? <p className="field-error" id={`e-${k}`}>{errors[k]}</p> : null;
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  return (
    <Page>
      <PageHero eyebrow="Order" title="Tell us what you need."
        intro="Fill this in and it opens WhatsApp with your order written out. We will reply with the price, the weight and a delivery day." />

      <section className="section order-sec">
        <div className="container order-grid">
          <FocusIn className="order-card">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="done" className="order-done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease }}>
                  <CheckCircle2 size={48} aria-hidden="true" />
                  <h2 className="h3">Your order is ready to send.</h2>
                  <p>WhatsApp should have opened in a new tab. Press send there and we will get back to you shortly.</p>
                  <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>Edit my order</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }}>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="f-name">Your name</label>
                      <input id="f-name" autoComplete="name" value={f.name} onChange={set('name')} {...aria('name')} />
                      {err('name')}
                    </div>
                    <div className="field">
                      <label htmlFor="f-phone">Phone or WhatsApp number</label>
                      <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} {...aria('phone')} />
                      {err('phone')}
                    </div>
                  </div>

                  <fieldset className="field" {...aria('items')}>
                    <legend>What would you like?</legend>
                    <div className="chips" id="f-items" tabIndex={-1}>
                      {products.map((p) => (
                        <label key={p} className={`chip ${f.items.includes(p) ? 'is-on' : ''}`}>
                          <input type="checkbox" checked={f.items.includes(p)} onChange={() => toggle(p)} />{p}
                        </label>
                      ))}
                    </div>
                    {err('items')}
                  </fieldset>

                  <fieldset className="field">
                    <legend>How do you want it?</legend>
                    <div className="chips">
                      {[['processed', 'Ready to cook, delivered'], ['live', 'Live, I will pick up']].map(([v, l]) => (
                        <label key={v} className={`chip ${f.how === v ? 'is-on' : ''}`}>
                          <input type="radio" name="how" value={v} checked={f.how === v} onChange={set('how')} />{l}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="f-area">Delivery area {f.how === 'live' ? <span className="opt">(optional)</span> : null}</label>
                      <input id="f-area" autoComplete="address-level2" placeholder="e.g. Lekki Phase 1" value={f.area} onChange={set('area')} {...aria('area')} />
                      {err('area')}
                    </div>
                    <div className="field">
                      <label htmlFor="f-date">Preferred day <span className="opt">(optional)</span></label>
                      <input id="f-date" type="date" value={f.date} onChange={set('date')} />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="f-notes">Anything else? <span className="opt">(optional)</span></label>
                    <textarea id="f-notes" rows={4} placeholder="Quantities, sizes, how you want it prepared…" value={f.notes} onChange={set('notes')} />
                    <p className="helper">For example: 4 dressed chickens cut into parts, 2 crates of large eggs.</p>
                  </div>

                  <Button type="submit">Continue on WhatsApp</Button>
                </motion.form>
              )}
            </AnimatePresence>
          </FocusIn>

          <aside className="order-side">
            <FocusIn className="visit-card" delay={0.1}>
              <div className="map" aria-hidden="true">
                <svg viewBox="0 0 300 180">
                  <path d="M0 120 C 60 100, 90 150, 150 130 S 240 90, 300 110" className="map-road" />
                  <path d="M40 0 C 60 60, 30 120, 70 180" className="map-road thin" />
                  <path d="M0 160 C 80 150, 160 175, 300 160 V180 H0z" className="map-water" />
                  <rect x="190" y="30" width="60" height="40" rx="6" className="map-plot" />
                  <rect x="200" y="78" width="40" height="28" rx="6" className="map-plot" />
                </svg>
                <span className="map-pin"><MapPin size={22} /></span>
              </div>
              <h2 className="h3">Visit the farm</h2>
              <ul className="contact-list">
                <li><MapPin size={18} aria-hidden="true" />{brand.address}</li>
                {brand.phones.map((p) => <li key={p.tel}><Phone size={18} aria-hidden="true" /><a href={`tel:${p.tel}`}>{p.display}</a></li>)}
                <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
                <li><AtSign size={18} aria-hidden="true" /><a href={brand.instagram.url} target="_blank" rel="noreferrer">{brand.instagram.handle}</a></li>
              </ul>
            </FocusIn>
            <FocusIn className="hours-card" delay={0.2}>
              <h2 className="h3"><Clock size={20} aria-hidden="true" /> Opening hours</h2>
              <dl>{brand.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
            </FocusIn>
          </aside>
        </div>
      </section>
    </Page>
  );
}
