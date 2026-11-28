"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { Headset, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { makeStore, type AppStore } from "@/store/store";
import { restoreSupportState } from "@/store/slices/supportSlice";
import { loadSupportState, saveSupportState } from "@/store/persistence/supportPersistence";

interface ReduxProviderProps {
  children: ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  const storeRef = useRef<AppStore | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  const store = storeRef.current;

  useEffect(() => {
    const savedState = loadSupportState();

    if (savedState) {
      store.dispatch(restoreSupportState(savedState));
    }

    let previousSupportState = store.getState().support;
    let hasShownStorageError = false;

    const unsubscribe = store.subscribe(() => {
      const currentSupportState = store.getState().support;

      if (currentSupportState === previousSupportState) return;

      previousSupportState = currentSupportState;

      const saved = saveSupportState(currentSupportState);

      if (!saved && !hasShownStorageError) {
        hasShownStorageError = true;
        toast.warning("Browser storage is unavailable. Your changes may not survive a refresh.");
      }

      if (saved) {
        hasShownStorageError = false;
      }
    });

    setIsHydrated(true);

    return unsubscribe;
  }, [store]);

  return (
    <Provider store={store}>
      {isHydrated ? children : <WorkspaceLoadingScreen />}
    </Provider>
  );
}

function WorkspaceLoadingScreen() {
  return (
    <div role="status" aria-live="polite" className="flex h-dvh w-full flex-col items-center justify-center bg-background px-5">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
        <Headset className="h-8 w-8" strokeWidth={1.8} />
      </div>

      <h1 className="mt-5 text-xl font-semibold tracking-tight">
        SupportFlow
      </h1>

      <p className="mt-1.5 text-sm text-muted-foreground">
        Preparing your support workspace...
      </p>

      <Loader2 className="mt-5 h-5 w-5 animate-spin text-primary" />
    </div>
  );
}