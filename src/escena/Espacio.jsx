import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PERSPECTIVA, curva, nave } from '../movimiento';
import { medidas } from './escenario';
import { TEXTURAS, azar, proporcion } from './recursos';

const GRADO = Math.PI / 180;
const sinProfundidad = { transparent: true, depthTest: false, depthWrite: false };
const tramo = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const mezcla = (a, b, t) => a + (b - a) * t;

function conColores(puntos, colores) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(puntos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colores, 3));
  return g;
}

/** Estelas que salen del centro: `ancho(d)` decide su grosor según la distancia. */
function estelas(semilla, cuantas, colores, trazo) {
  const r = azar(semilla);
  const pos = [];
  const col = [];
  for (let i = 0; i < cuantas; i++) {
    const { d, l, g1, g2 } = trazo(r);
    const a = r.entre(0, Math.PI * 2);
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const p = (dist, lado) => [c * dist - s * lado, s * dist + c * lado, 0];
    const [a1, a2, b1, b2] = [p(d, -g1), p(d, g1), p(d + l, -g2), p(d + l, g2)];
    pos.push(...a1, ...b1, ...b2, ...a1, ...b2, ...a2);
    const color = new THREE.Color(r.uno(colores));
    for (let j = 0; j < 6; j++) col.push(color.r, color.g, color.b);
  }
  return conColores(pos, col);
}
const PASTEL = ['#ffffff', '#ffd59a', '#9fe2ff', '#ff9fb8'];
const estelasSuaves = (semilla) =>
  estelas(semilla, 34, PASTEL, (r) => {
    const d = r.entre(120, 620);
    const g = (1.5 + d / 260) / 2;
    return { d, l: 30 + d * 0.35 * r.entre(0, 1), g1: g, g2: g };
  });
const estelasHiper = (semilla) =>
  estelas(semilla, 70, [...PASTEL, '#ffffff', '#c3a8ff'], (r) => {
    const d = r.entre(60, 260);
    const l = r.entre(180, 520);
    return { d, l, g1: 0.2, g2: (d + l) * r.entre(0.006, 0.016) };
  });

function Estelas({ opacidad }) {
  const grupos = useRef([]);
  const geometrias = useMemo(() => [1, 2, 3].map(estelasSuaves), []);
  useFrame(({ clock }) => {
    grupos.current.forEach((m, i) => {
      const t = (clock.elapsedTime / 3.3 + i / 3) % 1;
      const k = mezcla(0.15, 3.2, t) * Math.max(1, medidas.ancho / 1440);
      m.scale.set(k, k, 1);
      m.material.opacity = tramo(t, 0, 0.3) * opacidad();
      m.visible = m.material.opacity > 0.001;
    });
  });
  return geometrias.map((g, i) => (
    <mesh key={i} ref={(m) => m && (grupos.current[i] = m)} geometry={g} renderOrder={11}>
      <meshBasicMaterial vertexColors side={THREE.DoubleSide} {...sinProfundidad} />
    </mesh>
  ));
}

