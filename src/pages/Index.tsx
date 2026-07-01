
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import HeroSectionB from '@/components/HeroSectionB';
import FeatureSection from '@/components/FeatureSection';
import HowItWorks from '@/components/HowItWorks';
import { MetaTags } from '@/utils/MetaTags';
import { useLandingVariant } from '@/hooks/use-variant';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Index = () => {
  // A/B landing test: /?variant=b renders the challenger hero, default is control.
  const variant = useLandingVariant();

  return (
    <div className="min-h-screen">
      <MetaTags 
        title="AI Virtual Clothing Try-On Experience"
        description="Transform your online shopping with our AI-powered virtual try-on technology. See exactly how clothes will look on you before purchasing."
        canonicalUrl="https://aitryon.zuhd.store/"
      />
      
      <Navbar />
      
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {variant === 'b' ? <HeroSectionB /> : <HeroSection />}
        
        <FeatureSection
          title="Virtual Try On Clothes With AI Magic"
          description="Dive into the enchanting realm of fashion with our AI clothes technology. By training sophisticated models on extensive image datasets, our system converts your photos into virtual try-on experiences in just seconds."
          beforeImage="https://www.aiease.ai/wp-content/uploads/2024/11/change-woman-clothes-to-a-black-floral-dress-with-ai-ease-virtual-clothes-try-on-tool.webp"
          afterImage="https://www.aiease.ai/wp-content/uploads/2024/11/virtual-try-on-floral-dress-to-a-female-model-portrait-with-ai-ease-for-free.webp"
          className="bg-gradient-to-br from-blue-50 to-indigo-50/50"
        >
          <Link 
            to="/try-on" 
            className="inline-flex items-center justify-center mt-4 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Try it yourself
            <ArrowRight size={16} className="ml-1" />
          </Link>
        </FeatureSection>
        
        <FeatureSection
          title="Versatile Clothes Try-on for Every Occasion"
          description="Virtually try on clothes in different styles to suit specific occasions and needs. Whether you're preparing for a formal event, a casual outing, or seeking daily inspiration, our technology adapts to your needs."
          beforeImage="https://www.aiease.ai/wp-content/uploads/2024/11/a-man-virtually-try-on-blue-suit-halloween-shirt-and-hoodie-with-ai.webp"
          afterImage="https://www.aiease.ai/wp-content/uploads/2024/11/virtual-try-on-white-dress-with-ai-ease-free-ai-tool-1.webp"
          reversed={true}
        />
        
        <FeatureSection
          title="Produce Realistic Clothing Try-on Effects"
          description="Our virtual clothing try-on tool utilizes smart artificial intelligence, providing a realistic preview of how outfits will look on you. It is meticulously designed to accommodate various clothing styles and body types."
          beforeImage="https://www.aiease.ai/wp-content/uploads/2024/11/ai-ease-generates-virtual-clothes-with-realistic-effects.webp"
          afterImage="https://www.aiease.ai/wp-content/uploads/2024/11/virtual-try-on-white-dress-with-ai-ease-free-ai-tool-1.webp"
          className="bg-gradient-to-br from-blue-50 to-indigo-50/50"
        >
          <Link 
            to="/try-on" 
            className="inline-flex items-center justify-center mt-4 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Try on clothes now
            <ArrowRight size={16} className="ml-1" />
          </Link>
        </FeatureSection>
        
        <HowItWorks />
        
        <section id="about" className="py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-6">About Our Technology</h2>
                <p className="text-muted-foreground mb-4">
                  Our virtual try-on solution leverages state-of-the-art AI technology to create realistic visualizations of how clothing items will look on different body types.
                </p>
                <p className="text-muted-foreground mb-4">
                  The system analyzes both the human subject and the garment, understanding body proportions, fabric properties, and how they interact. This allows for accurate renderings that show proper fit, draping, and style.
                </p>
                <p className="text-muted-foreground">
                  Whether you're a shopper wanting to try before you buy, a fashion designer visualizing concepts, or a retailer enhancing your online shopping experience, our technology provides the perfect solution.
                </p>
              </div>
              
              <div className="relative">
                <div className="aspect-video rounded-xl overflow-hidden shadow-elevated bg-muted">
                  <img
                    src="https://www.aiease.ai/wp-content/uploads/2024/11/virtual-try-on-floral-dress-to-a-female-model-portrait-with-ai-ease-for-free.webp"
                    alt="AI-generated portrait of a model wearing a floral dress produced by the try-on technology"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                
                <div className="absolute -bottom-6 -left-6 w-1/2 aspect-square bg-primary/10 rounded-xl -z-10 animate-pulse-subtle" />
                <div className="absolute -top-6 -right-6 w-1/3 aspect-square bg-primary/5 rounded-full -z-10 animate-float" />
              </div>
            </div>
          </div>
        </section>
        
        <section className="relative overflow-hidden py-24 bg-gradient-to-br from-primary via-[hsl(var(--brand-2))] to-primary text-white">
          <div className="pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-blob" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[hsl(var(--brand-3))]/25 blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
          <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">Ready to transform your shopping experience?</h2>
            <p className="text-white/85 mb-8 text-lg max-w-2xl mx-auto">
              Try our virtual fitting room today and see how clothing items will look on you before making a purchase decision.
            </p>
            <Link
              to="/try-on"
              className="shine inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-3.5 rounded-xl font-medium shadow-xl transition-transform hover:-translate-y-0.5"
            >
              Try On Clothes Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
