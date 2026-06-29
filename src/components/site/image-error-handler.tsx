"use client";

import { useEffect } from "react";

/**
 * Globally intercepts image load errors and replaces broken images
 * with a branded gradient placeholder so the layout never shows
 * broken alt-text. Also applies a subtle blur-up background.
 */
export function ImageErrorHandler() {
  useEffect(() => {
    const onError = (e: Event) => {
      const img = e.target as HTMLImageElement;
      if (img.tagName !== "IMG") return;
      // Hide the broken image; the parent container's gradient bg shows through
      img.style.opacity = "0";
      img.style.visibility = "hidden";
    };
    document.addEventListener("error", onError, true);
    return () => document.removeEventListener("error", onError, true);
  }, []);

  return null;
}
