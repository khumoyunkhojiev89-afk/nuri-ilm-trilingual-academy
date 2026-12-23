import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './lib/sync';
import { TeacherPage } from './both/Teacher';
import '@fontsource/amiri-quran/400.css';
import '@fontsource/noto-naskh-arabic/400.css';
import '@fontsource/noto-naskh-arabic/600.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode>{new URLSearchParams(location.search).has('ustoz') ? <TeacherPage /> : <App />}</React.StrictMode>);

if ('serviceWorker' in navigator && location.protocol !== 'file:' && import.meta.env.PROD) {
  window.addEventListener('load', () => { void navigator.serviceWorker.register('./sw.js'); });
}
// Ask the browser not to clear progress and recordings when storage runs low.
void navigator.storage?.persist?.();
