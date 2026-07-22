import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Progressive enhancement: mark that JS is live. Scroll-reveal only hides
// content once this class is present, so if JS fails to load the page is
// still fully visible instead of blank.
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
