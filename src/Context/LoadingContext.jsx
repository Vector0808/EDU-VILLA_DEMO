import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { onPendingChange, getPending } from "../utils/loadingBus";
import { useLocation } from "react-router-dom";

const LoadingContext = createContext({ isLoading: false });

export function LoadingProvider({ children, minRouteSkeletonMs = 350, debounceMs = 120 }) {
  const location = useLocation();
  const [apiPending, setApiPending] = useState(getPending());
  const [routeChanging, setRouteChanging] = useState(false);
  const routeTimer = useRef(null);
  const debounceTimer = useRef(null);

  // Listen to API pending changes (debounced to avoid flicker)
  useEffect(() => {
    const unsub = onPendingChange((count) => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => setApiPending(count), debounceMs);
    });
    return () => unsub();
  }, [debounceMs]);

  // Route change -> force show skeleton for at least X ms
  useEffect(() => {
    setRouteChanging(true);
    if (routeTimer.current) clearTimeout(routeTimer.current);
    routeTimer.current = setTimeout(() => setRouteChanging(false), minRouteSkeletonMs);
    return () => clearTimeout(routeTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const isLoading = useMemo(() => routeChanging || apiPending > 0, [routeChanging, apiPending]);

  const value = useMemo(() => ({ isLoading }), [isLoading]);
  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>;
}

export function useGlobalLoading() {
  return useContext(LoadingContext);
}
