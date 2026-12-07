"use client";

import { useEffect } from "react";
import Script from "next/script";
import { ThemeProvider } from "@/components/ThemeProvider";
import MatrixLoader from "@/components/MatrixLoader";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const handleRejection = (event: PromiseRejectionEvent) => {
      const message = event.reason?.message ?? String(event.reason ?? "");
      if (message.includes("Clipboard API has been blocked")) event.preventDefault();
    };
    const handleError = (event: ErrorEvent) => {
      if (event.message?.includes("Clipboard API has been blocked")) event.preventDefault();
    };
    const clipboard = navigator.clipboard as Clipboard & { writeText?: (data: string) => Promise<void> };
    const originalWriteText = typeof clipboard?.writeText === "function" ? clipboard.writeText.bind(clipboard) : null;
    if (clipboard && typeof clipboard.writeText === "function") {
      clipboard.writeText = (text: string) => {
        if (window.parent !== window) return Promise.resolve();
        return originalWriteText ? originalWriteText(text).catch(() => Promise.resolve()) : Promise.resolve();
      };
    }
    window.addEventListener("unhandledrejection", handleRejection);
    window.addEventListener("error", handleError);
    return () => {
      window.removeEventListener("unhandledrejection", handleRejection);
      window.removeEventListener("error", handleError);
      if (clipboard && originalWriteText) clipboard.writeText = originalWriteText;
    };
  }, []);

  return (
    <>
      <Script
        id="orchids-browser-logs"
        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
        strategy="afterInteractive"
        data-orchids-project-id="d719dc7e-fbdf-4d00-b7b3-6128187f31c7"
      />
      <Script
        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
        strategy="afterInteractive"
        data-target-origin="*"
        data-message-type="ROUTE_CHANGE"
        data-include-search-params="true"
        data-only-in-iframe="true"
        data-debug="true"
        data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
      />
      <ThemeProvider>
        <MatrixLoader />
        {children}
      </ThemeProvider>
      <VisualEditsMessenger />
    </>
  );
}
