import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import paisajes from '../datos/paisajes.json';
import { PLANETAS } from '../datos/contenido';
import { medidas } from './escenario';
import { TEXTURAS, proporcion } from './recursos';

const elipse = (w, l) => new THREE.EllipseCurve(0, 0, w / 2, l / 2, 0, Math.PI * 2);
const figura = (puntos) => new THREE.ShapeGeometry(new THREE.Shape(puntos));

/** Contorno orgánico: cuatro cuartos de elipse, uno por esquina, con radios en porcentaje. */
function mancha(w, l, r) {
  const f = Math.min(1, 100 / Math.max(r[0] + r[1], r[1] + r[2], r[2] + r[3], r[3] + r[0]));
  const esquinas = [
    [-1, 1, r[0], Math.PI],
    [1, 1, r[1], Math.PI / 2],
    [1, -1, r[2], 0],
    [-1, -1, r[3], -Math.PI / 2],
  ];
  const puntos = [];
  esquinas.forEach(([sx, sy, radio, inicio]) => {
    const rx = (w * radio * f) / 100;
    const ry = (l * radio * f) / 100;
    for (let i = 0; i <= 14; i++) {
      const a = inicio - (i / 14) * (Math.PI / 2);
      puntos.push(new THREE.Vector2(sx * (w / 2 - rx) + rx * Math.cos(a), sy * (l / 2 - ry) + ry * Math.sin(a)));
    }
  });
  return figura(puntos);
}

function redondeado(w, l, r) {
  const s = new THREE.Shape();
  const [x, y] = [w / 2, l / 2];
  s.moveTo(-x + r, -y)
    .lineTo(x - r, -y)
    .absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return new THREE.ShapeGeometry(s, 8);
}

/** Cada parche del suelo se dibuja como una o varias capas planas de color. */
function capas({ tipo, w, l, color, radios, puntos }) {
  if (tipo === 'crater')
    return [
      [figura(elipse(w * 1.1, l + w * 0.1).getPoints(48)), '#ff9a62', 0],
      [figura(elipse(w, l).getPoints(48)), '#8f3040', 0],
      [figura(elipse(w * 0.96, l - w * 0.11).getPoints(48)), color, -w * 0.055],
    ];
  if (tipo === 'plataforma')
    return [
      [redondeado(w, l, 44), '#ffe9c8', 0],
      [redondeado(w - 28, l - 28, 30), '#8d5490', 0],
      [redondeado(w - 52, l - 52, 18), color, 0],
    ];
  if (tipo === 'mancha') return [[mancha(w, l, radios), color, 0]];
  return [[figura(puntos.map(([x, y]) => new THREE.Vector2((x / 100 - 0.5) * w, (0.5 - y / 100) * l))), color, 0]];
}

export default function Planeta({ numero, visible }) {
  const cielo = useRef();
  const camara = useThree((s) => s.camera);
  const { objetos, suelo } = paisajes[numero];
  const parches = useMemo(
    () => [...suelo].sort((a, b) => b.y - a.y).flatMap((p) => capas(p).map(([g, color, dy]) => ({ p, g, color, dy }))),
    [suelo],
  );
  useFrame(() => {
    if (!visible || !cielo.current) return;
    const k = Math.max(1, medidas.ancho / 1440);
    cielo.current.position.set(camara.position.x, camara.position.y, camara.position.z - 12000);
    // Solo el cielo ignora la altura y el avance: siempre está igual de lejos
    cielo.current.scale.set(k, k, 1);
  });
  return (
    <group visible={visible}>
      <mesh ref={cielo} renderOrder={0}>
        <planeGeometry args={[3400 * 10.667, 1500 * 10.667]} />
        <meshBasicMaterial map={TEXTURAS[PLANETAS[numero].cielo]} depthTest={false} depthWrite={false} />
      </mesh>
      {parches.map(({ p, g, color, dy }, i) => (
        <group key={i} position={[p.x, -p.y, -p.d]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh geometry={g} position={[0, dy, 0]} renderOrder={1 + i / 1000}>
            <meshBasicMaterial color={color} depthFunc={THREE.AlwaysDepth} transparent />
          </mesh>
        </group>
      ))}
      {objetos.map(([imagen, x, y, d, w], i) => {
        const h = w * proporcion(imagen);
        return (
          <mesh key={i} position={[x, -y + h / 2, -d]} renderOrder={5}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={TEXTURAS[imagen]} transparent depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
}
