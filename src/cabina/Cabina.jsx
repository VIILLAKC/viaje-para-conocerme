import Guante from '../ilustraciones/Guante';
import { PLANETAS, TIERRA } from '../datos/contenido';

const VENTANA =
  'M186 78Q720 34 1254 78Q1290 82 1298 116L1352 466Q1358 506 1318 516Q720 610 122 516Q82 506 88 466L142 116Q150 82 186 78Z';

/** Marco de la ventana: se estira para llenar cualquier pantalla. */
function Marco() {
  return (
    <svg aria-hidden="true" className="lleno" viewBox="0 0 1440 810" preserveAspectRatio="none">
      <path fillRule="evenodd" d={`M-40 -40H1480V850H-40Z ${VENTANA}`} fill="#2b2068" />
      <path d="M-40 560Q720 660 1480 560V850H-40Z" fill="#1d1550" />
      <path d={VENTANA} fill="none" stroke="#120c38" strokeWidth="30" />
      <path d={VENTANA} fill="none" stroke="#6d5fc0" strokeWidth="8" />
      {['M452 50L372 566', 'M988 50L1068 566'].map((d) => (
        <g key={d} fill="none">
          <path d={d} stroke="#120c38" strokeWidth="30" />
          <path d={d} stroke="#4a3c98" strokeWidth="16" />
        </g>
      ))}
      <path d="M200 110L300 104L236 440L160 440ZM326 103L352 102L290 440L264 440Z" fill="#ffffff" opacity=".07" />
    </svg>
  );
}

/** Medidores y remaches, anclados a un costado sin deformarse. */
function Lateral({ lado, colores: [aro, izquierda] }) {
  const x = lado === 'izquierdo' ? 150 : 90;
  const orilla = lado === 'izquierdo' ? 60 : 180;
  return (
    <svg aria-hidden="true" className={`lateral lateral-${lado}`} width="240" height="810" viewBox="0 0 240 810">
      {[120, 300, 480].map((y) => (
        <circle key={y} cx={orilla} cy={y} r="9" fill="#120c38" />
      ))}
      <circle cx={x} cy="668" r="58" fill="#120c38" />
      <circle
        cx={x}
        cy="668"
        r="44"
        fill="none"
        stroke={aro}
        strokeWidth="10"
        strokeDasharray="190 90"
        transform={`rotate(130 ${x} 668)`}
      />
      <path className="aguja" d={`M${x} 668l22 -28`} stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
      {[izquierda, '#ff5a4d', aro].map((color, i) => (
        <rect key={i} x={x - 54 + i * 40} y="746" width="28" height="28" rx="9" fill={color} />
      ))}
    </svg>
  );
}

const AVISOS = {
  cabina: 'Todo listo',
  cuenta: 'Encendiendo motores',
  despegue: 'Despegando de',
  fin: 'De regreso a',
  caida: 'Aterrizando en',
  aterrizaje: 'Aterrizando en',
  posado: 'Llegamos a',
  abordo: 'Saliendo de',
  ascenso: 'Saliendo de',
};
const AVANCE = { giro: 0.3, hiper: 0.7, vuelo: 1, entrada: 1 };
const DURACION = { giro: 5, hiper: 3.2, vuelo: 9.5 };

function Tablero({ fase, destino }) {
  const enTierra = fase === 'cabina' || fase === 'cuenta';
  const planeta = enTierra ? null : PLANETAS[destino];
  const aviso = (AVISOS[fase] ?? 'Rumbo a') + (planeta || enTierra ? '' : ' la');
  return (
    <div role="status" className="tablero">
      <p className="tablero-aviso">{aviso}</p>
      <p className="tablero-lugar">{planeta?.nombre ?? TIERRA.nombre}</p>
      <div aria-hidden="true" className="tablero-ruta" style={{ opacity: AVANCE[fase] ? 1 : 0 }}>
        <div
          style={{
            transform: `scaleX(${AVANCE[fase] ?? 0})`,
            transition: DURACION[fase] ? `transform ${DURACION[fase]}s linear` : 'none',
          }}
        />
      </div>
    </div>
  );
}

export default function Cabina({ estado: { fase, destino } }) {
  const vibra = ['cuenta', 'despegue', 'entrada', 'aterrizaje'].includes(fase) ? 'vibra' : '';
  return (
    <div className={`capa ${vibra}`}>
      <Marco />
      <Lateral lado="izquierdo" colores={['#7be0a0', '#ffd45e']} />
      <Lateral lado="derecho" colores={['#ff8450', '#6fbcff']} />
      <div className="mandos">
        <svg aria-hidden="true" className="lleno" viewBox="0 0 1440 810">
          <rect x="532" y="604" width="376" height="100" rx="26" fill="#120c38" stroke="#4a3c98" strokeWidth="6" />
          <Guante x={392} />
          <Guante x={1048} espejo />
        </svg>
        <Tablero fase={fase} destino={destino} />
      </div>
    </div>
  );
}
