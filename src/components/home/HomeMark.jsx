import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo.jsx';

// Symbole officiel seul (croissant et rayon), pour les petits emplacements : fiches de la page À propos.
export function HomeMark({ className = 'nh-mark' }) {
  return <BrandLogo variant="symbol" on="dark" className={className} />;
}

// Logo officiel horizontal pour l’en-tête, le menu et le pied de page des pages à direction manga.
export default function HomeBrand({ onClick }) {
  return (
    <Link to="/" className="nh-brand" aria-label="NOOR DIGITAL — Accueil" onClick={onClick}>
      <BrandLogo variant="horizontal" on="dark" collapse className="nh-brand__logo" />
    </Link>
  );
}
