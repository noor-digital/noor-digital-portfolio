import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { projectsPage } from '../../data/site.js';
import { projects } from '../../data/projects.js';
import { withBase } from '../../lib/projectsUtil.js';
import useFitScale from '../../hooks/useFitScale.js';
import Cta from '../home/Cta.jsx';
import ProjectArt from '../home/art/ProjectArt.jsx';
import StatsStrip from './StatsStrip.jsx';
import TechMarquee from './TechMarquee.jsx';

// Hero sur un écran : carrousel 3D des projets (automatique, cliquable, glissable au doigt).
export default function ProjectsHero({ onScrollDown }) {
  const t = projectsPage;
  const reduce = useReducedMotion();
  const { stage, fit, scale } = useFitScale();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);
  const total = projects.length;
  const current = projects[active];
  const go = (n) => setActive((n + total) % total);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const timer = setTimeout(() => setActive((n) => (n + 1) % total), 3800);
    return () => clearTimeout(timer);
  }, [active, paused, reduce, total]);

  const move = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    e.currentTarget.style.setProperty('--tilt', `${(x / box.width - 0.5) * 10}deg`);
  };

  return (
    <>
      <section id="pj-hero" className="cth pjh" aria-label="Projets" onPointerMove={move}>
        <div className="cth__bg" aria-hidden="true">
          <div className="cth__aurora" />
          <div className="pjh__rays" />
          <div className="cth__spot" />
        </div>

        <div className="cth__stage" ref={stage}>
          <div className="cth__fit" ref={fit} style={{ transform: `scale(${scale})` }}>
            <div className="cth__copy">
              <p className="cth__status">{t.kicker}</p>
              <h1 className="cth__title nh-title">
                <span>{t.titleLead}</span> <span className="cth__word">{t.titleAccent}</span>
              </h1>
              <p className="cth__sub">
                {total} {t.subAfterCount}
              </p>
              <div className="cth__actions">
                <Cta
                  href="#pj-list"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollDown();
                  }}
                >
                  Voir les projets
                </Cta>
                <Cta to="/contact" variant="ghost">
                  Me contacter
                </Cta>
              </div>
            </div>

            <div
              className="pjh__show"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={(e) => {
                startX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - startX.current;
                if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
              }}
            >
              <div className="pjh__deck">
                {projects.map((p, i) => {
                  // Position relative au projet actif, en boucle : -2 … 2.
                  let pos = (i - active + total) % total;
                  if (pos > total / 2) pos -= total;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      className="pjh__card"
                      data-on={pos === 0}
                      style={{ '--p': pos, '--a': Math.abs(pos), zIndex: 10 - Math.abs(pos) }}
                      onClick={() => go(i)}
                      aria-label={p.name}
                      tabIndex={pos === 0 ? -1 : 0}
                    >
                      <span className="pjh__bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="pjh__shot">
                        {p.image ? (
                          <img src={withBase(p.image.src)} alt={p.image.alt} />
                        ) : (
                          <ProjectArt slug={p.slug} name={p.name} index={i} />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pjh__info" key={current.slug}>
                <div>
                  <b>{current.name}</b>
                  <span>{current.tech.slice(0, 3).join(' · ')}</span>
                </div>
                {current.demo && (
                  <a href={current.demo} target="_blank" rel="noopener noreferrer">
                    Démo ↗
                  </a>
                )}
              </div>

              <div className="pjh__nav">
                <button type="button" onClick={() => go(active - 1)} aria-label="Projet précédent">
                  ←
                </button>
                {projects.map((p, i) => (
                  <button key={p.slug} type="button" className="pjh__dot" aria-label={p.name} aria-current={i === active} onClick={() => go(i)}>
                    <i />
                  </button>
                ))}
                <button type="button" onClick={() => go(active + 1)} aria-label="Projet suivant">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="cth-after">
        <TechMarquee />
        <div className="container">
          <StatsStrip />
        </div>
      </div>
    </>
  );
}
