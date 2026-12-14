import { useCallback, useRef, useState } from "react";

/**
 * Manages independent per-card refreshing states so triggering a refresh
 * on one card or section only runs its own handler and spinner.
 */
export function useCardRefresh(handlers) {
  const [refreshing, setRefreshing] = useState({});
  const handlersRef = useRef(handlers);
  const inFlightRef = useRef({});
  handlersRef.current = handlers;

  const refreshCard = useCallback(async (key) => {
    const handler = handlersRef.current?.[key];
    if (!handler || inFlightRef.current[key]) return;

    inFlightRef.current[key] = true;
    setRefreshing((prev) => ({ ...prev, [key]: true }));
    try {
      await handler();
    } finally {
      inFlightRef.current[key] = false;
      setRefreshing((prev) => ({ ...prev, [key]: false }));
    }
  }, []);

  const isRefreshing = useCallback(
    (key) => Boolean(refreshing[key]),
    [refreshing]
  );

  return { refreshing, refreshCard, isRefreshing };
}

