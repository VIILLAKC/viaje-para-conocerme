import { useEffect } from 'react';
import Escena from './escena/Escena';
import { useEscenario } from './escena/escenario';
import Hologramas from './hologramas/Hologramas';
import Atmosfera from './cabina/Atmosfera';
import Cabina from './cabina/Cabina';
import Anuncios from './cabina/Anuncios';
import Compuertas from './cabina/Compuertas';
import Controles from './cabina/Controles';
import Visor from './ilustraciones/Visor';
import { alternarPantallaCompleta, enPlaneta, useViaje, viaje } from './viaje';

const TECLAS = {
  ArrowRight: viaje.avanzar,
  PageDown: viaje.avanzar,
  ArrowLeft: viaje.retroceder,
  PageUp: viaje.retroceder,
  f: alternarPantallaCompleta,
  F: alternarPantallaCompleta,
};

function useTeclado() {
  useEffect(() => {
    const alPulsar = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const enBoton = e.target instanceof HTMLElement && e.target.closest('button');
      const accion = e.key === ' ' && !enBoton ? viaje.avanzar : TECLAS[e.key];
      if (!accion) return;
      e.preventDefault();
      accion();
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, []);
}

export default function App() {
  const estado = useViaje();
  const { ancho, alto, escala } = useEscenario();
  const { fase } = estado;
  useTeclado();

  const lienzo = { width: ancho, height: alto, transform: `scale(${escala})` };
  const tiembla = fase === 'despegue' || fase === 'entrada' ? 'tiembla' : '';
  return (
    <main className="ventana" style={{ height: alto * escala }}>
      <div className={`capa ${tiembla}`}>
        <Escena />
      </div>
      <div className="escenario" style={lienzo}>
        <div className={`capa ${tiembla}`}>
          {enPlaneta(estado) && <Hologramas key={estado.destino} estado={estado} />}
          <Atmosfera estado={estado} />
        </div>
        {fase === 'caminata' ? <Visor /> : <Cabina estado={estado} />}
        <Anuncios estado={estado} />
        <Compuertas cerradas={estado.puerta} />
        <Controles estado={estado} />
      </div>
    </main>
  );
}
