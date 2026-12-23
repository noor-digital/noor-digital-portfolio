import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { home } from '../../data/site.js';
import { projects } from '../../data/projects.js';
import { withBase } from '../../lib/projectsUtil.js';
import createLiquid from './liquid.js';

const total = projects.length;

// Vitrine immersive : l'écran reste fixe, le défilement fait couler un projet dans le suivant.
export default function HomeProjects() {
  const { title, link, code, details } = home.projects;
  const section = useRef(null);
  const canvas = useRef(null);
  const cursor = useRef(null);
  const pointer = useRef({ mouse: [0.5, 0.5], hover: 0 });
  const [active, setActive] = useState(0);
  const [fallback, setFallback] = useState(false);
  const p = projects[active];

  useEffect(() => {
    const draw = createLiquid(canvas.current, projects.map((x) => ({ name: x.name, src: x.image && withBase(x.image.src) })));
    if (!draw) {
      setFallback(true);
    }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let pos = null;
    let hover = 0;
    const loop = (time) => {
      frame = requestAnimationFrame(loop);
      const box = section.current.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const target = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight))) * (total - 1);
      const previous = pos ?? target;
      pos = calm ? target : previous + (target - previous) * 0.08; // inertie
      hover += (pointer.current.hover - hover) * 0.08;
      const from = Math.min(total - 2, Math.floor(pos));
      // Chaque projet se pose, puis la transition occupe le milieu du trajet.
      const mix = Math.min(1, Math.max(0, (pos - from - 0.2) / 0.6));
      section.current.style.setProperty('--pos', (pos / (total - 1)).toFixed(4));
      setActive(Math.round(pos));
      draw?.({ from, to: from + 1, p: mix, vel: calm ? 0 : Math.max(-1, Math.min(1, (target - pos) * 2)), t: time / 1000, mouse: pointer.current.mouse, hover: calm ? 0 : hover });
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    pointer.current = { mouse: [(e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height], hover: 1 };
    cursor.current.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px)`;
  };

  return (
    <section id="projets" ref={section} className="hpw" style={{ height: `${total * 100}vh` }} aria-labelledby="projects-title">
      <div className="hpw__stick">
        <header className="hpw__top">
          <h2 id="projects-title">{title}</h2>
          <Link to="/projets">{link} →</Link>
        </header>

        <div className="hpw__stage">
          <Link
            to={`/projets#${p.slug}`}
            className="hpw__frame"
            aria-label={`${details} : ${p.name}`}
            onPointerMove={move}
            onPointerLeave={() => {
              pointer.current.hover = 0;
            }}
          >
            <canvas ref={canvas} />
            {fallback && p.image && <img src={withBase(p.image.src)} alt="" />}
            <span className="hpw__cursor" ref={cursor} aria-hidden="true">
              <b>Voir</b>
            </span>
          </Link>
          <h3 key={p.slug} aria-label={p.name}>
            {p.name.split(' ').map((word, w) => (
              <span className="hpw__word" key={w} aria-hidden="true">
                {[...word].map((letter, i) => (
                  <i key={i} style={{ animationDelay: `${w * 0.12 + i * 0.035}s` }}>
                    {letter}
                  </i>
                ))}
              </span>
            ))}
          </h3>
        </div>

        <footer className="hpw__foot">
          <p key={p.slug}>
            <b>{p.category}</b> {p.tech.slice(0, 3).join(' · ')}
          </p>
          <div>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer">
                Démo ↗
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer">
                {code} ↗
              </a>
            )}
          </div>
          <span className="hpw__line" aria-hidden="true" />
        </footer>
      </div>
    </section>
  );
}
