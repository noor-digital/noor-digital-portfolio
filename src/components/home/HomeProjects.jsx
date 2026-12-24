import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'motion/react';
import { home } from '../../data/site.js';
import { projects } from '../../data/projects.js';
import { withBase } from '../../lib/projectsUtil.js';
import Character from './art/Character.jsx';
import ProjectArt from './art/ProjectArt.jsx';

function Shot({ project, index, lazy }) {
  return project.image ? (
    <img src={withBase(project.image.src)} alt={lazy ? '' : project.image.alt} loading="lazy" />
  ) : (
    <ProjectArt slug={project.slug} name={project.name} index={index} />
  );
}

// Projets sur un seul écran : le personnage présente, les vignettes permettent de choisir.
export default function HomeProjects() {
  const { title, link, code, details } = home.projects;
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const p = projects[active];

  return (
    <section id="projets" ref={ref} className="mgp" data-on={seen} data-run={inView} aria-labelledby="projects-title">
      <div className="mgp__bg" aria-hidden="true">
        <i className="mgp__rays" />
        <i className="mgp__city" />
      </div>

      <header className="mgp__head">
        <h2 id="projects-title">{title}</h2>
        <Link to="/projets">{link} →</Link>
      </header>

      <div className="mgp__guide">
        <p className="mgp__say">
          <b>Choisissez un projet</b>, je vous montre à quoi il sert.
        </p>
        <div className="mgp__hero" key={active} aria-hidden="true">
          <Character />
        </div>
      </div>

      <div className="mgp__view">
        <div className="mgp__screen" key={p.slug}>
          <Shot project={p} index={active} />
        </div>
        <div className="mgp__text" key={`t-${p.slug}`}>
          <p>{p.category}</p>
          <h3>{p.name}</h3>
          <p className="mgp__desc">{p.description}</p>
          <div className="mgp__links">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer">
                Essayer le site ↗
              </a>
            )}
            <Link to={`/projets#${p.slug}`}>{details}</Link>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer">
                {code}
              </a>
            )}
          </div>
        </div>
      </div>

      <ul className="mgp__thumbs">
        {projects.map((x, i) => (
          <li key={x.slug}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
            >
              <span aria-hidden="true">
                <Shot project={x} index={i} lazy />
              </span>
              <b>{x.name}</b>
              {i === active && auto && <i aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % projects.length)} />}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
