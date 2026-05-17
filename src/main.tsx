import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'; // Eliminada la extensión .tsx para evitar conflictos de resolución en Vite
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'No se encontró el elemento root. Asegúrate de que index.html tenga un <div id="root"></div>'
  );
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
