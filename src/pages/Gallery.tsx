import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, ArrowRight, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MetaTags } from '@/utils/MetaTags';
import { cn } from '@/lib/utils';
import {
  lookbookItems,
  lookbookCategories,
  tryOnLinkFor,
  type LookbookItem,
} from '@/data/lookbook';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lookbookItems.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.category,
        item.occasion,
        item.description,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  return (
    <div className="min-h-screen flex flex-col">
      <MetaTags
        title="Style Gallery"
        description="Browse a curated lookbook of outfit inspiration and send any look straight into the AI virtual try-on with a single tap."
        canonicalUrl="https://aitryon.zuhd.store/gallery"
      />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-24 pb-16 focus:outline-none">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
              <Sparkles size={14} />
              Style Gallery
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Find your look, then try it on
            </h1>
            <p className="text-muted-foreground text-lg">
              A curated collection of outfit inspiration. Filter by occasion, then
              send any look straight to the virtual try-on.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-6">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search looks, occasions or styles..."
                aria-label="Search the lookbook"
                className="w-full rounded-full border border-input bg-white pl-10 pr-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-shadow"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {lookbookCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-colors border',
                  activeCategory === category
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-muted-foreground border-input hover:border-primary hover:text-primary'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground text-center mb-6" aria-live="polite">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'look' : 'looks'} found
          </p>

          {/* Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <LookCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg font-medium mb-2">No looks match your search</p>
              <p className="text-muted-foreground mb-6">
                Try a different keyword or clear your filters.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

const LookCard = ({ item }: { item: LookbookItem }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="group rounded-xl overflow-hidden bg-white shadow-subtle hover:shadow-elevated transition-shadow flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        )}
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={cn(
            'w-full h-full object-cover transition-all duration-500 group-hover:scale-105',
            loaded ? 'opacity-100' : 'opacity-0'
          )}
        />
        <span className="absolute top-3 left-3 bg-black/60 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
          {item.category}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-base">{item.title}</h3>
        <p className="text-xs text-primary font-medium mb-1.5">{item.occasion}</p>
        <p className="text-sm text-muted-foreground mb-4 flex-1">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          to={tryOnLinkFor(item)}
          className="inline-flex items-center justify-center gap-2 bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-all group/btn"
        >
          Try this look
          <ArrowRight
            size={16}
            className="group-hover/btn:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </div>
  );
};

export default Gallery;
