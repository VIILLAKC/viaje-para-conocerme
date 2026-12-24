import { RUTA } from '../datos/contenido';
import { alternarPantallaCompleta, viaje } from '../viaje';

const ETIQUETAS = { cabina: 'Despegar', posado: 'Salir a explorar', fin: 'Volver a empezar' };
const PASOS = ['Caminar', 'Seguir caminando', 'Seguir caminando', 'Volver a la nave'];

export default function Controles({ estado: { fase, destino, paso, ocupado, listo } }) {
  const lugar = destino % RUTA.length;
  return (
    <>
      <nav aria-label="Ruta del viaje" className="ruta">
        {RUTA.map(({ nombre, color }, i) => (
          <button
            key={nombre}
            type="button"
            aria-label={`Ir a ${i ? '' : 'la '}${nombre}`}
            aria-current={i === lugar ? 'location' : undefined}
            onClick={() => viaje.irA(i)}
          >
            <span aria-hidden="true" style={{ background: color }} />
            {nombre}
          </button>
        ))}
      </nav>
      <button type="button" className="completa" aria-label="Pantalla completa" onClick={alternarPantallaCompleta}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
          <path d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5" />
        </svg>
      </button>
      {listo && !ocupado && (
        <button type="button" className="accion" onClick={viaje.avanzar}>
          {ETIQUETAS[fase] ?? PASOS[paso]}
        </button>
      )}
      {['giro', 'hiper', 'vuelo'].includes(fase) && (
        <button type="button" className="saltar" onClick={viaje.saltarVuelo}>
          Saltar vuelo
        </button>
      )}
    </>
  );
}
