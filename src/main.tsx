import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

function renderBootFallback(reason?: string) {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;
  rootEl.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.setAttribute('dir', 'rtl');
  wrapper.style.cssText =
    'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#F4FAF9;color:#0F2A27;font-family:Cairo,system-ui,sans-serif;';

  const card = document.createElement('div');
  card.style.cssText =
    'max-width:420px;width:100%;background:#FFFFFF;border:1px solid #D5E6E3;border-radius:20px;padding:28px;text-align:center;box-shadow:0 12px 32px rgba(15,42,39,0.08);';

  const heading = document.createElement('h1');
  heading.textContent = 'تعذّر تحميل PLAY STORE';
  heading.style.cssText = 'margin:0 0 8px;font-size:20px;font-weight:800;';

  const desc = document.createElement('p');
  desc.textContent =
    'حدث خلل أثناء بدء التشغيل. اضغط الزر بالأسفل لإعادة التحميل.';
  desc.style.cssText = 'margin:0 0 18px;font-size:14px;color:#45625E;line-height:1.6;';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'إعادة تحميل التطبيق';
  btn.style.cssText =
    'background:#0A8378;color:#fff;border:0;border-radius:12px;padding:12px 24px;font-size:14px;font-weight:700;cursor:pointer;';
  btn.onclick = () => window.location.reload();

  card.appendChild(heading);
  card.appendChild(desc);

  if (reason) {
    const code = document.createElement('p');
    code.setAttribute('dir', 'ltr');
    code.textContent = reason;
    code.style.cssText =
      'margin:0 0 16px;font-size:11px;color:#64748B;background:#F4FAF9;padding:8px 10px;border-radius:10px;word-break:break-word;font-family:monospace;';
    card.appendChild(code);
  }

  card.appendChild(btn);
  wrapper.appendChild(card);
  rootEl.appendChild(wrapper);
}

// Safely register Service Worker only on valid origins (never blocks app boot)
try {
  const isLocal =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  const canRegisterSw =
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' || isLocal);

  if (canRegisterSw) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration failures in restricted preview frames
      });
    });
  }
} catch {
  // Never fail startup because of SW availability
}

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root element #root was not found in index.html');
  }

  createRoot(rootElement).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error);
  console.error('PLAY STORE boot error:', error);
  renderBootFallback(msg);
}
