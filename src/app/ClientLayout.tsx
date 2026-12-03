"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LanguageProvider } from "@/context/LanguageContext";
import { ContentProvider } from "@/context/ContentContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NoticeBar from "@/components/NoticeBar";
import type { SiteContent } from "@/lib/cms";

export default function ClientLayout({ children, initialContent }: { children: ReactNode; initialContent: SiteContent }) {
  const isAdmin = usePathname()?.startsWith("/admin");

  return (
    <LanguageProvider>
      <ContentProvider initial={initialContent}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {!isAdmin && <NoticeBar />}
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        {!isAdmin && <Footer />}
      </ContentProvider>
    </LanguageProvider>
  );
}