const ANILLOS = ['#8a5cff', '#ff5a8a', '#4fb4ff', '#ffb14d', '#8a5cff', '#ff5a8a'];
function anillo(semilla) {
  const r = azar(semilla);
  const trazos = [r.entre(120, 300), r.entre(40, 120), r.entre(60, 200), 50];
  const pos = [];
  let largo = 0;
  for (let i = 0; largo < 942; i++) {
    const dura = Math.min(trazos[i % 4], 942 - largo);
    if (i % 2 === 0) {
      const g = new THREE.RingGeometry(137, 163, 40, 1, largo / 150, dura / 150).toNonIndexed();
      pos.push(...g.attributes.position.array);
    }
    largo += trazos[i % 4];
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return g;
}

/** Hipervelocidad: anillos de luz y estelas que envuelven la nave. */
function Tunel({ activo }) {
  const grupo = useRef();
  const anillos = useRef([]);
  const rayos = useRef([]);
  const inicio = useRef(null);
  const formas = useMemo(() => ANILLOS.map((_, i) => anillo(30 + i)), []);
  const trazos = useMemo(() => [estelasHiper(8), estelasHiper(9)], []);
  useFrame(({ clock }) => {
    grupo.current.visible = activo;
    if (!activo) {
      inicio.current = null;
      return;
    }
    inicio.current ??= clock.elapsedTime;
    const t0 = clock.elapsedTime - inicio.current;
    const entra = Math.min(1, t0 / 0.5) ** 2;
    const k = Math.max(1, medidas.ancho / 1440);
    anillos.current.forEach((m, i) => {
      const t = ((t0 + i * 0.35) / 2.1) % 1;
      const e = mezcla(0.08, 7, curva('.6,0,.9,.5')(t)) * k;
      m.scale.set(e, e, 1);
      m.material.opacity = (t < 0.3 ? (t / 0.3) * 0.8 : mezcla(0.8, 0.5, tramo(t, 0.3, 1))) * entra;
    });
    rayos.current.forEach((m, i) => {
      const t = (t0 / 0.9 + i / 2) % 1;
      const e = mezcla(0.15, 3.2, t) * k;
      m.scale.set(e, e, 1);
      m.material.opacity = tramo(t, 0, 0.3) * entra;
    });
  });
  return (
    <group ref={grupo} visible={false}>
      {formas.map((g, i) => (
        <mesh key={i} ref={(m) => m && (anillos.current[i] = m)} geometry={g} renderOrder={14}>
          <meshBasicMaterial color={ANILLOS[i]} {...sinProfundidad} />
        </mesh>
      ))}
      {trazos.map((g, i) => (
        <mesh key={i} ref={(m) => m && (rayos.current[i] = m)} geometry={g} renderOrder={15}>
          <meshBasicMaterial vertexColors side={THREE.DoubleSide} {...sinProfundidad} />
        </mesh>
      ))}
    </group>
  );
}

function Lamina({ imagen, ancho, orden, ...resto }) {
  return (
    <mesh renderOrder={orden} {...resto}>
      <planeGeometry args={[ancho, ancho * proporcion(imagen)]} />
      <meshBasicMaterial map={TEXTURAS[imagen]} {...sinProfundidad} />
    </mesh>
  );
}

function Fondo() {
  const grupo = useRef();
  useFrame(() => {
    const k = Math.max(1, medidas.ancho / 1440, medidas.alto / 810);
    grupo.current.scale.set(k, k, 1);
    grupo.current.position.set(nave.espacio.giro, -90, 0);
  });
  return (
    <group ref={grupo}>
      <mesh position={[0, 0, 0]} renderOrder={10}>
        <planeGeometry args={[1701, 1000]} />
        <meshBasicMaterial map={TEXTURAS.espacio} {...sinProfundidad} />
      </mesh>
      <mesh position={[1700, 0, 0]} scale={[-1, 1, 1]} renderOrder={10}>
        <planeGeometry args={[1700, 1000]} />
        <meshBasicMaterial map={TEXTURAS.espacio} side={THREE.DoubleSide} {...sinProfundidad} />
      </mesh>
    </group>
  );
}

/** El planeta del que se sale cruza la ventana y queda atrás. */
function Despedida({ origen, activa }) {
  const malla = useRef();
  const nombre = `p${origen}`;
  const suave = '.45,0,.55,1';
  useFrame(() => {
    const t = nave.salida.t;
    const [a, b, f] =
      t < 0.42
        ? [[0, 1250, 2.6], [-160, 520, 1.1], curva(suave)(t / 0.42)]
        : [[-160, 520, 1.1], [-1700, 330, 0.8], curva(suave)((t - 0.42) / 0.58)];
    const e = mezcla(a[2], b[2], f);
    malla.current.position.set(mezcla(a[0], b[0], f), -mezcla(a[1], b[1], f), 0);
    malla.current.scale.set(e, e, 1);
  });
  return (
    <group ref={malla} visible={activa}>
      <Lamina imagen={nombre} ancho={origen === 3 ? 1800 : 960} orden={13} />
    </group>
  );
}

function PlanetaDestino({ destino }) {
  const grupo = useRef();
  useFrame(() => {
    const { x, y, escala } = nave.planeta;
    grupo.current.position.set(x, -y, 0);
    grupo.current.scale.set(escala, escala, 1);
  });
  return (
    <group ref={grupo}>
      <Lamina imagen={`p${destino}`} ancho={600} orden={12} />
    </group>
  );
}

/** Plataforma de lanzamiento: se hunde bajo la ventana al despegar. */
function Tierra() {
  const grupo = useRef();
  const humo = useRef();
  const cielo = useMemo(() => {
    const g = new THREE.PlaneGeometry(1440, 502);
    g.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(
        [0, 1, 2, 3].flatMap((i) => [1, 1, 1, i < 2 ? 0 : 1]),
        4,
      ),
    );
    return g;
  }, []);
  useFrame(() => {
    const { y, sx, sy } = nave.humo;
    const k = Math.max(1, medidas.ancho / 1440, medidas.alto / 810);
    grupo.current.scale.set(k, k, 1);
    grupo.current.position.y = -nave.tierra.y * k;
    humo.current.position.y = -360 - y;
    humo.current.scale.set(sx, sy, 1);
  });
  return (
    <group ref={grupo}>
      <mesh geometry={cielo} position={[70, 519 + 21, 0]} renderOrder={20}>
        <meshBasicMaterial color="#1c1650" vertexColors {...sinProfundidad} />
      </mesh>
      <mesh position={[70, 115, 0]} renderOrder={21}>
        <planeGeometry args={[1440, 810]} />
        <meshBasicMaterial map={TEXTURAS.tierra} {...sinProfundidad} />
      </mesh>
      <group ref={humo} position={[70, -360, 0]}>
        <mesh position={[0, 160, 0]} renderOrder={22}>
          <planeGeometry args={[1320, 320]} />
          <meshBasicMaterial map={TEXTURAS.humo} {...sinProfundidad} />
        </mesh>
      </group>
    </group>
  );
}

export default function Espacio({ estado, children }) {
  const { fase, destino, origen } = estado;
  const vaiven = useRef();
  const enTierra = ['cabina', 'cuenta', 'despegue'].includes(fase);
  useFrame(({ clock }) => {
    const { x, y, giro } = nave.vaiven;
    const tiembla = fase === 'hiper' ? Math.sin(clock.elapsedTime * 52) * 2 : 0;
    vaiven.current.position.set(x + tiembla, -y + tiembla, -PERSPECTIVA);
    vaiven.current.rotation.z = -giro * GRADO;
  });
  return (
    <group ref={vaiven}>
      <Fondo />
      <Estelas opacidad={() => nave.estrellas.opacidad} />
      {!enTierra && <PlanetaDestino destino={destino > 4 ? 0 : destino} />}
      <Despedida origen={origen} activa={fase === 'salida' || fase === 'giro'} />
      <Tunel activo={fase === 'hiper'} />
      {children}
      {enTierra && <Tierra />}
    </group>
  );
}
