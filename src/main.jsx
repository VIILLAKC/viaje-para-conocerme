import { createRoot } from 'react-dom/client';
import '@fontsource/unbounded/latin-700.css';
import '@fontsource/figtree/latin-400.css';
import '@fontsource/figtree/latin-600.css';
import '@fontsource/figtree/latin-700.css';
import './estilos/base.css';
import './estilos/animaciones.css';
import './estilos/cabina.css';
import './estilos/hologramas.css';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);
