'use client';

import { useEffect } from 'react';

// Keeps `data-top` on the site header in sync with the scroll position so
// the CSS can turn the bar from transparent (over a hero) to solid.
export function HeaderTopState() {
  useEffect(() => {
    const header = document.getElementById('site-header');
    if (!header) return;
    const update = () => header.setAttribute('data-top', String(window.scrollY < 24));
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return null;
}
