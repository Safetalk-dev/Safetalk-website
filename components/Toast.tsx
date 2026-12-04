"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

type ToastType = "success" | "info" | "warning";

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
}

interface ToastContextType {
  toast: (options: { title: string; description?: string; type?: ToastType }) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description, type = "success" }: { title: string; description?: string; type?: ToastType }) => {
      const id = Math.random().toString(36).slice(2, 9);
      setToasts((current) => [...current, { id, title, description, type }]);
      window.setTimeout(() => removeToast(id), 4200);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(100%-2rem,22rem)] flex-col gap-2">
        {toasts.map((item) => (
          <div key={item.id} className="pointer-events-auto rounded-2xl bg-[#142421] p-4 text-[#f4f7f5] shadow-lg" role="status">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium">{item.title}</p>
              <button type="button" onClick={() => removeToast(item.id)} className="text-sm text-[#c5d5ce]" aria-label="Dismiss">
                Close
              </button>
            </div>
            {item.description && <p className="mt-1 text-sm leading-relaxed text-[#c5d5ce]">{item.description}</p>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within a ToastProvider");
  return context;
}
