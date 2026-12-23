import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';

// Logo officiel RAYON (horizontal, variante pour fond sombre) en lien vers l’accueil.
// Le lien porte le nom accessible : l’image est décorative (alt vide).
export default function Wordmark({ onClick }) {
  return (
    <Link to="/" className="wordmark" aria-label="NOOR DIGITAL — Accueil" onClick={onClick}>
      <BrandLogo variant="horizontal" on="dark" collapse className="wordmark__logo" />
    </Link>
  );
}
