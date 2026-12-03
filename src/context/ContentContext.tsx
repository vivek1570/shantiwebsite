"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import { fetchContent, isSheetConnected, SiteContent } from "@/lib/cms";

/**
 * Holds the content from the Google Sheet.
 * 1. Pages are built with a snapshot of the Sheet (fast + good for Google search).
 * 2. In the browser we quietly fetch the latest Sheet data, so anything the admin
 *    adds shows up immediately, without rebuilding the website.
 * 3. The latest copy is remembered in the browser, so repeat visits are instant.
 */
const CACHE_KEY = "site-content-v1";

interface ContentContextType extends SiteContent {
  refresh: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType | null>(null);

export function ContentProvider({ initial, children }: { initial: SiteContent; children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(initial);

  const refresh = useCallback(async () => {
    if (!isSheetConnected()) return;
    try {
      const fresh = await fetchContent();
      setContent(fresh);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: fresh }));
    } catch (err) {
      console.warn("Could not refresh content from Google Sheet:", err);
    }
  }, []);

  useEffect(() => {
    if (!isSheetConnected()) return;
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore cached copy after hydration
      if (cached?.data?.source === "sheet") setContent(cached.data);
    } catch {}
    refresh();
  }, [refresh]);

  return <ContentContext.Provider value={{ ...content, refresh }}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside ContentProvider");
  return ctx;
}
