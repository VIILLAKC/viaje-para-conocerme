import { useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { moverNave } from './movimiento';

/*
 * Guion del viaje. Fases:
 *   cabina → cuenta → despegue → salida → giro → hiper → vuelo → entrada
 *   → caida → aterrizaje → posado → caminata → abordo → ascenso → salida …
 *   y, tras el último planeta, fin.
 * destino: 0 Tierra, 1-4 planetas, 5 regreso a casa. paso: 0 junto a la nave, 1-3 hologramas.
 */
const INICIAL = {
  fase: 'cabina',
  destino: 0,
  origen: 0,
  paso: 0,
  cuenta: 3,
  ocupado: false,
  puerta: true,
  caminando: false,
  holograma: false,
  listo: false,
};
const ULTIMO = 4;
const EN_PLANETA = ['caida', 'aterrizaje', 'posado', 'caminata', 'abordo', 'ascenso'];

let estado = INICIAL;
let guion = null;
const oyentes = new Set();

function poner(cambios) {
  const antes = estado;
  estado = { ...estado, ...cambios };
  moverNave(antes, estado);
  oyentes.forEach((avisar) => avisar());
}

/** Reproduce una lista de [segundos de espera, cambios] y cancela el guion anterior. */
function reproducir(pasos) {
  guion?.kill();
  guion = null;
  let t = 0;
  const pendientes = [];
  pasos.forEach(([espera, cambios]) => {
    t += espera;
    if (t === 0) poner(cambios);
    else pendientes.push([t, cambios]);
  });
  if (!pendientes.length) return;
  guion = gsap.timeline();
  pendientes.forEach(([momento, cambios]) => guion.call(poner, [cambios], momento));
}

const volverACabina = () => [
  [0, { puerta: true, ocupado: true }],
  [0.9, { fase: 'cabina', destino: 0, paso: 0, cuenta: 3 }],
  [0.25, { puerta: false }],
  [1, { ocupado: false }],
];

function llegar(destino) {
  if (destino > ULTIMO) return [[0, { fase: 'fin', ocupado: false }]];
  if (destino === 0) return volverACabina();
  return [
    [0, { fase: 'entrada', ocupado: true }],
    [3, { fase: 'caida' }],
    [0.12, { fase: 'aterrizaje' }],
    [6.2, { fase: 'posado', ocupado: false }],
  ];
}

const volar = (destino, origen) => [
  [0, { fase: 'salida', destino, origen, paso: 0 }],
  [0.08, { fase: 'giro' }],
  [5, { fase: 'hiper' }],
  [3.2, { fase: 'vuelo' }],
  [9.5, {}],
  ...llegar(destino),
];

function partir() {
  const { fase } = estado;
  const base = { ocupado: true, caminando: false };
  if (fase === 'cabina' || fase === 'cuenta')
    return [
      [0, { fase: 'cuenta', cuenta: 3, ...base }],
      [0.9, { cuenta: 2 }],
      [0.9, { cuenta: 1 }],
      [0.9, { fase: 'despegue' }],
      [5.2, {}],
    ];
  if (fase === 'caminata')
    return [
      [0, { puerta: true, ...base }],
      [0.9, { fase: 'abordo' }],
      [0.25, { puerta: false }],
      [1, { fase: 'ascenso' }],
      [3.5, {}],
    ];
  if (EN_PLANETA.includes(fase))
    return [
      [0, { fase: 'ascenso', puerta: false, ...base }],
      [3.5, {}],
    ];
  return [[0, { puerta: false, ...base }]];
}

const lugar = () => (estado.destino > ULTIMO ? 0 : estado.destino);
const viajar = (destino) => reproducir([...partir(), ...volar(destino, lugar())]);
const caminar = (paso) =>
  reproducir([
    [0, { paso, ocupado: true, caminando: true, holograma: false }],
    [2.3, { holograma: true }],
    [0.6, { caminando: false }],
    [0.5, { ocupado: false }],
  ]);

export const viaje = {
  /** Abre las compuertas cuando todo está cargado. */
  abrir() {
    if (!estado.listo)
      reproducir([
        [0, { listo: true, ocupado: true }],
        [0.3, { puerta: false }],
        [1, { ocupado: false }],
      ]);
  },
  avanzar() {
    const { fase, paso, destino, ocupado, listo } = estado;
    if (ocupado || !listo) return;
    if (fase === 'cabina') viajar(1);
    else if (fase === 'posado')
      reproducir([
        [0, { puerta: true, ocupado: true }],
        [0.9, { fase: 'caminata', paso: 0, holograma: false }],
        [0.25, { puerta: false }],
        [1.1, { ocupado: false }],
      ]);
    else if (fase === 'caminata' && paso < 3) caminar(paso + 1);
    else if (fase === 'caminata') viajar(destino + 1);
    else if (fase === 'fin') reproducir(volverACabina());
  },
  retroceder() {
    if (!estado.ocupado && estado.fase === 'caminata' && estado.paso > 0) caminar(estado.paso - 1);
  },
  saltarVuelo() {
    if (['giro', 'hiper', 'vuelo'].includes(estado.fase)) reproducir(llegar(estado.destino));
  },
  irA(destino) {
    if (estado.listo && lugar() !== destino) viajar(destino);
  },
};

const suscribir = (avisar) => {
  oyentes.add(avisar);
  return () => oyentes.delete(avisar);
};
export const leer = () => estado;
export const useViaje = () => useSyncExternalStore(suscribir, leer);
export const enPlaneta = (s) => EN_PLANETA.includes(s.fase);

export function alternarPantallaCompleta() {
  const p = document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.();
  p?.catch?.(() => {});
}

if (import.meta.env.DEV) window.viaje = { ...viaje, leer, poner };
