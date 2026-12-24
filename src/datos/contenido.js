// Todo lo que se lee durante el viaje. Los párrafos admiten <strong>.
export const PORTADA = {
  titulo: 'Un viaje para conocerme',
  texto: 'Soy Israel Villa. Sube a bordo y recorre conmigo cuatro planetas.',
};

export const CIERRE = { titulo: 'Gracias por viajar conmigo', texto: '¿Qué te gustaría preguntarme?' };

export const TIERRA = { nombre: 'Tierra', color: '#7be0a0' };

export const PLANETAS = {
  1: {
    nombre: 'Marte',
    orden: 'Primera parada',
    titulo: 'Quién soy',
    cielo: 'marte',
    color: '#ff8450',
    fondo: '#4a1638',
    destello: '#ffb27a',
    encabezado: '#ffb08a',
    letrero: { x: 0, y: -290, ancho: 1500, tamano: 128, color: '#ffffff' },
    paradas: [
      {
        titulo: 'Hola, soy Israel',
        parrafos: [
          'Vivo en Ciudad de México y la computación me atrapa desde hace años: me asombra todo lo que cabe en un dispositivo del tamaño de un anillo.',
        ],
      },
      {
        titulo: 'En mi tiempo libre',
        parrafos: ['Sigo construyendo. Creo páginas web y proyectos personales para probar tecnologías nuevas.'],
      },
      {
        titulo: 'Lo que me apasiona',
        parrafos: [
          'Automatizar lo complejo y encontrar patrones en los datos. En finanzas, entender cómo gastamos y por qué.',
        ],
      },
    ],
  },
  2: {
    nombre: 'Júpiter',
    orden: 'Segunda parada',
    titulo: 'Mi trayectoria',
    cielo: 'jupiter',
    color: '#ffdca6',
    fondo: '#4a2050',
    destello: '#ffe6bd',
    encabezado: '#ffdca6',
    letrero: { x: -430, y: -300, ancho: 1300, tamano: 112, color: '#4a2050' },
    paradas: [
      {
        titulo: 'Mi recorrido',
        parrafos: [
          'Cuatro años entre desarrollo, datos e inteligencia artificial.',
          'Pasé por imagen médica, automatización y telecomunicaciones. <strong>Hoy, banca.</strong>',
        ],
      },
      {
        titulo: 'IA para directivos',
        parrafos: [
          'De muchos reportes a un solo lugar, con un asistente que explica los indicadores.',
          '<strong>La clave:</strong> darle a la IA solo los datos que necesita cada respuesta.',
        ],
      },
      {
        titulo: 'Formación y una lección',
        parrafos: [
          'Informática en la UNAM y maestría en IA en la UNIR, que terminaré en mayo de 2027.',
          '<strong>Mi lección:</strong> entender bien el problema y entregar valor pronto.',
        ],
      },
    ],
  },
  3: {
    nombre: 'Saturno',
    orden: 'Tercera parada',
    titulo: 'Mi aporte a la comunidad',
    cielo: 'saturno',
    color: '#e9a7e0',
    fondo: '#33195e',
    destello: '#f3cfe0',
    encabezado: '#f3bdea',
    letrero: { x: -60, y: -60, ancho: 1250, tamano: 128, color: '#ffffff' },
    paradas: [
      {
        titulo: 'Lo que espero',
        parrafos: ['Un equipo donde podamos aprender unos de otros y trabajar con fluidez.'],
      },
      {
        titulo: 'Cómo quiero contribuir',
        parrafos: ['Con IA generativa útil, que parta de una necesidad real y llegue a usarse.'],
      },
      {
        titulo: 'Lo que puedo compartir',
        parrafos: ['Lideré a 4 ingenieros y fui mentor de 6. Me gusta enseñar tanto como aprender.'],
      },
    ],
  },
  4: {
    nombre: 'Neptuno',
    orden: 'Última parada',
    titulo: 'Hacia dónde voy',
    cielo: 'neptuno',
    color: '#6fbcff',
    fondo: '#101c66',
    destello: '#a8ecff',
    encabezado: '#9fdcff',
    letrero: { x: 0, y: -290, ancho: 1500, tamano: 128, color: '#ffffff' },
    paradas: [
      {
        titulo: 'Hoy: aprender y aportar',
        parrafos: ['Conocer a fondo cómo construimos aquí y entregar con calidad desde lo pequeño.'],
      },
      {
        titulo: 'Después: construir',
        parrafos: ['Responder por soluciones de IA completas, del diseño a producción: confiables, seguras y útiles.'],
      },
      {
        titulo: 'A futuro: ser referente',
        parrafos: ['Hacer crecer a otros: compartir lo que sé y ayudar a tomar mejores decisiones.'],
      },
    ],
  },
};

export const RUTA = [TIERRA, ...Object.values(PLANETAS)];
