import type { SupportState } from "@/types/support.type";

import {
  SUPPORT_STORAGE_KEY,
  SUPPORT_STORAGE_VERSION,
} from "./persistence.constants";

import {
  persistedSupportSchema,
  hasValidSupportReferences,
} from "./persistence.schema";

export function loadSupportState(): SupportState | null {
  if (typeof window === "undefined") return null;

  try {
    const storedValue = window.localStorage.getItem(SUPPORT_STORAGE_KEY);

    if (!storedValue) return null;

    const parsed = persistedSupportSchema.safeParse(JSON.parse(storedValue));

    if (!parsed.success) {
      console.warn("[SupportFlow] Invalid persisted state.");
      return null;
    }

    if (parsed.data.version !== SUPPORT_STORAGE_VERSION) {
      console.warn("[SupportFlow] Unsupported storage version.");
      return null;
    }

    if (!hasValidSupportReferences(parsed.data.state)) {
      console.warn("[SupportFlow] Invalid persisted references.");
      return null;
    }

    return parsed.data.state;
  } catch (error) {
    console.error("[SupportFlow] Failed to restore saved state:", error);
    return null;
  }
}

export function saveSupportState(state: SupportState): boolean {
  if (typeof window === "undefined") return false;

  try {
    const payload = {
      version: SUPPORT_STORAGE_VERSION,
      savedAt: new Date().toISOString(),
      state,
    };

    window.localStorage.setItem(
      SUPPORT_STORAGE_KEY,
      JSON.stringify(payload)
    );

    return true;
  } catch (error) {
    console.error("[SupportFlow] Failed to persist state:", error);
    return false;
  }
}

export function clearSupportStorage(): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.removeItem(SUPPORT_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("[SupportFlow] Failed to clear saved state:", error);
    return false;
  }
}