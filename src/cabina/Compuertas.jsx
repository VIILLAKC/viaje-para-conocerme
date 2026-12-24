/** Compuertas de la nave: cubren los cambios de escena. */
export default function Compuertas({ cerradas }) {
  return (
    <div aria-hidden="true" className={`compuertas ${cerradas ? 'cerradas' : ''}`}>
      <div className="hoja hoja-izquierda">
        <div />
      </div>
      <div className="hoja hoja-derecha">
        <div />
      </div>
    </div>
  );
}
