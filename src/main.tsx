import './styles/globals.css';
import './index.css';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { initVercelAnalytics } from './lib/utils/analytics';
import { applyStoredConsent } from './lib/utils/consent';

initVercelAnalytics();
applyStoredConsent();

const root = createRoot(document.getElementById('root')!);

root.render(<App />);
