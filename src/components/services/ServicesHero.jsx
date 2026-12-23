import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { servicesPage } from '../../data/site.js';
import useFitScale from '../../hooks/useFitScale.js';
import Cta from '../home/Cta.jsx';
import StatsStrip from './StatsStrip.jsx';

const STEP = 3600;

// Hero sur un écran : le mot du titre pilote une démo en direct (un site qui convainc, s'adapte, dure).
export default function ServicesHero({ onGo }) {
  const { hero } = servicesPage;
  const reduce = useReducedMotion();
  const { stage, fit, scale } = useFitScale();
  const [step, setStep] = useState(0);

  // Relancé à chaque changement : un clic sur un onglet repart pour un cycle complet.
  useEffect(() => {
    if (reduce) return undefined;
    const timer = setTimeout(() => setStep((n) => (n + 1) % hero.words.length), STEP);
    return () => clearTimeout(timer);
  }, [step, reduce, hero]);

  const move = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--rx', `${(0.5 - y / box.height) * 8}deg`);
    el.style.setProperty('--ry', `${(x / box.width - 0.5) * 12}deg`);
  };

  return (
    <>
      <section id="sv-hero" className="cth svh" aria-label="Introduction" onPointerMove={move}>
        <div className="cth__bg" aria-hidden="true">
          <div className="cth__aurora" />
          <div className="svh__floor" />
          <div className="cth__spot" />
        </div>

        <div className="cth__stage" ref={stage}>
          <div className="cth__fit" ref={fit} style={{ transform: `scale(${scale})` }}>
            <div className="cth__copy">
              <p className="cth__status">{hero.kicker}</p>
              <h1 className="cth__title" aria-label={`${hero.lead} ${hero.words.join(', ')}`}>
                <span aria-hidden="true">{hero.lead}</span>
                <span className="cth__word" key={step} aria-hidden="true">
                  {hero.words[step]}
                </span>
              </h1>
              <p className="cth__sub">{hero.sub}</p>
              <div className="cth__actions">
                <Cta to="/contact">{hero.primary}</Cta>
                <Cta
                  href="#services"
                  variant="ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    onGo('services');
                  }}
                >
                  {hero.secondary}
                </Cta>
              </div>
            </div>

            <div className="svh__demo">
              <div className="svh__win" data-step={step} aria-hidden="true">
                <div className="svh__bar">
                  <i />
                  <i />
                  <i />
                  <span>votre-site.sn</span>
                </div>
                <div className="svh__screen">
                  <div className="svh__page">
                    <b className="svh__nav" />
                    <b className="svh__h" />
                    <b className="svh__p" />
                    <b className="svh__btn" />
                    <b className="svh__c" />
                    <b className="svh__c" />
                    <b className="svh__c" />
                  </div>
                  <span className="svh__cursor" />
                  <ul className="svh__checks">
                    <li>Code structuré</li>
                    <li>Facile à modifier</li>
                    <li>Prêt à évoluer</li>
                  </ul>
                </div>
              </div>
              <div className="svh__tabs">
                {hero.words.map((word, i) => (
                  <button key={word} type="button" aria-pressed={i === step} onClick={() => setStep(i)}>
                    {word}
                    {i === step && !reduce && <i aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="svh__marquee" aria-label={`${hero.marqueeLabel} : ${hero.marquee.map((m) => m.label).join(', ')}`}>
          <div aria-hidden="true">
            {[0, 1].map((n) => (
              <p key={n}>
                {[...hero.marquee, ...hero.marquee].map((m, i) => (
                  <span key={i}>{m.label}</span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </section>
      <div className="cth-after">
        <div className="container">
          <StatsStrip />
        </div>
      </div>
    </>
  );
}
