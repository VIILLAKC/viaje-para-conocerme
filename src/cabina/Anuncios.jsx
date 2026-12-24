import { CIERRE, PLANETAS, PORTADA } from '../datos/contenido';

/** Textos que aparecen sobre la ventana de la nave. */
export default function Anuncios({ estado: { fase, destino, cuenta } }) {
  const planeta = PLANETAS[destino];
  return (
    <>
      <header className="portada" style={{ opacity: fase === 'cabina' ? 1 : 0 }} aria-hidden={fase !== 'cabina'}>
        <h1>{PORTADA.titulo}</h1>
        <p>{PORTADA.texto}</p>
      </header>
      {fase === 'fin' && (
        <div className="portada cierre">
          <h1>{CIERRE.titulo}</h1>
          <p>{CIERRE.texto}</p>
        </div>
      )}
      {fase === 'giro' && (
        <div className="tramo">
          <p>{planeta?.orden ?? 'De vuelta'}</p>
          <p className="tramo-tema">{planeta?.titulo ?? 'a casa'}</p>
        </div>
      )}
      {fase === 'cuenta' && <div className="cuenta">{cuenta}</div>}
    </>
  );
}
