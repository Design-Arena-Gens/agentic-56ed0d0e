'use client';
import { useEffect } from 'react';

export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isLocalhost = Boolean(
      window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname === '[::1]'
    );
    if ('serviceWorker' in navigator) {
      const swUrl = '/sw.js';
      navigator.serviceWorker
        .register(swUrl)
        .catch(() => {
          // No-op: SW registration can fail on some platforms; app still works
        });
      if (isLocalhost) {
        navigator.serviceWorker.getRegistrations().then(regs => {
          regs.forEach(reg => reg.update().catch(() => {}));
        });
      }
    }
  }, []);
  return null;
}
