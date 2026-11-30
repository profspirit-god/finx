import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/globals.css';

import {
  ThemeProvider,
  ToastProvider,
  DialogProvider,
  TooltipProvider,
  MotionProvider,
  ErrorBoundary,
  AuthProvider,
} from '@/app/providers';
import { initDB } from '@/app/bootstrap/initDB';
import { initSeed } from '@/app/bootstrap/initSeed';
import { initPWA } from '@/app/bootstrap/initPWA';
import BootSplash from '@/app/bootstrap/BootSplash';

function Root() {
  const [ready, setReady] = useState(false);

  React.useEffect(() => {
    void (async () => {
      try {
        await initDB();
        await initSeed();
      } catch (err) {
        console.error('[FinX] DB bootstrap failed:', err);
      }
      void initPWA();
      // Apply font size before first paint to avoid layout shift
      const { applySavedFontSize } = await import('@/lib/hooks/useFontSize');
      applySavedFontSize();
      setReady(true);
    })();
  }, []);

  if (!ready) return <BootSplash />;

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <MotionProvider>
          <ToastProvider>
            <DialogProvider>
              <TooltipProvider>
                <AuthProvider>
                  <BrowserRouter>
                    <App />
                  </BrowserRouter>
                </AuthProvider>
              </TooltipProvider>
            </DialogProvider>
          </ToastProvider>
        </MotionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);