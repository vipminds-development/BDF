"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CHECKS_KEY, EVENT_DEFAULTS, VARS_KEY, type EventVars, type FieldId } from "@/lib/eventVars";

export type Checks = Record<string, 1>;

type EventContextValue = {
  vars: EventVars;
  setVar: (id: FieldId, value: string) => void;
  setVars: (patch: Partial<EventVars>) => void;
  checks: Checks;
  setCheck: (id: string, on: boolean) => void;
  resetChecks: () => void;
};

const EventContext = createContext<EventContextValue | null>(null);

function store(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function EventProvider({ children }: { children: React.ReactNode }) {
  const [vars, setVarsState] = useState<EventVars>(EVENT_DEFAULTS);
  const [checks, setChecks] = useState<Checks>({});

  // Load saved values after mount so server and client render the same defaults.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(VARS_KEY) || "{}") as Partial<EventVars>;
      const patch: Partial<EventVars> = {};
      for (const id of Object.keys(EVENT_DEFAULTS) as FieldId[]) {
        if (saved[id] !== undefined) patch[id] = saved[id];
      }
      setVarsState((prev) => ({ ...prev, ...patch }));
      setChecks(JSON.parse(localStorage.getItem(CHECKS_KEY) || "{}"));
    } catch {}
  }, []);

  const setVars = useCallback((patch: Partial<EventVars>) => {
    setVarsState((prev) => {
      const next = { ...prev, ...patch };
      store(VARS_KEY, next);
      return next;
    });
  }, []);

  const setVar = useCallback((id: FieldId, value: string) => setVars({ [id]: value }), [setVars]);

  const setCheck = useCallback((id: string, on: boolean) => {
    setChecks((prev) => {
      const next = { ...prev };
      if (on) next[id] = 1;
      else delete next[id];
      store(CHECKS_KEY, next);
      return next;
    });
  }, []);

  const resetChecks = useCallback(() => {
    setChecks({});
    store(CHECKS_KEY, {});
  }, []);

  return (
    <EventContext.Provider value={{ vars, setVar, setVars, checks, setCheck, resetChecks }}>{children}</EventContext.Provider>
  );
}

export function useEvent() {
  const ctx = useContext(EventContext);
  if (!ctx) throw new Error("useEvent must be used inside <EventProvider>");
  return ctx;
}
