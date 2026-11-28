"use client";

import { useEffect, useState } from "react";
import { getLocalDateKey } from "@/store/selectors/dashboardSelectors";

export function useDashboardDate() {
  const [dateKey, setDateKey] = useState("");

  useEffect(() => {
    const updateDate = () => {
      setDateKey(getLocalDateKey(new Date()));
    };

    updateDate();

    const interval = window.setInterval(updateDate, 30000);

    window.addEventListener("focus", updateDate);
    document.addEventListener("visibilitychange", updateDate);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", updateDate);
      document.removeEventListener("visibilitychange", updateDate);
    };
  }, []);

  return {
    dateKey,
    isReady: dateKey !== "",
  };
}