/**
 * Suspense fallback shown while a lazily-loaded route chunk downloads.
 * Announced politely to assistive tech and honours reduced-motion via the
 * global stylesheet (which neutralises the spin animation).
 */
const PageLoader = () => (
  <div
    className="min-h-screen flex items-center justify-center bg-background"
    role="status"
    aria-live="polite"
  >
    <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
    <span className="sr-only">Loading…</span>
  </div>
);

export default PageLoader;
