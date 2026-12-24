import { useEffect, useState } from 'react';
import { useMotionValue, useReducedMotion } from 'motion/react';
import { contactPage, site } from '../../data/site.js';
import useFitScale from '../../hooks/useFitScale.js';
import useCopy from '../../hooks/useCopy.js';
import LiveClock from '../LiveClock.jsx';
import MangaSky from '../MangaSky.jsx';
import ContactArt from './ContactArt.jsx';
import HeroComposer from './HeroComposer.jsx';
import { MailIcon, WhatsappIcon } from '../home/HomeIcons.jsx';
import ServicesIcon from '../services/ServicesIcons.jsx';

// Hero tenant sur un seul écran : la mise en page s'adapte à la hauteur et, en dernier recours,
// le contenu est réduit à l'échelle pour ne jamais dépasser.
export default function ContactHero({ onWrite }) {
  const t = contactPage;
  const q = t.quick;
  const reduce = useReducedMotion();
  const still = useMotionValue(0);
  const [copyState, copy] = useCopy();
  const [word, setWord] = useState(0);
  const { stage, fit, scale } = useFitScale();

  useEffect(() => {
    if (reduce) return undefined;
    const timer = setInterval(() => setWord((n) => (n + 1) % t.titleWords.length), 2600);
    return () => clearInterval(timer);
  }, [reduce, t]);

  // Halo qui suit le curseur.
  const spot = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`);
  };

  const phone = site.whatsapp?.replace(/\D/g, '');

  return (
    <section id="ct-hero" className="cth" aria-label="Contact" onPointerMove={spot}>
      <div className="cth__bg" aria-hidden="true">
        <MangaSky word="Contact" />
        <div className="cth__aurora" />
        <div className="cth__spot" />
        <ContactArt mx={still} parallax={false} />
      </div>

      <svg className="plane" viewBox="0 0 48 40" aria-hidden="true">
        <path d="M0 18 48 0 36 40 22 28 14 36 14 25 38 8 10 22Z" />
      </svg>
      <svg className="plane" viewBox="0 0 48 40" aria-hidden="true">
        <path d="M0 18 48 0 36 40 22 28 14 36 14 25 38 8 10 22Z" />
      </svg>

      <div className="cth__stage" ref={stage}>
        <div className="cth__fit" ref={fit} style={{ transform: `scale(${scale})` }}>
          <div className="cth__copy">
            <p className="cth__status">
              {site.availability && (
                <span className="cth__live">
                  <i aria-hidden="true" />
                  {site.availability}
                </span>
              )}
              <span>
                <LiveClock seconds={false} /> {t.gmt}
              </span>
            </p>
            <h1 className="cth__title" aria-label={`${t.titleLead} ${t.titleMid} ${t.titleAccent}`}>
              <span aria-hidden="true">
                {t.titleLead} {t.titleMid}
              </span>
              <span className="cth__word" key={word} aria-hidden="true">
                {t.titleWords[word]}
              </span>
            </h1>
            <p className="cth__sub">{t.intro}</p>
          </div>

          <div className="cth__card">
            <HeroComposer />
          </div>

          <ul className="cth__dock" aria-label={q.label}>
            <li>
              <a href={`mailto:${site.email}`} onClick={() => copy(site.email)}>
                <MailIcon size={22} />
                <span>{copyState === 'copied' ? q.email.copied : q.email.title}</span>
              </a>
            </li>
            {phone && (
              <li>
                <a href={`https://wa.me/${phone}?text=${encodeURIComponent(q.whatsapp.message)}`} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon size={22} />
                  <span>{q.whatsapp.title}</span>
                  <span className="visually-hidden"> {q.newTab}</span>
                </a>
              </li>
            )}
            <li>
              <button type="button" onClick={onWrite}>
                <ServicesIcon name="chat" size={22} className="nh-sv-ico" />
                <span>{q.form.title}</span>
              </button>
            </li>
          </ul>
          <p className="visually-hidden" role="status">
            {copyState === 'copied' ? q.email.copied : copyState === 'error' ? q.email.copyError : ''}
          </p>
        </div>
      </div>
    </section>
  );
}
