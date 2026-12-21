import { Link } from 'react-router-dom';

// Logo officiel NOOR DIGITAL (kit d’identité visuelle, emblème RAYON). Les fichiers SVG sont ceux du kit :
// jamais redessinés, recolorés ni étirés (voir brand/README.md). Les largeurs sont déduites de la hauteur
// par le ratio du fichier (495 × 134), ce qui empêche toute déformation.
//
//  - <Logo />      : logo horizontal (emblème + NOOR DIGITAL), version « sombre » = texte clair pour fonds noirs.
//  - <LogoMark />  : emblème seul, pour les espaces réduits.
//
// Le croissant de l’emblème est formé par un disque #171719 : le logo doit donc toujours reposer sur une
// zone calme de cette couleur exacte (en-tête, menus et pied de page ont un fond plein #171719).
const BASE = import.meta.env.BASE_URL;

export const LOGO_SRC = `${BASE}brand/noor-digital-horizontal-dark.svg`;
export const MARK_SRC = `${BASE}brand/noor-digital-icon-dark.svg`;

export function LogoImage({ className = 'brand-logo__img' }) {
  return <img className={className} src={LOGO_SRC} width="495" height="134" alt="" decoding="async" draggable="false" />;
}

export function LogoMark({ className = 'brand-mark' }) {
  return <img className={className} src={MARK_SRC} width="140" height="140" alt="" decoding="async" draggable="false" />;
}

export default function Logo({ onClick, className = '' }) {
  return (
    <Link to="/" className={`brand-logo ${className}`.trim()} aria-label="NOOR DIGITAL — Accueil" onClick={onClick}>
      <LogoImage />
    </Link>
  );
}
