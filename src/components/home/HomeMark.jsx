import Logo, { LogoMark } from '../Logo.jsx';

// Emblème officiel (RAYON) pour les fiches : posé sur sa pastille #171719 (voir .nh-ab-*__mark).
export function HomeMark({ className = 'brand-mark' }) {
  return <LogoMark className={className} />;
}

// Marque de l’en-tête, du menu et du pied de page : logo horizontal officiel.
export default function HomeBrand({ onClick }) {
  return <Logo onClick={onClick} />;
}
