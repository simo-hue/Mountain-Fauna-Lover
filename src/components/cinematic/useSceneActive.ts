"use client";

import { useEffect, useState, type RefObject } from "react";

// Keep the scene ready just before it scrolls into view in either direction.
export function useSceneActive(ref: RefObject<Element | null>, media?: string) {
  const [active, setActive] = useState<boolean>();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const query = media ? window.matchMedia(media) : undefined;
    let nearby = false;
    const update = () =>
      setActive(nearby && !document.hidden && (query?.matches ?? true));

    const observer = new IntersectionObserver(
      (entries) => {
        nearby = entries[entries.length - 1].isIntersecting;
        update();
      },
      { rootMargin: "96px 0px" },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    query?.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      query?.removeEventListener("change", update);
    };
  }, [ref, media]);

  return active;
}
