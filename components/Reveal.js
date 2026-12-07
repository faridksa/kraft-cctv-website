'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Fades elements marked data-reveal in as they scroll into view. Without JavaScript, or with reduced motion,
// everything is simply visible.
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const items = [...document.querySelectorAll('[data-reveal]:not(.is-in)')];
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
