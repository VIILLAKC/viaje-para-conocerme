import { useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PERSPECTIVA, nave } from '../movimiento';
import { enPlaneta, leer } from '../viaje';
import { medidas } from './escenario';

const CERCA = 20;
const LEJOS = 60000;
const GRADO = Math.PI / 180;
/** Altura del horizonte en la ventana: dentro de un planeta y en el espacio. */
export const HORIZONTE_PLANETA = 0.46;
export const HORIZONTE_ESPACIO = 330 / 810;

/** Nodo de los hologramas (HTML): comparte la cámara de la escena para quedar anclado al suelo. */
export const mundoHtml = { nodo: null };

const suave = (t, periodo) => (1 - Math.cos((2 * Math.PI * t) / periodo)) / 2;
let caminata = 0;

export default function Camara() {
  const camara = useThree((s) => s.camera);

  useEffect(() => {
    const mirar = (e) => {
      nave.mirada.x = e.clientX / window.innerWidth - 0.5;
      nave.mirada.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', mirar);
    return () => window.removeEventListener('pointermove', mirar);
  }, []);

  useFrame(({ clock }, delta) => {
    const s = leer();
    const t = clock.elapsedTime;
    const planeta = enPlaneta(s);
    const { ancho, alto } = medidas;
    const k = CERCA / PERSPECTIVA;
    const centro = alto * (planeta ? HORIZONTE_PLANETA : HORIZONTE_ESPACIO);
    camara.projectionMatrix.makePerspective(
      (-ancho / 2) * k,
      (ancho / 2) * k,
      centro * k,
      (centro - alto) * k,
      CERCA,
      LEJOS,
    );
    camara.projectionMatrixInverse.copy(camara.projectionMatrix).invert();

    if (!planeta) {
      camara.position.set(0, 0, 0);
      camara.rotation.set(0, 0, 0);
      return;
    }
    // La mirada sigue al ratón con suavidad y el cuerpo respira o da pasos
    const m = nave.mirada;
    const f = 1 - Math.exp(-delta * 6);
    m.rx = (m.rx ?? 0) + (-m.y * 3 - (m.rx ?? 0)) * f;
    m.ry = (m.ry ?? 0) + (m.x * 5 - (m.ry ?? 0)) * f;
    caminata += ((s.caminando ? 1 : 0) - caminata) * (1 - Math.exp(-delta * 7));
    const bx = 5 * Math.sin((2 * Math.PI * t) / 0.56) * caminata;
    const by = 9 * suave(t, 0.28) * caminata + 4 * suave(t, 5) * (1 - caminata);

    const c = nave.camara;
    camara.rotation.set(m.rx * GRADO, -(c.giro + m.ry) * GRADO, 0, 'YXZ');
    camara.position.set(c.x, c.altura, -c.d);
    camara.translateX(-bx);
    camara.translateY(by);

    if (mundoHtml.nodo)
      mundoHtml.nodo.style.transform =
        `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, ${PERSPECTIVA}px) rotateX(${m.rx.toFixed(3)}deg) ` +
        `rotateY(${(m.ry + c.giro).toFixed(3)}deg) ` +
        `translate3d(${(-c.x).toFixed(2)}px, ${c.altura.toFixed(2)}px, ${c.d.toFixed(2)}px)`;
  });
  return null;
}
