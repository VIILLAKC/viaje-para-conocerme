import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import encuentros from '../datos/encuentros.json';
import { curva } from '../movimiento';
import { TEXTURAS, proporcion } from './recursos';

const plano = { transparent: true, depthTest: false, depthWrite: false };

/** Lo que se cruza en cada vuelo: lunas, satélites, asteroides, hielo, cometas y planetas. */
export default function Encuentros({ destino, origen }) {
  const vuelo = destino === 0 || destino > 4 ? (origen === 4 ? 5 : 1) : destino;
  const { objetos, cometas } = encuentros[vuelo];
  const mallas = useRef([]);
  const colas = useRef([]);
  const inicio = useRef(null);
  useFrame(({ clock }) => {
    inicio.current ??= clock.elapsedTime;
    const t0 = clock.elapsedTime - inicio.current;
    objetos.forEach((o, i) => {
      const m = mallas.current[i];
      const t = (t0 - o.espera) / o.dura;
      m.visible = t > 0 && t < 1;
      if (!m.visible) return;
      m.position.z = -9000 + 9800 * curva('.3,.5,.7,.9')(t);
      if (o.gira) m.rotation.z = (-2 * Math.PI * t0) / o.gira;
      m.material.opacity = Math.min(1, t / 0.12) * Math.min(1, (1 - t) / 0.01);
    });
    cometas.forEach((c, i) => {
      const m = colas.current[i];
      const t = (t0 - c.espera) / c.dura;
      m.visible = t > 0 && t < 1;
      m.position.set(-370 + 2400 - 2600 * t, -(c.y + 80 - 330 - 160 + 360 * t), 0);
    });
  });
  return (
    <>
      {cometas.map((c, i) => (
        <mesh
          key={`c${i}`}
          ref={(m) => m && (colas.current[i] = m)}
          rotation={[0, 0, 0.14]}
          visible={false}
          renderOrder={15}
        >
          <planeGeometry args={[700, 160]} />
          <meshBasicMaterial map={TEXTURAS.cometa} {...plano} />
        </mesh>
      ))}
      {objetos.map((o, i) => (
        <mesh
          key={i}
          ref={(m) => m && (mallas.current[i] = m)}
          position={[o.x, -o.y, -9000]}
          visible={false}
          renderOrder={16}
        >
          <planeGeometry args={[o.ancho, o.ancho * proporcion(o.imagen)]} />
          <meshBasicMaterial map={TEXTURAS[o.imagen]} {...plano} />
        </mesh>
      ))}
    </>
  );
}
