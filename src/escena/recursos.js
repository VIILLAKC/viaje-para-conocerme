import * as THREE from 'three';

const ruta = (archivo) => `${import.meta.env.BASE_URL}mundos/${archivo}`;
const ARCHIVOS = {
  tierra: 'tierra.jpg',
  humo: 'humo.png',
  luna: 'luna.svg',
  satelite: 'satelite.svg',
  cometa: 'cometa.svg',
};
[
  'espacio',
  'marte',
  'jupiter',
  'saturno',
  'neptuno',
  'p0',
  'p1',
  'p2',
  'p3',
  'p4',
  'nube',
  'polvo',
  'torre',
  'roca1',
  'roca2',
  'roca3',
  'hielo1',
  'hielo2',
  'hielo3',
  'cristal1',
  'cristal2',
].forEach((n) => (ARCHIVOS[n] = `${n}.webp`));

export const imagen = (nombre) => ruta(ARCHIVOS[nombre]);
export const TEXTURAS = {};

/** Repite la descarga si la red falla un momento: sin todas las imágenes el viaje no puede empezar. */
async function descargar(cargador, url, intentos = 5) {
  for (let i = 1; ; i++) {
    try {
      return await cargador.loadAsync(url);
    } catch (error) {
      if (i === intentos) throw error;
      await new Promise((listo) => setTimeout(listo, 400 * i));
    }
  }
}

/** Descarga todas las imágenes y las sube a la tarjeta gráfica para que el viaje no dé tirones. */
export async function cargarTexturas(gl) {
  const cargador = new THREE.TextureLoader();
  const detalle = gl.capabilities.getMaxAnisotropy();
  await Promise.all(
    Object.keys(ARCHIVOS).map(async (nombre) => {
      if (!TEXTURAS[nombre]) {
        const t = await descargar(cargador, imagen(nombre));
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = Math.min(8, detalle);
        TEXTURAS[nombre] = t;
      }
      gl.initTexture(TEXTURAS[nombre]);
    }),
  );
}

export const proporcion = (nombre) => TEXTURAS[nombre].image.height / TEXTURAS[nombre].image.width;

/** Generador con semilla: el mismo paisaje en cada visita. */
export function azar(semilla) {
  let s = semilla * 7919 + 13;
  const siguiente = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    entre: (min, max) => min + (max - min) * siguiente(),
    uno: (lista) => lista[Math.floor(siguiente() * lista.length)],
  };
}
