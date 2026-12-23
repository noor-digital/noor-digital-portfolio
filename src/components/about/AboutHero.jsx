import { useEffect, useState } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { aboutPage, site } from '../../data/site.js';
import { withBase } from '../../lib/projectsUtil.js';
import useFitScale from '../../hooks/useFitScale.js';
import Cta from '../home/Cta.jsx';
import LiveClock from '../LiveClock.jsx';
import HeroStage from './HeroStage.jsx';

// Hero tenant sur un seul écran (voir useFitScale) : nom, technologie qui alterne, repères, actions et illustration.
export default function AboutHero({ onScrollDown }) {
  const t = aboutPage;
  const reduce = useReducedMotion();
  const { stage, fit, scale } = useFitScale();
  const [index, setIndex] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 20 });
  const smy = useSpring(my, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (reduce) return undefined;
    const timer = setInterval(() => setIndex((n) => (n + 1) % t.role.words.length), 2400);
    return () => clearInterval(timer);
  }, [reduce, t]);

  // Halo et parallaxe qui suivent la souris.
  const move = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    mx.set(x / box.width - 0.5);
    my.set(y / box.height - 0.5);
  };

  return (
    <section id="ab-hero" className="cth cth--about" aria-label="Présentation" onPointerMove={move}>
      <div className="cth__bg" aria-hidden="true">
        <div className="cth__aurora" />
        <div className="cth__spot" />
      </div>

      <div className="cth__stage" ref={stage}>
        <div className="cth__fit" ref={fit} style={{ transform: `scale(${scale})` }}>
          <div className="cth__copy">
            <p className="cth__status">
              <span>{t.kicker}</span>
              <span>
                <LiveClock seconds={false} />
              </span>
            </p>
            <h1 className="cth__title">
              <span>{t.titleLines[0]}</span> <span className="cth__word">{t.titleLines[1]}</span>
            </h1>
            <p className="cth__role">
              {t.role.lead}
              <span className="visually-hidden"> : {t.role.words.join(', ')}</span>
              <b key={index} aria-hidden="true">
                {t.role.words[index]}
              </b>
            </p>
            <p className="cth__sub">{t.sub}</p>
          </div>

          <div className="cth__art">
            {site.photo ? (
              <figure className="cth__photo">
                <span aria-hidden="true" />
                <img src={withBase(site.photo.src)} alt={site.photo.alt} width="900" height="900" fetchPriority="high" />
              </figure>
            ) : (
              <HeroStage mx={smx} my={smy} parallax={!reduce} />
            )}
          </div>

          <div className="cth__foot">
            <ul className="cth__badges">
              {t.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
            <div className="cth__actions">
              <Cta to="/contact">{t.ctas.contact}</Cta>
              <Cta to="/projets" variant="ghost">
                {t.ctas.projects}
              </Cta>
              {site.cv && (
                <Cta href={withBase(site.cv)} variant="ghost" download>
                  {t.ctas.cv}
                </Cta>
              )}
              <button type="button" className="cth__down" onClick={onScrollDown} aria-label={t.scrollLabel}>
                ↓
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
