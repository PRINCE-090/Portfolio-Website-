import { useEffect, useState } from 'react';

/**
 * Tracks the currently active section ID based on scroll position.
 * Works reliably for both short and tall sections regardless of viewport height.
 */
export function useActiveSection(sectionIds: string[], defaultId = 'home'): string {
  const [activeId, setActiveId] = useState(defaultId);

  useEffect(() => {
    const resolveActiveSection = () => {
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      // Activation line just below the fixed navbar (~30% down the viewport)
      const activationLine = Math.max(120, window.innerHeight * 0.3);
      let current = elements[0].id;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationLine) {
          current = el.id;
        }
      }

      // Ensure the final section highlights cleanly when scrolled to the bottom
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (reachedBottom) {
        current = elements[elements.length - 1].id;
      }

      setActiveId(current);
    };

    resolveActiveSection();
    window.addEventListener('scroll', resolveActiveSection, { passive: true });
    window.addEventListener('resize', resolveActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', resolveActiveSection);
      window.removeEventListener('resize', resolveActiveSection);
    };
  }, [sectionIds]);

  return activeId;
}
