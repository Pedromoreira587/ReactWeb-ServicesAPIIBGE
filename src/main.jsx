import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../ibge-react-webservice';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
