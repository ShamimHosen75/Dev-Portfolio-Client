import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export type ToastVariant = 'info' | 'success' | 'error';

type Toast = {
  id: number;
  title: string;
  message: string;
  variant: ToastVariant;
  leaving: boolean;
  entered: boolean;
};

type ToastContextValue = {
  showToast: (title: string, message: string, variant?: ToastVariant) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const VISIBLE_MS = 3400;
const EXIT_MS = 300;

const dotColor: Record<ToastVariant, string> = {
  info: 'bg-sky-400',
  success: 'bg-emerald-400',
  error: 'bg-rose-400',
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const showToast = useCallback(
    (title: string, message: string, variant: ToastVariant = 'info') => {
      const id = nextId.current++;
      setToasts((list) => [...list, { id, title, message, variant, leaving: false, entered: false }]);
      // Enter on next frame so the transition runs
      requestAnimationFrame(() =>
        setToasts((list) => list.map((t) => (t.id === id ? { ...t, entered: true } : t))),
      );
      schedule(() => {
        setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
        schedule(() => setToasts((list) => list.filter((t) => t.id !== id)), EXIT_MS);
      }, VISIBLE_MS);
    },
    [schedule],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-24 right-6 z-[60] flex flex-col gap-2.5 pointer-events-none"
        role="status"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const shown = t.entered && !t.leaving;
          return (
            <div
              key={t.id}
              className={`glass-card pointer-events-auto rounded-xl px-4 py-3.5 max-w-xs sm:max-w-sm flex items-start gap-3 transition-all duration-300 ${
                shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${dotColor[t.variant]}`} />
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-primary">{t.title}</p>
                <p className="text-xs text-secondary leading-relaxed">{t.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
};
