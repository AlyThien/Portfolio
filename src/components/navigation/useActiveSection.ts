import { useEffect, useState } from 'react';

/** The id of the section crossing the middle of the screen, or null when none of them is on the page. */
export function useActiveSection(ids: readonly string[], path: string) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [ids, path]);

  return active;
}
