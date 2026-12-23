import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { contactPage, site } from '../../data/site.js';

// Aperçu de message en direct : le visiteur choisit un besoin, le message s’écrit, puis il l’envoie
// par WhatsApp ou par e-mail. Le formulaire (Formspree) plus bas reste inchangé.
export default function HeroComposer() {
  const t = contactPage.composer;
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const { label, text } = t.options[index];
  const [auto, setAuto] = useState(true);

  // Les exemples défilent seuls jusqu’à ce que le visiteur prenne la main.
  useEffect(() => {
    if (reduce || !auto) return undefined;
    const timer = setInterval(() => setIndex((n) => (n + 1) % t.options.length), 6000);
    return () => clearInterval(timer);
  }, [auto, reduce, t]);

  useEffect(() => {
    if (reduce) return undefined;
    setLength(0);
    const timer = setInterval(() => {
      setLength((n) => {
        if (n >= text.length) clearInterval(timer);
        return n + 2;
      });
    }, 28);
    return () => clearInterval(timer);
  }, [text, reduce]);

  const body = encodeURIComponent(text);
  const phone = site.whatsapp?.replace(/\D/g, '');

  return (
    <div className="nh-ct-compose" onPointerDown={() => setAuto(false)} onFocus={() => setAuto(false)}>
      <p className="nh-ct-compose__title">{t.title}</p>
      <div className="nh-ct-compose__chips" role="group" aria-label={t.title}>
        {t.options.map((option, i) => (
          <button key={option.label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {option.label}
          </button>
        ))}
      </div>

      <p className="nh-ct-compose__bubble">
        <span className="visually-hidden">{text}</span>
        {/* La copie invisible réserve la hauteur : rien ne bouge pendant la frappe. */}
        <span className="nh-ct-compose__ghost" aria-hidden="true">{text}</span>
        <span className="nh-ct-compose__typed" aria-hidden="true">
          {reduce ? text : text.slice(0, length)}
          <i />
        </span>
      </p>

      <div className="nh-ct-compose__send">
        {phone && (
          <a className="is-main" href={`https://wa.me/${phone}?text=${body}`} target="_blank" rel="noopener noreferrer">
            {t.whatsapp}
            <span className="visually-hidden"> {contactPage.quick.newTab}</span>
          </a>
        )}
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(`${t.subject} : ${label}`)}&body=${body}`}>{t.email}</a>
      </div>
    </div>
  );
}
