import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../../lib/motion.js';
import { aboutPage } from '../../data/site.js';
import { skillGroups } from '../../data/skills.js';
import useSpotlight from '../../hooks/useSpotlight.js';
import Reveal from '../Reveal.jsx';
import { techIcon } from '../home/techIcons.jsx';
import ServicesIcon from '../services/ServicesIcons.jsx';

const MINI_MAX = 4;

// Colonnes de la scène selon le nombre de technologies : 6 → 3×2, 7 → 4+3, 4 → 4×1… (évite une dernière ligne orpheline).
const colsFor = (n) => (n <= 4 ? n : n === 6 ? 3 : 4);

// Une technologie : plaque d’icône, nom, rôle en quelques mots. Au survol : spotlight qui suit le curseur,
// légère inclinaison 3D, halo à la couleur de la marque — et la scène entière prend cette couleur (onAccent).
function Tile({ item, solo, onAccent }) {
  const ref = useRef(null);
  useSpotlight(ref, { tilt: 4 });
  const { node, color } = techIcon(item.icon);
  return (
    <motion.li
      className="sk__cell"
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.97 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
      }}
    >
      <div
        className={`sk__tile${solo ? ' sk__tile--solo' : ''}`}
        ref={ref}
        style={{ '--brand': color }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && onAccent(color)}
        onPointerLeave={() => onAccent(null)}
      >
        <span className="sk__ico">{node}</span>
        <span className="sk__txt">
          <strong>{item.name}</strong>
          <span>{item.role}</span>
        </span>
      </div>
    </motion.li>
  );
}

// Compétences : un explorateur de stack. À gauche, les six domaines (flèches du clavier, pastille qui glisse) ;
// à droite, la scène du domaine choisi : ses technologies apparaissent en cascade. Aucun niveau, aucun pourcentage.
export default function SkillsGrid() {
  const t = aboutPage.skills;
  const uid = useId();
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const stageRef = useRef(null);
  const tabRefs = useRef({});
  const group = skillGroups.find((g) => g.id === activeId) ?? skillGroups[0];
  const count = group.items.length;

  function select(id, focus = false) {
    setActiveId(id);
    const btn = tabRefs.current[id];
    if (focus) btn?.focus();
    // Sur mobile la liste défile à l’horizontale : on centre l’onglet choisi.
    if (btn && window.matchMedia('(max-width: 899px)').matches) {
      btn.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  function onKeyDown(e) {
    const last = skillGroups.length - 1;
    const i = skillGroups.findIndex((g) => g.id === activeId);
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    select(skillGroups[next].id, true);
  }

  function setAccent(color) {
    const el = stageRef.current;
    if (!el) return;
    if (color) el.style.setProperty('--sk-accent', color);
    else el.style.removeProperty('--sk-accent');
  }

  return (
    <section className="nh-ab-sec nh-ab-sec--night nh-ab-sec--cut" aria-labelledby="ab-skills-title">
      <div className="container">
        <div className="nh-ab-skills__top">
          <div>
            <Reveal as="h2" className="nh-ab-h2" id="ab-skills-title">
              {t.title}
            </Reveal>
            <Reveal as="p" delay={0.06} className="nh-ab-lead">
              {t.text}
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link className="nh-ab-textlink" to="/projets">
              {t.cta}
              <ServicesIcon name="arrow" size={18} className="nh-sv-arr" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="sk" delay={0.08}>
          <div className="sk__tabs" role="tablist" aria-orientation="vertical" aria-label={t.title} onKeyDown={onKeyDown}>
            {skillGroups.map((g) => {
              const selected = g.id === activeId;
              const extra = g.items.length - MINI_MAX;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${g.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className="sk__tab"
                  ref={(el) => {
                    tabRefs.current[g.id] = el;
                  }}
                  onClick={() => select(g.id)}
                >
                  {selected && <motion.span layoutId={`${uid}-pill`} className="sk__pill" transition={{ duration: reduce ? 0 : 0.45, ease: EASE }} />}
                  <span className="sk__tab-row">
                    <span className="sk__tab-label">{g.label}</span>
                    <span className="sk__tab-count" aria-hidden="true">
                      {String(g.items.length).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="sk__mini" aria-hidden="true">
                    {g.items.slice(0, MINI_MAX).map((item) => (
                      <span key={item.name}>{techIcon(item.icon).node}</span>
                    ))}
                    {extra > 0 && <span className="sk__mini-more">+{extra}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sk__stage" ref={stageRef} role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${group.id}`}>
            <span className="sk__ghost" aria-hidden="true">
              {group.ghost}
            </span>
            <div className="sk__content" key={group.id}>
              <motion.header
                className="sk__head"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div>
                  <h3 className="sk__title">{group.label}</h3>
                  <p className="sk__blurb">{group.blurb}</p>
                </div>
                <span className="sk__badge">
                  {count} {count > 1 ? 'technologies' : 'technologie'}
                </span>
              </motion.header>

              <motion.ul
                className="sk__tiles"
                style={{ '--cols': colsFor(count) }}
                initial={reduce ? false : 'hidden'}
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
              >
                {group.items.map((item) => (
                  <Tile key={item.name} item={item} solo={count === 1} onAccent={setAccent} />
                ))}
              </motion.ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
