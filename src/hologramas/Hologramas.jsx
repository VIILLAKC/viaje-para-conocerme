import { PLANETAS } from '../datos/contenido';
import { mundoHtml } from '../escena/Camara';
import { ESTACIONES } from '../movimiento';
import RobotMarte from '../ilustraciones/RobotMarte';
import RobotJupiter from '../ilustraciones/RobotJupiter';
import RobotSaturno from '../ilustraciones/RobotSaturno';
import RobotNeptuno from '../ilustraciones/RobotNeptuno';
import Holograma from './Holograma';

const ROBOTS = { 1: RobotMarte, 2: RobotJupiter, 3: RobotSaturno, 4: RobotNeptuno };

/** Título y hologramas del planeta: HTML nítido colocado en el mismo espacio 3D que el paisaje. */
export default function Hologramas({ estado }) {
  const { destino, fase, paso, caminando, holograma } = estado;
  const planeta = PLANETAS[destino];
  const Robot = ROBOTS[destino];
  const { x, y, ancho, tamano, color } = planeta.letrero;
  const aPie = fase === 'caminata';
  const colores = {
    '--color': planeta.color,
    '--fondo': planeta.fondo,
    '--encabezado': planeta.encabezado,
  };
  return (
    <div className="mundo" style={colores}>
      <div className="mundo-origen" ref={(nodo) => void (mundoHtml.nodo = nodo)}>
        <div
          className="letrero"
          style={{
            width: ancho,
            transform: `translate3d(${x}px, ${y}px, -1500px) translate(-50%, -100%)`,
            opacity: aPie && paso === 0 ? 1 : 0,
          }}
        >
          {aPie && <h1 style={{ fontSize: tamano, color }}>{planeta.titulo}</h1>}
        </div>
        {ESTACIONES.map((lugar, i) => (
          <Holograma
            key={i}
            lugar={lugar}
            planeta={destino}
            numero={i + 1}
            contenido={planeta.paradas[i]}
            color={planeta.color}
            activo={aPie && paso === i + 1 && (!caminando || holograma)}
            robot={<Robot />}
          />
        ))}
      </div>
    </div>
  );
}
