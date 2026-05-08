import { init } from '@bworlds/launchkit';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

init({ buildSlug: 'pokedex-database-pro-xkel-bolt-host' });

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
