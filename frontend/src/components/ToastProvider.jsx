// src/components/ToastProvider.jsx
import { createContext, useContext, useMemo, useState } from "react";
import { X } from "lucide-react";

const ToastCtx = createContext(null);

export function useToast() {
  return useContext(ToastCtx);
}

function ToastItem({ t, onClose }) {
  const tone =
    t.type === "ok"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : t.type === "warn"
      ? "border-amber-200 bg-amber-50 text-amber-900"
      : "border-rose-200 bg-rose-50 text-rose-900";

  return (
    <div className={`w-[340px] rounded-2xl border p-3 shadow-lg ${tone}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-sm font-black">{t.title}</div>
          {t.desc ? <div className="mt-1 text-xs opacity-80">{t.desc}</div> : null}
        </div>
        <button
          className="rounded-xl p-1 hover:bg-white/70"
          onClick={onClose}
          type="button"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const api = useMemo(() => {
    function push(type, title, desc) {
      const id = crypto.randomUUID();
      const t = { id, type, title, desc };
      setToasts((p) => [t, ...p].slice(0, 5));
      setTimeout(() => {
        setToasts((p) => p.filter((x) => x.id !== id));
      }, 3200);
    }
    return {
      ok: (title, desc) => push("ok", title, desc),
      warn: (title, desc) => push("warn", title, desc),
      error: (title, desc) => push("error", title, desc),
    };
  }, []);

  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div className="fixed right-4 top-4 z-[9999] flex flex-col gap-2">
        {toasts.map((t) => (
          <ToastItem key={t.id} t={t} onClose={() => setToasts((p) => p.filter((x) => x.id !== t.id))} />
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
