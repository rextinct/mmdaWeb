import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { CheckCircle2, Info, X } from "lucide-react";

const ToastContext = createContext(null);

/* Wrap the app shell once; any component can then call `const toast = useToast(); toast("Message")`. */
export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => setItems((list) => list.filter((t) => t.id !== id)), []);

  const toast = useCallback(
    (message, { tone = "ok", title, duration = 4200 } = {}) => {
      const id = nextId.current++;
      setItems((list) => [...list.slice(-2), { id, message, tone, title }]);
      window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  const value = useMemo(() => toast, [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div className={`toast ${t.tone}`} key={t.id}>
            {t.tone === "ok" ? <CheckCircle2 size={16} /> : <Info size={16} />}
            <div className="toast-t">
              {t.title && <b>{t.title}</b>}
              <span>{t.message}</span>
            </div>
            <button className="toast-x" aria-label="Dismiss" onClick={() => dismiss(t.id)}>
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
