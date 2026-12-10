import { useEffect, useRef, useState } from 'react';

/** Fires once when the element first enters the viewport. */
export const useInViewOnce = <T extends Element>(threshold = 0.08) => {
  const ref = useRef<T | null>(null);
  // Without IntersectionObserver support, just show everything.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, inView]);

  return { ref, inView };
};
