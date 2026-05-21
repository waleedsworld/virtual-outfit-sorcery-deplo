import { ArrowRight, Sparkles, Star, Shirt, Wand2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '50k+', label: 'Try-ons generated' },
  { value: '4.9', label: 'Average rating' },
  { value: '~8s', label: 'Per render' },
];

const HeroSection = () => {
  return (
    <section className="mesh-bg grain relative min-h-screen w-full flex flex-col items-center justify-center pt-28 pb-16 px-6 md:px-12 overflow-hidden">
      {/* Floating atmosphere */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[hsl(var(--brand-3))]/20 blur-3xl animate-blob" style={{ animationDelay: '3s' }} />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[hsl(var(--brand-2))]/15 blur-3xl animate-blob" style={{ animationDelay: '6s' }} />

      <div className="relative max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="space-y-7">
          <div className="reveal-up inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            AI-Powered Virtual Try-On
          </div>

          <h1 className="reveal-up delayed-100 font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight">
            Virtual Try On{' '}
            <br className="hidden md:block" />
            <span className="text-gradient-animated italic">Reimagined.</span>
          </h1>

          <p className="reveal-up delayed-200 text-muted-foreground text-lg leading-relaxed max-w-md">
            Experience clothing virtually before you buy. Our AI creates
            strikingly realistic try-ons matched to your style and body type —
            in seconds.
          </p>

          <div className="reveal-up delayed-300 flex flex-col sm:flex-row gap-4">
            <Link
              to="/try-on"
              className="shine group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-[hsl(var(--brand-2))] text-white px-7 py-3.5 rounded-xl font-medium shadow-xl shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/40"
            >
              <Wand2 size={18} />
              Try It Now
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/#how-it-works"
              className="inline-flex items-center justify-center gap-2 border border-border bg-background/60 backdrop-blur-sm text-foreground hover:bg-secondary px-7 py-3.5 rounded-xl font-medium transition-colors"
            >
              How It Works
            </Link>
          </div>

          {/* Trust / stats strip */}
          <div className="reveal-up delayed-400 flex items-center gap-8 pt-2">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-semibold text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="reveal-up delayed-500 flex items-center gap-1.5 text-sm text-muted-foreground">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-[hsl(var(--brand-3))] text-[hsl(var(--brand-3))]" />
              ))}
            </div>
            Loved by shoppers &amp; designers worldwide
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full max-w-md mx-auto md:ml-auto scale-in delayed-200">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-[hsl(var(--brand-3))]/20 blur-2xl" />
          <div className="relative h-full w-full rounded-[1.5rem] overflow-hidden shadow-2xl ring-1 ring-white/40 dark:ring-white/10">
            <img
              src="https://cdn.dribbble.com/userupload/10622566/file/original-ecafdfef4ef785e6317c3dc647ad25aa.jpg"
              alt="AI Virtual Try-On Showcase"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-foreground shadow-lg">
              <Sparkles size={13} className="text-primary" />
              AI Generated
            </div>
          </div>

          {/* Floating secondary card */}
          <div className="absolute -bottom-8 -right-6 w-44 rounded-2xl overflow-hidden shadow-2xl glass-card scale-in delayed-400 animate-blob" style={{ animationDuration: '9s' }}>
            <img
              src="https://cdn.dribbble.com/userupload/15705594/file/original-1e4c30780c5f7c9777b9834fa368fc23.jpg"
              alt="Virtual Try-On Example"
              className="w-full aspect-square object-cover"
            />
          </div>

          {/* Floating pill */}
          <div className="absolute -top-5 -left-5 inline-flex items-center gap-2 rounded-2xl bg-background/90 backdrop-blur-md px-4 py-2.5 shadow-xl ring-1 ring-border scale-in delayed-300">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[hsl(var(--brand-3))]/15 text-[hsl(var(--brand-3))]">
              <Shirt size={16} />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Any garment</div>
              <div className="text-[11px] text-muted-foreground">Realistic fit</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center items-center">
        <div className="w-7 h-11 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
