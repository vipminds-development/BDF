"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

const ToastContext = createContext<() => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback(() => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 1400);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className={`toast${on ? " on" : ""}`} role="status">
        Copied
      </div>
    </ToastContext.Provider>
  );
}
