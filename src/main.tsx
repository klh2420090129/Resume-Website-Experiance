import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles/tokens.css';
import { assetUrl } from './utils/assetUrl';
import App from './App.tsx';

// Expose Vite-base-aware public image URLs to CSS Modules so backgrounds resolve
// identically under local dev (`/`) and GitHub Pages (`/Resume-Website-Experiance/`).
const rootStyle = document.documentElement.style;
rootStyle.setProperty('--asset-systems-wall', `url('${assetUrl('assets/environments/systems-observatory-wall.webp')}')`);
rootStyle.setProperty('--asset-systems-hero', `url('${assetUrl('assets/environments/systems-observatory-hero.webp')}')`);
rootStyle.setProperty('--asset-systems-drafting', `url('${assetUrl('assets/environments/systems-architectural-drafting.svg')}')`);
rootStyle.setProperty('--asset-perspectives-wall', `url('${assetUrl('assets/environments/perspectives-gallery-wall.webp')}')`);
rootStyle.setProperty('--asset-perspectives-dusk', `url('${assetUrl('assets/environments/perspectives-dusk-mural.webp')}')`);
rootStyle.setProperty('--asset-perspectives-stillness', `url('${assetUrl('assets/environments/perspectives-stillness-mural.webp')}')`);
rootStyle.setProperty('--asset-perspectives-horizon', `url('${assetUrl('assets/perspectives/exhibition-horizon-01.webp')}')`);
rootStyle.setProperty('--asset-resume-desk', `url('${assetUrl('assets/environments/resume-archival-desk.webp')}')`);
rootStyle.setProperty('--asset-resume-ruler', `url('${assetUrl('assets/environments/resume-desk-ruler.svg')}')`);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
