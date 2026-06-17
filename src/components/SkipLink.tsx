/**
 * Keyboard-only "skip to main content" link. Visually hidden until it
 * receives focus, letting keyboard and screen-reader users jump past the
 * navigation straight to the page's <main> region.
 */
const SkipLink = () => (
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white focus:shadow-elevated focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
  >
    Skip to main content
  </a>
);

export default SkipLink;
