import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

if (typeof HTMLInputElement !== 'undefined' && !('switch' in HTMLInputElement.prototype)) {
  import('input-switch-polyfill');
}
if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
  import('@microsoft/focusgroup-polyfill').then((mod) => {
    if (typeof mod.polyfillBodyAndObserve === 'function') {
      mod.polyfillBodyAndObserve();
    } else if (typeof mod.polyfill === 'function') {
      mod.polyfill(document.body);
    }
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
