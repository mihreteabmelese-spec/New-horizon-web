import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

async function mountApp() {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;

  const loader = document.getElementById('app-loading');
  const fallbackTimer = window.setTimeout(() => {
    loader?.remove();
  }, 4000);

  try {
    const { default: App } = await import('./App.tsx');
    const root = createRoot(rootEl);
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
    window.clearTimeout(fallbackTimer);
    loader?.remove();
  } catch (error) {
    console.error('Failed to mount the application:', error);
    loader?.remove();
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => {
    void mountApp();
  }, { once: true });
} else {
  void mountApp();
}
