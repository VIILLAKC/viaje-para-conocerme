# Un viaje para conocerme

Presentación personal contada como un viaje espacial en primera persona: el cohete despega de la Tierra, vuela de planeta en planeta y en cada uno se camina para descubrir una parte de la historia.

**Ver en línea:** https://viillakc.github.io/viaje-para-conocerme/

| Parada  | Tema                     |
| ------- | ------------------------ |
| Marte   | Quién soy                |
| Júpiter | Mi trayectoria           |
| Saturno | Mi aporte a la comunidad |
| Neptuno | Hacia dónde voy          |

## Cómo se maneja

- **Avanzar:** botón amarillo, `→`, espacio o `Av Pág` (sirve con un control de presentaciones).
- **Regresar un paso:** `←` o `Re Pág`.
- **Pantalla completa:** botón de la esquina superior derecha o tecla `F`.
- **Ir directo a un planeta:** menú superior.
- **Saltar vuelo:** botón que aparece durante cada viaje.

Está pensada para pantallas de escritorio y proyector.

## Desarrollo

```bash
npm install
npm run dev
```

Los textos están en `src/datos/contenido.js`.

## Publicación

```bash
npm run deploy
```

Compila el proyecto y sube el resultado a la rama `gh-pages`, que es la que sirve GitHub Pages.

## Tecnologías

React, Three.js (React Three Fiber), GSAP y Vite.
