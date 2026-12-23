import horizontalOnDark from '../assets/brand/mv-horizontal-dark.png';
import horizontalOnLight from '../assets/brand/mv-horizontal-light.png';
import stackedOnDark from '../assets/brand/mv-vertical-dark.png';
import stackedOnLight from '../assets/brand/mv-vertical-light.png';
import symbolOnDark from '../assets/brand/mv-symbole-dark.png';
import symbolOnLight from '../assets/brand/mv-symbole-light.png';

// Logo officiel NOOR DIGITAL (kit d’identité visuelle). On n’affiche que les fichiers SVG fournis :
// jamais de recoloration, de déformation ni de recréation en CSS ou en texte (voir brand/README.md).
// width/height = dimensions du viewBox : elles réservent la place avant le chargement, le CSS fixe la hauteur.
//   on="dark"  → variante à lettres claires, pour les fonds sombres (tout le site actuel) ;
//   on="light" → variante à lettres sombres, pour un fond clair.
const LOGOS = {
  horizontal: { dark: horizontalOnDark, light: horizontalOnLight, width: 1158, height: 354 },
  stacked: { dark: stackedOnDark, light: stackedOnLight, width: 534, height: 743 },
  symbol: { dark: symbolOnDark, light: symbolOnLight, width: 921, height: 921 },
};

// `collapse` : la version horizontale cède la place au symbole seul sur les très petits écrans
// (< 360 px), quand la place manque (le basculement est fait en CSS, voir .brand-logo--compact).
// `alt` reste vide quand le logo est dans un lien déjà nommé (aria-label) : il est alors décoratif.
export default function BrandLogo({ variant = 'horizontal', on = 'dark', collapse = false, alt = '', className = '' }) {
  const logo = LOGOS[variant];
  const full = (
    <img
      className={`brand-logo brand-logo--full ${className}`.trim()}
      src={logo[on]}
      width={logo.width}
      height={logo.height}
      alt={alt}
      decoding="async"
      draggable="false"
    />
  );
  if (!collapse) return full;

  const symbol = LOGOS.symbol;
  return (
    <>
      {full}
      <img
        className={`brand-logo brand-logo--compact ${className}`.trim()}
        src={symbol[on]}
        width={symbol.width}
        height={symbol.height}
        alt=""
        decoding="async"
        draggable="false"
      />
    </>
  );
}
