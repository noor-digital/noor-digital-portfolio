// Décor partagé des heros : lune, trame, traits lumineux, sol en perspective et mot géant. Décoratif.
const STARS = Array.from({ length: 22 }, (_, i) => ({ left: `${(i * 47) % 100}%`, top: `${(i * 29) % 68}%`, animationDelay: `${(i % 7) * -0.6}s` }));

export default function MangaSky({ word }) {
  return (
    <div className="sky" aria-hidden="true">
      <i className="sky__moon" />
      <i className="sky__tone" />
      <p className="sky__word" key={word}>
        {word} ✦ {word} ✦ {word}
      </p>
      {STARS.map((style, i) => (
        <i className="sky__star" key={i} style={style} />
      ))}
      <i className="sky__streak" />
      <i className="sky__streak" />
      <i className="sky__streak" />
      <i className="sky__floor" />
    </div>
  );
}
