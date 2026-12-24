import { Link } from 'react-router-dom';
import { projectsPage } from '../../data/site.js';
import { projects } from '../../data/projects.js';
import { allFamilies, withBase } from '../../lib/projectsUtil.js';
import Cta from '../home/Cta.jsx';
import Character from '../home/art/Character.jsx';
import ProjectArt from '../home/art/ProjectArt.jsx';

const repos = projects.filter((p) => p.github).length;
const ROWS = [0, 2, 4, 1, 3];

// Hero plein écran : un mur incliné des projets défile en continu derrière le titre.
export default function ProjectsHero({ onScrollDown }) {
  const t = projectsPage;

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <section id="pj-hero" className="pjw" aria-label="Projets" onPointerMove={move}>
      <div className="pjw__wall">
        {ROWS.map((start, r) => (
          <div className="pjw__row" key={r} aria-hidden={r > 0}>
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy > 0 || undefined}>
                {projects.map((_, n) => {
                  const i = (start + n) % projects.length;
                  const p = projects[i];
                  return (
                    <Link key={p.slug} to={`/projets#${p.slug}`} className="pjw__card" tabIndex={r || copy ? -1 : 0}>
                      {p.image ? <img src={withBase(p.image.src)} alt="" /> : <ProjectArt slug={p.slug} name={p.name} index={i} />}
                      <span>{p.name}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="pjw__hero" aria-hidden="true">
        <Character />
      </div>

      <div className="pjw__copy">
        <p className="pjw__kicker">{t.kicker}</p>
        <h1>
          <span>{t.titleLead}</span> <span>{t.titleAccent}</span>
        </h1>
        <ul className="pjw__stats">
          <li>
            <b>{projects.length}</b> projets
          </li>
          <li>
            <b>{allFamilies(projects).length}</b> technologies
          </li>
          <li>
            <b>{repos}</b> codes sur GitHub
          </li>
        </ul>
        <div className="pjw__actions">
          <Cta
            href="#pj-list"
            onClick={(e) => {
              e.preventDefault();
              onScrollDown();
            }}
          >
            Voir les projets ↓
          </Cta>
          <Cta to="/contact" variant="ghost">
            Me contacter
          </Cta>
        </div>
      </div>

      <b className="pjw__sfx" lang="ja" aria-hidden="true">
        ドン!
      </b>
      <i className="pjw__lines" aria-hidden="true" />
    </section>
  );
}
