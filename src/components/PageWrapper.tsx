// ==========================================
// Page Wrapper — Smooth transitions + Meta tags
// ==========================================

import { useEffect, type ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export function PageWrapper({
  children,
  title,
  description,
}: PageWrapperProps) {
  useEffect(() => {
    // Update document title
    const baseTitle = "JeevanRakshak Pro";
    document.title = title ? `${title} | ${baseTitle}` : baseTitle;

    // Update meta description
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", description);
      }
    }

    // Scroll to top on page change
    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      document.title = baseTitle;
    };
  }, [title, description]);

  return <div className="animate-page-in">{children}</div>;
}
