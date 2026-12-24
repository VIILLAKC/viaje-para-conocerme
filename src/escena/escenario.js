import { useEffect, useState } from 'react';

/*
 * El escenario mide siempre 810 unidades de alto y se ensancha con la pantalla. En pantallas
 * poco anchas crece en alto, y en las verticales se centra con bandas arriba y abajo.
 */
const ALTO = 810;
const ANCHO_MINIMO = 1240;
const PROPORCION_MINIMA = 1.3;

export const medidas = { ancho: 1440, alto: ALTO, escala: 1 };

function medir() {
  const w = window.innerWidth;
  const h = Math.min(window.innerHeight, w / PROPORCION_MINIMA);
  const ancho = Math.max(ANCHO_MINIMO, (ALTO * w) / h);
  const escala = w / ancho;
  return Object.assign(medidas, { ancho, alto: h / escala, escala });
}

export function useEscenario() {
  const [m, setM] = useState(() => ({ ...medir() }));
  useEffect(() => {
    const alCambiar = () => setM({ ...medir() });
    window.addEventListener('resize', alCambiar);
    return () => window.removeEventListener('resize', alCambiar);
  }, []);
  return m;
}
