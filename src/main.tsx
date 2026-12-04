import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';

if (typeof window !== 'undefined') {
  const { pathname, hash } = window.location;
  if (hash && (pathname === '/' || pathname === '/index.html')) {
    window.history.replaceState({ page: 'landing' }, '', '/');
  } else if (pathname === '/index.html') {
    window.history.replaceState({ page: 'landing' }, '', '/');
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
