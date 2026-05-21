import { Upload, Shirt, Cpu, Download, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '1',
    icon: Upload,
    title: 'Upload Your Photo',
    description: 'Upload a clear photo of yourself to serve as the base for your virtual try-on experience.',
  },
  {
    number: '2',
    icon: Shirt,
    title: 'Choose a Garment',
    description: 'Select the clothing item you want to try on virtually from our catalog or upload your own.',
  },
  {
    number: '3',
    icon: Cpu,
    title: 'AI Processing',
    description: 'Our advanced AI algorithm processes both images and generates a realistic composite.',
  },
  {
    number: '4',
    icon: Download,
    title: 'View & Download',
    description: 'See yourself in the new outfit and download the result to share with friends or save for later.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative py-24 bg-gradient-to-b from-background to-secondary/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-sm font-medium text-primary mb-4">
            Simple &amp; fast
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            How to try on clothes <span className="text-gradient italic">virtually</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Four effortless steps to impressively realistic results.
          </p>
        </div>

        <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connector line on large screens */}
          <div className="pointer-events-none absolute top-16 left-0 right-0 hidden lg:block h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="hover-lift relative rounded-2xl border border-border/70 bg-card p-6 shadow-[0_2px_16px_-8px_rgba(30,40,90,0.15)] group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[hsl(var(--brand-2))] text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6">
                    <Icon size={20} />
                  </div>
                  <span className="font-display text-5xl font-semibold text-muted/60 leading-none">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>

                {index < steps.length - 1 && (
                  <ArrowRight
                    size={18}
                    className="absolute -right-3 top-16 hidden lg:block text-primary/40"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 relative overflow-hidden p-8 md:p-10 rounded-3xl bg-gradient-to-br from-primary to-[hsl(var(--brand-2))] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-primary/25">
          <div className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <h3 className="font-display text-2xl font-semibold mb-2">
              Ready to transform your shopping experience?
            </h3>
            <p className="text-white/85">Try on clothes virtually and buy with total confidence.</p>
          </div>
          <a
            href="/try-on"
            className="shine relative inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary rounded-xl font-medium transition-transform hover:-translate-y-0.5 whitespace-nowrap shadow-lg"
          >
            Try It Now
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
