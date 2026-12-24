import { useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { enPlaneta, useViaje, viaje } from '../viaje';
import Camara from './Camara';
import Encuentros from './Encuentros';
import Espacio from './Espacio';
import Planeta from './Planeta';
import { cargarTexturas } from './recursos';

function Universo() {
  const estado = useViaje();
  const { gl, scene, camera } = useThree();
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    cargarTexturas(gl).then(() => setCargado(true));
  }, [gl]);
  useEffect(() => {
    if (!cargado) return;
    gl.compile(scene, camera);
    document.fonts.ready.then(viaje.abrir);
  }, [cargado, gl, scene, camera]);

  if (!cargado) return null;
  const planeta = enPlaneta(estado);
  return (
    <>
      <Camara />
      <group visible={!planeta}>
        <Espacio estado={estado}>
          {estado.fase === 'vuelo' && <Encuentros destino={estado.destino} origen={estado.origen} />}
        </Espacio>
      </group>
      {[1, 2, 3, 4].map((n) => (
        <Planeta key={n} numero={n} visible={planeta && estado.destino === n} />
      ))}
    </>
  );
}

export default function Escena() {
  return (
    <Canvas flat dpr={[1, 2]} camera={{ manual: true }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <Universo />
    </Canvas>
  );
}
