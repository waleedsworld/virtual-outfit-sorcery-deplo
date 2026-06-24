import { useLocation } from 'react-router-dom';

export type LandingVariant = 'a' | 'b';

/**
 * Reads the active landing/hero variant from the URL query string.
 *
 * Usage:
 *   /            -> variant "a" (default control)
 *   /?variant=b  -> variant "b" (A/B test challenger)
 *
 * The choice is intentionally URL-driven (not random) so the variant is
 * shareable, deterministic, and easy to QA. Any value other than "b"
 * falls back to the control ("a").
 */
export function useLandingVariant(): LandingVariant {
  const { search } = useLocation();
  const value = new URLSearchParams(search).get('variant')?.toLowerCase();
  return value === 'b' ? 'b' : 'a';
}
