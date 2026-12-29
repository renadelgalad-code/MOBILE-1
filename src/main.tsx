import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { getPerfProfile } from './lib/devicePerf';
import './styles.css';

const perf = getPerfProfile();
if (perf.lowRam) document.documentElement.classList.add('dk-low-ram');
if (perf.isTouchDevice) document.documentElement.classList.add('dk-touch');

const root = document.getElementById('root');
if (!root) throw new Error('#root fehlt im HTML.');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
