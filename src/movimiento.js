import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
gsap.ticker.lagSmoothing(500, 33);

export const curva = (puntos) => CustomEase.get(puntos) || CustomEase.create(puntos, puntos);

/* Medidas del escenario: 1 unidad = 1 px de un lienzo de 810 de alto. */
export const PERSPECTIVA = 900;
export const SUELO = 330;
/** Hologramas de cada planeta: x, distancia y giro en grados. */
export const ESTACIONES = [
  { x: -380, d: 2300, giro: -14 },
  { x: 420, d: 3900, giro: 12 },
  { x: -260, d: 5600, giro: -8 },
];
const rad = (g) => (g * Math.PI) / 180;
/** Dónde se detiene quien camina: junto a la nave y frente a cada holograma. */
const PARADAS = [
  { x: 0, d: 0, giro: 0 },
  ...ESTACIONES.map(({ x, d, giro }) => ({
    x: x - PERSPECTIVA * Math.sin(rad(giro)),
    d: d - PERSPECTIVA * Math.cos(rad(giro)),
    giro,
  })),
];

/** Valores que GSAP anima y que la escena 3D y los hologramas leen en cada cuadro. */
export const nave = {
  camara: { x: 0, d: 0, giro: 0, altura: 0 },
  mirada: { x: 0, y: 0 },
  espacio: { giro: 0 },
  planeta: { x: 1400, y: 0, escala: 0.06 },
  vaiven: { x: 0, y: 0, giro: 0 },
  salida: { t: 0 },
  estrellas: { opacidad: 0 },
  tierra: { y: 0 },
  humo: { y: 60, sx: 1, sy: 1 },
};
const { camara, espacio, planeta, vaiven, salida, estrellas, tierra, humo } = nave;

const a = (objetivo, dura, ease, valores, delay = 0) =>
  gsap.to(objetivo, { ...valores, duration: dura, ease: ease === 'none' ? ease : curva(ease), delay, overwrite: true });
const fijar = (objetivo, valores) => {
  gsap.killTweensOf(objetivo);
  Object.assign(objetivo, valores);
};
const enRuta = () => {
  fijar(espacio, { giro: -1400 });
  gsap.killTweensOf(planeta);
  Object.assign(planeta, { x: 0, y: 0 });
};

const FASES = {
  cabina() {
    fijar(tierra, { y: 0 });
    fijar(humo, { y: 60, sx: 1, sy: 1 });
    fijar(espacio, { giro: 0 });
    fijar(planeta, { x: 1400, y: 0, escala: 0.06 });
    fijar(estrellas, { opacidad: 0 });
  },
  cuenta() {
    a(humo, 3.6, '0,0,.58,1', { y: -130, sx: 1.2, sy: 1.3 });
  },
  despegue() {
    a(tierra, 5.1, '.6,0,.8,.6', { y: 1500 });
  },
  salida() {
    fijar(tierra, { y: 1500 });
    fijar(espacio, { giro: 0 });
    fijar(planeta, { x: 1400, y: 0, escala: 0.06 });
    fijar(estrellas, { opacidad: 0 });
    fijar(salida, { t: 0 });
    a(salida, 5.1, 'none', { t: 1 });
  },
  giro() {
    a(espacio, 3.2, '.5,0,.3,1', { giro: -1400 }, 1.8);
    a(planeta, 3.2, '.5,0,.3,1', { x: 0 }, 1.8);
  },
  hiper() {
    enRuta();
    a(planeta, 3.2, 'none', { escala: 0.1 });
  },
  vuelo() {
    enRuta();
    a(planeta, 9.5, '.5,.05,.6,1', { escala: 0.8 });
    a(estrellas, 0.8, '.25,.1,.25,1', { opacidad: 1 });
    gsap.killTweensOf(vaiven);
    const t = gsap.timeline({ defaults: { ease: curva('.42,0,.58,1') } });
    t.to(vaiven, { x: 50, y: -16, giro: -5, duration: 2.09 })
      .to(vaiven, { x: -56, y: 14, giro: 6, duration: 2.66 })
      .to(vaiven, { x: 26, y: -8, giro: -3, duration: 2.47 })
      .to(vaiven, { x: 0, y: 0, giro: 0, duration: 2.28 });
  },
  entrada() {
    enRuta();
    a(planeta, 3, '.7,0,.9,.6', { escala: 7 });
    a(estrellas, 0.8, '.25,.1,.25,1', { opacidad: 1 });
  },
  caida() {
    fijar(camara, { x: 0, d: 0, giro: 0, altura: 1700 });
  },
  aterrizaje() {
    a(camara, 6, '.15,.7,.25,1', { altura: 0 });
  },
  posado() {
    fijar(camara, { altura: 0 });
  },
  abordo() {
    fijar(camara, { x: 0, d: 0, giro: 0, altura: 0 });
  },
  ascenso() {
    fijar(camara, { x: 0, d: 0, giro: 0 });
    a(camara, 3.7, '.6,0,.9,.6', { altura: 1700 });
  },
  fin() {
    enRuta();
    a(planeta, 3, '.2,.7,.3,1', { x: 150, y: 62, escala: 0.5 });
    a(estrellas, 0.8, '.25,.1,.25,1', { opacidad: 0 });
  },
};

/** Traduce cada cambio del guion a movimiento de cámara, planetas y cohete. */
export function moverNave(antes, s) {
  if (s.fase !== antes.fase) {
    if (s.fase !== 'vuelo') a(vaiven, 0.6, '.25,.1,.25,1', { x: 0, y: 0, giro: 0 });
    FASES[s.fase]?.();
    if (s.fase === 'caminata') {
      const { x, d, giro } = PARADAS[s.paso];
      fijar(camara, { x, d, giro, altura: 0 });
    }
  } else if (s.fase === 'caminata' && s.paso !== antes.paso) {
    const { x, d, giro } = PARADAS[s.paso];
    a(camara, 2.8, '.45,.05,.4,1', { x, d, giro });
  }
}
