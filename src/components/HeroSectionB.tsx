import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * HeroSectionB — the "B" challenger in the landing-page A/B test.
 *
 * Deliberately distinct from the default HeroSection (control / variant "a"):
 *  - Layout: single-column, centered, full-bleed dark gradient stage
 *    (control is a two-column split with a light radial wash).
 *  - Headline: benefit-led "See It On You. Before You Buy." vs. the
 *    control's brand-led "Virtual Try On Reimagined".
 *  - CTA: primary "Start Free Try-On" + social-proof trust row, vs. the
 *    control's "Try It Now / Learn More" pair.
 *
 * Rendered by Index when the URL carries ?variant=b (see useLandingVariant).
 */
const HeroSectionB = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center pt-24 pb-20 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 text-white">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-16 w-[28rem] h-[28rem] rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative max-w-3xl mx-auto w-full flex flex-col items-center text-center space-y-8 fade-in">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium backdrop-blur">
          <Sparkles size={15} className="text-indigo-300" />
          Powered by AI — no fitting room required
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
          See It On You.
          <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-indigo-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent">
            {' '}Before You Buy.
          </span>
        </h1>

        <p className="text-white/70 text-lg md:text-xl max-w-xl">
          Upload a photo, pick an outfit, and watch our AI dress you in seconds.
          Shop with total confidence — zero guesswork, zero returns.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Link
            to="/try-on"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-slate-900 transition-all hover:gap-3 hover:bg-indigo-100"
          >
            Start Free Try-On
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/#how-it-works"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
          >
            See How It Works
          </Link>
        </div>

        {/* social-proof trust row — unique to variant B */}
        <div className="flex flex-col items-center gap-3 pt-6 sm:flex-row sm:gap-6">
          <div className="flex items-center gap-1 text-amber-300">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>
          <p className="text-sm text-white/60">
            Loved by <span className="font-semibold text-white">50,000+</span> shoppers worldwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionB;
