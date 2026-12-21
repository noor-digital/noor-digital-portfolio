import Logo from './Logo.jsx';

// Conservé pour les écrans qui utilisent l’ancien gabarit (page introuvable) : même logo officiel.
export default function Wordmark({ onClick }) {
  return <Logo onClick={onClick} />;
}
