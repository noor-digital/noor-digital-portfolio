import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { EASE } from '../../lib/motion.js';
import { valuesSection } from '../../data/values.js';
import useSpotlight from '../../hooks/useSpotlight.js';
import Reveal from '../Reveal.jsx';
import { LightRosette, OrnamentRule } from '../islamic/Geometry.jsx';

const AUTOPLAY_MS = 7000;

// ── Bureau (≥ 900 px) : la scène des valeurs ─────────────────────────────────────────────────
// À gauche, les quatre valeurs en liste ; à droite, une grande scène : le mot arabe en très grand (léger effet de
// profondeur qui suit la souris), une rosace qui tourne d’un cran à chaque valeur, puis le sens et le texte.
// La scène défile seule (barre de progression sous la valeur active) tant qu’on ne la touche pas : elle se met en
// pause au survol, s’arrête dès qu’on choisit une valeur (clic ou clavier) et ne démarre pas hors de l’écran.
// Mouvement réduit : aucun défilement automatique.
function ValuesShowcase({ items }) {
  const uid = useId();
  const reduce = useReducedMotion();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const tabRefs = useRef([]);
  const timer = useRef(0);
  const inView = useInView(rootRef, { margin: '-12% 0px -12% 0px' });
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [manual, setManual] = useState(false);
  useSpotlight(stageRef, { normalized: true });
  useEffect(() => () => clearTimeout(timer.current), []);

  const autoplay = !reduce && !manual;
  const running = autoplay && inView && !hovering;
  const item = items[active];

  function choose(i, { user = false, focus = false } = {}) {
    setActive(i);
    if (user) setManual(true);
    if (focus) tabRefs.current[i]?.focus();
  }

  // Souris : la valeur s’ouvre au survol, après un court délai d’intention.
  function intent(i) {
    return (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setActive(i), 110);
    };
  }

  function onKeyDown(e) {
    const last = items.length - 1;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    choose(next, { user: true, focus: true });
  }

  const enter = (delay) =>
    reduce
      ? { initial: false }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <Reveal
      className="vs"
      delay={0.08}
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
      onPointerLeave={() => {
        clearTimeout(timer.current);
        setHovering(false);
      }}
      style={{ '--vs-ms': `${AUTOPLAY_MS}ms` }}
    >
      <div className="vs__rail" role="tablist" aria-orientation="vertical" aria-label={valuesSection.title} onKeyDown={onKeyDown}>
        {items.map((it, i) => {
          const selected = i === active;
          return (
            <button
              key={it.key}
              type="button"
              role="tab"
              id={`${uid}-t-${it.key}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              className="vs__row"
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              onClick={() => choose(i, { user: true })}
              onPointerEnter={intent(i)}
            >
              <span className="vs__row-txt">
                <span className="vs__row-name">{it.name}</span>
                <span className="vs__row-gloss">{it.gloss}</span>
              </span>
              <span className="vs__row-ar isl-ar isl-ar--kufi" lang="ar" dir="rtl" aria-hidden="true">
                {it.ar}
              </span>
              {selected && (
                <span
                  key={`bar-${active}-${autoplay}`}
                  className={`vs__bar${autoplay ? '' : ' vs__bar--still'}`}
                  style={{ animationPlayState: running ? 'running' : 'paused' }}
                  onAnimationEnd={() => autoplay && setActive((a) => (a + 1) % items.length)}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="vs__stage" ref={stageRef} role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-t-${item.key}`}>
        <span className="vs__glow" aria-hidden="true" />
        <span className="vs__pattern" aria-hidden="true" />
        <div className="vs__deco" aria-hidden="true">
          <motion.div
            className="vs__rosette"
            animate={{ rotate: active * 22.5 }}
            transition={{ duration: reduce ? 0 : 1.4, ease: EASE }}
          >
            <LightRosette className="vs__rosette-svg" />
          </motion.div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="vs__content"
            key={item.key}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.18 } }}
          >
            <div className="vs__ar-wrap">
              <motion.p
                className="vs__ar isl-ar isl-ar--kufi"
                lang="ar"
                dir="rtl"
                initial={reduce ? false : { opacity: 0, y: 26, scale: 0.94, filter: 'blur(14px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                {item.ar}
              </motion.p>
            </div>
            <div className="vs__copy">
              <motion.h3 className="vs__name" {...enter(0.12)}>
                {item.name}
              </motion.h3>
              <motion.p className="vs__gloss" {...enter(0.18)}>
                {item.gloss}
              </motion.p>
              <motion.p className="vs__text" {...enter(0.26)}>
                {item.text}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

// Un panneau de valeur. Replié : le mot arabe et le nom. Ouvert : le mot grandit, le sens et le lien avec le métier
// se déploient. Souris : l’ouverture suit le survol (avec un court délai d’intention pour éviter les à-coups).
// Clavier et tactile : le bouton ouvre le panneau. Une bordure lumineuse suit le curseur.
function ValuePanel({ item, index, active, onActivate, uid }) {
  const ref = useRef(null);
  const timer = useRef(0);
  useSpotlight(ref);
  useEffect(() => () => clearTimeout(timer.current), []);

  function intent(e) {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onActivate(index), 90);
  }

  const btnId = `${uid}-b-${item.key}`;
  const bodyId = `${uid}-p-${item.key}`;

  return (
    <Reveal as="li" delay={index * 0.08} className="vl__item" data-active={active}>
      <article className="vl__panel" ref={ref} onPointerEnter={intent} onPointerLeave={() => clearTimeout(timer.current)}>
        <span className="vl__glow" aria-hidden="true" />
        <span className="vl__pattern" aria-hidden="true" />
        <button
          type="button"
          className="vl__btn"
          id={btnId}
          aria-expanded={active}
          aria-controls={bodyId}
          onClick={() => onActivate(index)}
          onFocus={() => onActivate(index)}
        >
          <span className="vl__ar isl-ar isl-ar--kufi" lang="ar" dir="rtl">
            {item.ar}
          </span>
          <span className="vl__foot">
            <span className="vl__name">{item.name}</span>
            <span className="vl__plus" aria-hidden="true" />
          </span>
        </button>
        <div className="vl__body" id={bodyId} role="region" aria-labelledby={btnId}>
          <div className="vl__clip">
            <div className="vl__in">
              <p className="vl__gloss">{item.gloss}</p>
              <p className="vl__text">{item.text}</p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

// Mes valeurs : quatre principes (Amanah, Ihsan, Sidq, Itqan) en panneaux qui s’ouvrent, puis une citation unique
// sur l’excellence. Le mot arabe est l’élément graphique principal ; le motif géométrique reste un filigrane.
// Tout le texte vient de data/values.js.
export default function Values() {
  const t = valuesSection;
  const uid = useId();
  const [active, setActive] = useState(0);

  return (
    <section className="nh-ab-sec nh-ab-sec--navy nh-ab-sec--cut isl-values" aria-labelledby="ab-values-title">
      <div className="container">
        <Reveal as="h2" className="nh-ab-h2" id="ab-values-title">
          {t.title}
        </Reveal>
        <Reveal as="p" delay={0.06} className="nh-ab-lead">
          {t.lead}
        </Reveal>

        {/* Bureau : la scène. Mobile : l’accordéon ci-dessous (le CSS affiche l’un ou l’autre). */}
        <ValuesShowcase items={t.items} />

        <ul className="vl">
          {t.items.map((item, i) => (
            <ValuePanel key={item.key} item={item} index={i} active={i === active} onActivate={setActive} uid={uid} />
          ))}
        </ul>

        <Reveal as="figure" className="isl-quote">
          <OrnamentRule />
          <p className="isl-quote__label">{t.quote.label}</p>
          <blockquote className="isl-quote__body">
            <p className="isl-ar isl-quote__ar" lang="ar" dir="rtl">
              {t.quote.ar}
            </p>
            <p className="isl-quote__fr">{t.quote.fr}</p>
          </blockquote>
          <figcaption className="isl-quote__source">{t.quote.source}</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
