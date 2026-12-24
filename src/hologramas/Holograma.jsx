import { useMemo } from 'react';
import { azar } from '../escena/recursos';
import { SUELO } from '../movimiento';
import { EMBLEMAS } from '../ilustraciones/emblemas';

/** Convierte los <strong> del contenido en texto resaltado. */
const conResaltado = (texto) =>
  texto.split(/<strong>(.*?)<\/strong>/).map((parte, i) => (i % 2 ? <strong key={i}>{parte}</strong> : parte));

function Motas({ semilla, color }) {
  const motas = useMemo(() => {
    const r = azar(semilla);
    return Array.from({ length: 16 }, () => ({
      x: r.entre(-330, 330),
      tamano: r.entre(6, 14),
      dura: r.entre(2.2, 4.2),
      avance: r.entre(0, 4),
      color: r.uno(['#ffffff', color, '#ffd45e']),
    }));
  }, [semilla, color]);
  return (
    <div aria-hidden="true" className="motas">
      {motas.map((m, i) => (
        <div key={i} style={{ left: m.x, animationDuration: `${m.dura}s`, animationDelay: `-${m.avance}s` }}>
          <i style={{ width: m.tamano, height: m.tamano, background: m.color }} />
        </div>
      ))}
    </div>
  );
}

function Pantalla() {
  return (
    <>
      <div aria-hidden="true" className="pantalla">
        <div className="pantalla-lineas" />
        <div className="pantalla-barrido">
          <div />
        </div>
        <div className="pantalla-reflejo" />
        <div className="pantalla-encendido" />
      </div>
      <div aria-hidden="true" className="halo" />
      {['a', 'b', 'c'].map((lado) => (
        <div key={lado} aria-hidden="true" className={`esquina esquina-${lado}`}>
          <svg width="54" height="54" viewBox="0 0 54 54">
            <path d="M4 50V26Q4 4 26 4H50" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </>
  );
}

function Emblema({ planeta, numero, color }) {
  return (
    <div aria-hidden="true" className={`emblema ${planeta === 2 ? 'emblema-bajo' : ''}`}>
      <div className="emblema-brota">
        <div className="emblema-deriva">
          <svg width="150" height="150" viewBox="-15 -15 150 150">
            <circle cx="60" cy="60" r="60" fill="var(--fondo)" stroke={color} strokeWidth="6" />
            <g className="emblema-orbita">
              <circle
                cx="60"
                cy="60"
                r="71"
                fill="none"
                stroke={color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="70 41.5"
                opacity=".8"
              />
              <circle cx="131" cy="60" r="7" fill="#ffffff" />
            </g>
            {EMBLEMAS[planeta][numero - 1]}
          </svg>
        </div>
      </div>
    </div>
  );
}

const retraso = (linea) => ({ animationDelay: `${0.3 + linea * 0.32}s` });

export default function Holograma({ lugar, planeta, numero, contenido, color, activo, robot }) {
  const { x, d, giro } = lugar;
  return (
    <section
      className={`estacion ${activo ? 'activa' : ''}`}
      aria-hidden={!activo}
      style={{ transform: `translate3d(${x}px, 0, ${-d}px) rotateY(${-giro}deg)` }}
    >
      <div className="robot" style={{ top: SUELO - 196 }}>
        {robot}
      </div>
      <svg aria-hidden="true" className="haz" width="760" height="130" viewBox="0 0 760 130">
        <path d="M10 0H750L394 130H366Z" fill={color} opacity=".45" />
        <path className="haz-brillo" d="M180 0H580L388 130H372Z" fill="#ffffff" />
        {activo &&
          [0, 0.7, 1.4].map((espera) => (
            <ellipse
              key={espera}
              className="onda"
              cx="380"
              cy="120"
              rx="330"
              ry="15"
              style={{ animationDelay: `${espera}s` }}
            />
          ))}
      </svg>
      {activo && <Motas semilla={planeta * 10 + numero} color={color} />}
      <div className="panel">
        <div className="panel-cuerpo">
          {activo && <Pantalla />}
          <div className="panel-texto">
            <h2 style={retraso(0)}>{contenido.titulo}</h2>
            {contenido.parrafos.map((parrafo, i) => (
              <p key={i} style={retraso(i + 1)}>
                {conResaltado(parrafo)}
              </p>
            ))}
          </div>
          {activo && <Emblema planeta={planeta} numero={numero} color={color} />}
        </div>
      </div>
    </section>
  );
}
