import { useEffect, useRef, useState } from 'react';

// Réduit le contenu à l'échelle s'il est plus haut que la place disponible dans son parent.
export default function useFitScale() {
  const stage = useRef(null);
  const fit = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = stage.current;
    const el = fit.current;
    const measure = () => {
      const css = getComputedStyle(box);
      const room = box.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
      setScale(Math.min(1, room / el.offsetHeight));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { stage, fit, scale };
}
