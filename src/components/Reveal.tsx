"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades in [data-reveal] elements as they scroll into view. Only elements still below
 * the fold are hidden, so content is never lost without JavaScript.
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealState = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const hidden: HTMLElement[] = [];
    for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.revealState = "pending";
      hidden.push(element);
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of hidden) delete element.dataset.revealState;
    };
  }, [pathname]);

  return null;
}
