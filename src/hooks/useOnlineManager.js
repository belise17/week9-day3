import { useEffect, useState } from "react";
import { onlineManager } from "@tanstack/react-query";

export function useOnlineManager() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
      onlineManager.setOnline(true);
    };
    const handleOffline = () => {
      setOnline(false);
      onlineManager.setOnline(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    onlineManager.setOnline(navigator.onLine);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return online;
}
