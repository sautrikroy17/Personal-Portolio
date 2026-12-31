import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './mobile.css'
import App from './App.jsx'
import LenisProvider from './components/layout/LenisProvider'
import { loadPortfolioStats } from './lib/portfolio-stats'

async function mount() {
  const stats = loadPortfolioStats();
  // Pick the fonts for this visit before any text is laid out.
  let timeout;
  const deadline = new Promise(resolve => { timeout = setTimeout(() => resolve(false), 180); });
  const faces = Promise.all([
    document.fonts.load('700 1em "Plus Jakarta Sans"'),
    document.fonts.load('700 1em "Space Grotesk"'),
  ]).then(results => results.every(result => result.length > 0), () => false);

  const ready = await Promise.race([faces, deadline]);
  clearTimeout(timeout);
  if (!ready) document.documentElement.dataset.fontFallback = 'true';
  await stats;

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <LenisProvider>
        <App />
      </LenisProvider>
    </StrictMode>,
  );
}

mount();
