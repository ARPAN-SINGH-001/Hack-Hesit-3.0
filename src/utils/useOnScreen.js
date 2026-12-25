import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether a section is within or near the viewport so offscreen
 * decorative CSS animations can pause without affecting visible frames.
 */
export function useOnScreen(rootMargin = "250px 0px") {
  const ref = useRef(null);
  const [isOnScreen, setIsOnScreen] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnScreen(entry.isIntersecting);
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, isOnScreen];
}
