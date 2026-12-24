import { useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { valuesSection } from '../../data/values.js';

// Mes valeurs : quatre arches de lumière, la valeur choisie est expliquée dessous, puis la citation.
// Tous les textes viennent de data/values.js.
export default function Values() {
  const t = valuesSection;
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const item = t.items[active];

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
  };

  return (
    <section ref={ref} className="vlx" data-on={seen} data-run={inView} aria-labelledby="ab-values-title" onPointerMove={move}>
      <div className="vlx__bg" aria-hidden="true">
        <i className="vlx__star" />
        <i className="vlx__spot" />
      </div>

      <header className="vlx__head">
        <h2 id="ab-values-title">{t.title}</h2>
        <p>{t.lead}</p>
      </header>

      <ul className="vlx__doors">
        {t.items.map((it, i) => (
          <li key={it.key} style={{ '--i': i }}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
            >
              <span className="vlx__ar" lang="ar" dir="rtl">
                {it.ar}
              </span>
              <b>{it.name}</b>
              <small>{it.gloss}</small>
              {i === active && auto && <i aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % t.items.length)} />}
            </button>
          </li>
        ))}
      </ul>

      <div className="vlx__detail" key={item.key}>
        <h3>Dans mon travail</h3>
        <p>{item.text}</p>
      </div>

      <figure className="vlx__quote">
        <blockquote>
          <p className="vlx__qar" lang="ar" dir="rtl">
            {t.quote.ar}
          </p>
          <p>{t.quote.fr}</p>
        </blockquote>
        <figcaption>{t.quote.source}</figcaption>
      </figure>
    </section>
  );
}
