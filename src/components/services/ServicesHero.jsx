import { useState } from 'react';
import { servicesPage } from '../../data/site.js';
import { services } from '../../data/services.js';
import MangaSky from '../MangaSky.jsx';
import Cta from '../home/Cta.jsx';
import ServiceArt from '../home/art/ServiceArt.jsx';

// Hero plein écran : les quatre services sont visibles d'emblée, celui choisi est expliqué et illustré.
export default function ServicesHero({ onGo }) {
  const { hero } = servicesPage;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const s = services[active];

  return (
    <section
      id="sv-hero"
      className="svx"
      aria-label="Introduction"
      onPointerDown={() => setAuto(false)}
      onFocus={() => setAuto(false)}
    >
      <MangaSky word={s.short} />

      <header className="svx__head">
        <p>{hero.kicker}</p>
        <h1>
          Ce que je peux <span>faire pour vous</span>
        </h1>
      </header>

      <ul className="svx__tabs" aria-label="Choisir un service">
        {services.map((x, i) => (
          <li key={x.id}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              <b aria-hidden="true">{i + 1}</b>
              {x.short}
              {i === active && auto && <i aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % services.length)} />}
            </button>
          </li>
        ))}
      </ul>

      <div className="svx__stage" key={s.id}>
        <div className="svx__art">
          <ServiceArt id={s.id} />
        </div>
        <div className="svx__info">
          <h2>{s.title}</h2>
          <p className="svx__who">
            <b>Pour qui ?</b> {s.ideal}
          </p>
          <p className="svx__get">Vous recevez :</p>
          <ul>
            {s.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="svx__actions">
        <Cta to="/contact">{hero.primary}</Cta>
        <Cta
          href="#services"
          variant="ghost"
          onClick={(e) => {
            e.preventDefault();
            onGo('services');
          }}
        >
          En savoir plus ↓
        </Cta>
      </div>
    </section>
  );
}
