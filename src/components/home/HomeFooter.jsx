import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { contactPage, home, routes, site } from '../../data/site.js';
import HomeBrand from './HomeMark.jsx';
import LiveClock from '../LiveClock.jsx';
import { ArrowUpRight } from '../Icons.jsx';
import useCopy from '../../hooks/useCopy.js';
import { services } from '../../data/services.js';
import { withBase } from '../../lib/projectsUtil.js';
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from './HomeIcons.jsx';

const isUrl = (value) => typeof value === 'string' && /^https?:\/\//i.test(value);
const shortUrl = (value) => value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

// Canaux affichés : uniquement ceux renseignés dans src/data/site.js.
// Un canal à `null` (ou une adresse qui n’est pas un lien valide) reste masqué.
function footerChannels() {
  const channels = [];

  if (site.email) {
    channels.push({
      key: 'mail',
      label: 'E-mail',
      value: site.email,
      href: `mailto:${site.email}`,
      Icon: MailIcon,
    });
  }
  if (site.whatsapp) {
    // `site.whatsapp` est déjà un lien wa.me ; à défaut, on reconstruit le lien depuis le numéro.
    const href = isUrl(site.whatsapp)
      ? site.whatsapp
      : `https://wa.me/${String(site.whatsapp).replace(/\D/g, '')}`;
    channels.push({
      key: 'whatsapp',
      label: 'WhatsApp',
      value: contactPage.quick.whatsapp.hint,
      href,
      Icon: WhatsappIcon,
      external: true,
    });
  }
  if (isUrl(site.github)) {
    channels.push({
      key: 'github',
      label: 'GitHub',
      value: shortUrl(site.github),
      href: site.github,
      Icon: GithubIcon,
      external: true,
    });
  }
  if (isUrl(site.linkedin)) {
    channels.push({
      key: 'linkedin',
      label: 'LinkedIn',
      value: shortUrl(site.linkedin),
      href: site.linkedin,
      Icon: LinkedinIcon,
      external: true,
    });
  }
  return channels;
}

// Pied de page : appel à l’action, identité, plan du site, services, contact, puis grande signature lumineuse.
export default function HomeFooter() {
  const reduce = useReducedMotion();
  const [copyState, copy] = useCopy();
  const year = new Date().getFullYear();
  const credits = home.credits ?? [];
  const channels = footerChannels();
  const ref = useRef(null);

  // Signale que le pied de page est à l’écran, pour masquer les boutons flottants.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => document.body.toggleAttribute('data-footer', entry.isIntersecting));
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      document.body.removeAttribute('data-footer');
    };
  }, []);

  function backToTop(event) {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // Au clavier (detail === 0), le focus suit : sinon il resterait en bas de page.
    if (event.detail === 0) document.getElementById('main')?.focus({ preventScroll: true });
  }

  const light = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
  };

  return (
    <footer className="ftx" ref={ref}>
      <div className="ftx__in">
        <div className="ftx__cta">
          <p>
            Un projet en tête ? <span>Construisons-le.</span>
          </p>
          <NavLink to="/contact" className="ftx__go">
            Démarrer un projet →
          </NavLink>
        </div>

        <div className="ftx__grid">
          <div className="ftx__brand">
            <HomeBrand />
            <p>{site.signature}</p>
            <p className="ftx__muted">
              {site.owner}
              <br />
              {site.jobTitle} · {site.location}
            </p>
            {site.availability && (
              <p className="ftx__live">
                <i aria-hidden="true" />
                {site.availability}
              </p>
            )}
          </div>

          <nav aria-label="Navigation du pied de page">
            <h2>Navigation</h2>
            <ul>
              {routes.map((route) => (
                <li key={route.path}>
                  <NavLink to={route.path} end={route.path === '/'}>
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <NavLink to="/services">{service.short}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ftx__contact">
            <h2>Contact</h2>
            <ul>
              {channels.map(({ key, label, value, href, Icon, external }) => (
                <li key={key}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <Icon size={20} />
                    <span>
                      <b>{label}</b>
                      <small>{value}</small>
                    </span>
                    {external && (
                      <>
                        <ArrowUpRight />
                        <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <div className="ftx__pills">
              {site.email && (
                <button type="button" onClick={() => copy(site.email)}>
                  {copyState === 'copied' ? 'Adresse copiée ✓' : copyState === 'error' ? 'Copie impossible' : 'Copier l’e-mail'}
                </button>
              )}
              {site.cv && (
                <a href={withBase(site.cv)} download>
                  Télécharger mon CV ↓
                </a>
              )}
            </div>
          </div>
        </div>

        <p className="ftx__giant" aria-hidden="true" onPointerMove={light}>
          NOOR DIGITAL
        </p>

        <div className="ftx__bottom">
          <p>
            © {year} {site.name}. Tous droits réservés.
          </p>
          <div>
            <LiveClock />
          </div>
          <button type="button" onClick={backToTop}>
            Haut de page ↑
          </button>
        </div>

        {credits.length > 0 && (
          <p className="ftx__credits">
            Photographies :{' '}
            {credits.map((credit, i) => (
              <span key={credit.url ?? credit.label}>
                {i > 0 && ' ; '}
                {credit.label}, {credit.author},{' '}
                <a href={credit.url} target="_blank" rel="noopener noreferrer">
                  {credit.source}
                  <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
                </a>{' '}
                ({credit.license})
              </span>
            ))}
          </p>
        )}
      </div>
    </footer>
  );
}
