import { useEffect, useState } from 'react';

/** Tracks which section id is currently in the reading zone of the viewport. */
export const useActiveSection = (ids: string[]): string | null => {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');

  useEffect(() => {
    const sectionIds = key.split('|');
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        });
        if (visible.size === 0) {
          setActive(null);
          return;
        }
        // Pick the first section (in document order) intersecting the reading zone.
        const first = sectionIds.find((id) => visible.has(id)) ?? null;
        setActive(first);
      },
      // Reading zone: a band just under the sticky header
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
};
