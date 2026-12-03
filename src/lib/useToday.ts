"use client";

import { useSyncExternalStore } from "react";
import { todayIST } from "@/lib/dates";

const subscribe = () => () => {};

/**
 * Today's date in India (YYYY-MM-DD) — but only in the browser.
 * Pages are pre-built, so during the build (and the first paint) this returns "",
 * which avoids showing the build day as "today".
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, todayIST, () => "");
}
