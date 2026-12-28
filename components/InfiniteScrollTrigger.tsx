"use client";

import { useEffect, useRef } from "react";

type InfiniteScrollTriggerProps = {
  onVisible: () => void;
};

export function InfiniteScrollTrigger({
  onVisible,
}: InfiniteScrollTriggerProps) {
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onVisible();
      },
      // Start 200px early, so products are ready before the user reaches the end.
      { rootMargin: "200px" },
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [onVisible]);

  return <div ref={triggerRef} aria-hidden="true" className="h-px" />;
}
