import { useMemo } from 'react';
import { PLANETAS } from '../datos/contenido';
import { azar, imagen } from '../escena/recursos';
import Fuego from '../ilustraciones/Fuego';

function Nubes({ sentido }) {
  const nubes = useMemo(() => {
    const r = azar(5);
    return Array.from({ length: 9 }, (_, i) => ({
      left: `${r.entre(-20, 75)}%`,
      width: r.entre(560, 1100),
      animation: `${sentido} ${r.entre(1.2, 1.8)}s linear ${i * 0.3}s both`,
    }));
  }, [sentido]);
  return nubes.map((estilo, i) => <img key={i} className="nube" src={imagen('nube')} alt="" style={estilo} />);
}

/** Lluvia de diamantes de Neptuno. */
function Diamantes() {
  const gotas = useMemo(() => {
    const r = azar(3);
    return [14, 20, 12, 26, 16, 18, 30, 12, 22, 15, 17, 24].map((ancho) => ({
      ancho,
      left: `${r.uno([r.entre(4, 17), r.entre(78, 95)])}%`,
      top: `${r.entre(5, 60)}%`,
      animation: `caer ${r.entre(3, 6)}s linear -${r.entre(0, 6)}s infinite`,
    }));
  }, []);
  return gotas.map(({ ancho, ...estilo }, i) => (
    <svg key={i} className="gota" width={ancho} height={ancho * 1.3} viewBox="0 0 20 26" style={estilo}>
      <path d="M10 0L20 9L10 26L0 9Z" fill="#74c4ff" />
      <path d="M10 0L14 9L10 26L6 9Z" fill="#eafcff" />
    </svg>
  ));
}

const CEGADO = {
  entrada: 'opacity 1s ease-in 2s',
  ascenso: 'opacity 1.3s ease-in 2.2s',
  caida: 'none',
};

/** Nubes, fuego, polvo y destellos entre el paisaje y la ventana. */
export default function Atmosfera({ estado: { fase, destino, origen } }) {
  const lugar = fase === 'salida' || fase === 'giro' ? origen : destino;
  const enSuelo = ['caida', 'aterrizaje', 'posado', 'caminata', 'abordo', 'ascenso'].includes(fase);
  return (
    <div aria-hidden="true" className="capa">
      {fase === 'posado' && <img className="polvareda" src={imagen(destino === 1 ? 'polvo' : 'nube')} alt="" />}
      {enSuelo && destino === 4 && <Diamantes />}
      {fase === 'aterrizaje' && <Nubes sentido="suben" />}
      {fase === 'ascenso' && <Nubes sentido="bajan" />}
      {fase === 'entrada' && (
        <div className="capa arde">
          <Fuego />
        </div>
      )}
      {fase === 'vuelo' && <div className="capa llegada" />}
      <div
        className="capa"
        style={{
          background: PLANETAS[lugar]?.destello ?? '#ffffff',
          opacity: fase in CEGADO ? 1 : 0,
          transition: CEGADO[fase] ?? 'opacity 1.6s ease-out',
        }}
      />
    </div>
  );
}
