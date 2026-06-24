# Landing Hero A/B Variants

The home page (`/`) ships with two selectable hero/landing experiences so we
can A/B test messaging and layout without a second deployment. Selection is
**URL-driven** (deterministic and shareable), not random.

## How to switch

| URL | Variant | Description |
| --- | --- | --- |
| `/` | **A** (control, default) | Two-column split hero on a light radial background. Brand-led headline **"Virtual Try On Reimagined"** with a **"Try It Now / Learn More"** CTA pair. |
| `/?variant=b` | **B** (challenger) | Single-column, centered hero on a full-bleed dark indigo gradient. Benefit-led headline **"See It On You. Before You Buy."** with a rounded **"Start Free Try-On"** primary CTA and a 5-star social-proof trust row. |

Any `variant` value other than `b` falls back to the control (`a`).

## What differs between A and B

- **Layout** — A is a 2-column grid with product imagery on the right; B is a
  centered single column with no hero image, focused on the message.
- **Theme** — A uses the light surface; B uses a dark gradient stage with
  ambient glows.
- **Headline** — brand-led (A) vs. benefit-led (B).
- **CTA** — square buttons "Try It Now / Learn More" (A) vs. pill buttons
  "Start Free Try-On / See How It Works" plus a social-proof row (B).

Everything below the hero (feature sections, How It Works, About, footer CTA)
is shared by both variants.

## Implementation

- `src/hooks/use-variant.ts` — `useLandingVariant()` reads `?variant=` from the
  URL and returns `'a'` or `'b'`.
- `src/components/HeroSectionB.tsx` — the challenger hero (new file; the control
  `HeroSection.tsx` is untouched).
- `src/pages/Index.tsx` — renders `<HeroSectionB />` when the variant is `b`,
  otherwise the default `<HeroSection />`.

## Manual QA

```bash
npm run dev
# open http://localhost:8080/           -> control hero
# open http://localhost:8080/?variant=b -> challenger hero
```
