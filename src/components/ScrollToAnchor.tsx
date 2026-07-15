import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Keeps scrolling behaviour sane across client-side navigation:
 *  - jumps to the top on a fresh route change
 *  - smoothly scrolls to an in-page section when the URL carries a #hash
 * React Router does not do either of these out of the box, so nav links
 * like "/#how-it-works" would otherwise land you at the top of the page.
 */
const ScrollToAnchor = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Give the target route a tick to render before we look for the anchor.
      const id = hash.replace('#', '');
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!scroll()) {
        const timer = window.setTimeout(scroll, 120);
        return () => window.clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToAnchor;
