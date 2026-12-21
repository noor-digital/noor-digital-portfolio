import { notFoundMeta } from '../data/site.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import Cta from '../components/home/Cta.jsx';

export default function NotFound() {
  useDocumentTitle(notFoundMeta);

  return (
    <div className="nh notfound surface--0">
      <div className="container notfound__inner">
        <p className="mono">
          <span className="mono--accent">404</span> — Erreur
        </p>
        <h1 className="page-title" tabIndex={-1}>
          Page
          <br />
          introuvable.
        </h1>
        <p className="lead">L’adresse demandée n’existe pas ou a été déplacée.</p>
        <div>
          <Cta to="/">Retour à l’accueil</Cta>
        </div>
      </div>
    </div>
  );
}
