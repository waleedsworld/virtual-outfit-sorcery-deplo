import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Menu, X, Sparkles } from 'lucide-react';
import { useLookbookCount } from '@/hooks/useLookbookCount';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const lookbookCount = useLookbookCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll and allow Escape/resize to dismiss the mobile menu.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      // md breakpoint (768px): once the desktop nav appears, drop the overlay.
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Try On', path: '/try-on' },
    { name: 'Islamic Try On', path: '/islamic-try-on' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Lookbook', path: '/lookbook', badge: lookbookCount },
    { name: 'How It Works', path: '/#how-it-works' },
    { name: 'About', path: '/#about' },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-3.5 px-6 md:px-12',
        isScrolled
          ? 'bg-background/70 backdrop-blur-xl border-b border-border/60 shadow-[0_4px_30px_-12px_rgba(30,40,90,0.18)]'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[hsl(var(--brand-2))] text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6">
            <Sparkles size={17} strokeWidth={2.4} />
          </span>
          <span className="font-display text-2xl font-semibold tracking-tight text-gradient">
            VitrOn
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative text-sm font-medium transition-colors hover:text-primary',
                  active ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {link.name}
                {'badge' in link && !!link.badge && (
                  <span className="ml-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-r from-primary to-[hsl(var(--brand-2))] text-white text-[10px] font-semibold align-middle">
                    {link.badge}
                  </span>
                )}
                <span
                  className={cn(
                    'absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-[hsl(var(--brand-2))] transition-all duration-300',
                    active ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                />
              </Link>
            );
          })}
          <Link
            to="/try-on"
            className="shine inline-flex items-center gap-1.5 bg-gradient-to-r from-primary to-[hsl(var(--brand-2))] text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            <Sparkles size={14} />
            Try Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground -mr-1 inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg py-4 px-6 flex flex-col space-y-1 slide-up max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={location.pathname === link.path ? 'page' : undefined}
              className={cn(
                'text-sm font-medium transition-colors px-3 py-2.5 rounded-lg hover:bg-muted',
                location.pathname === link.path ? 'text-primary bg-primary/5' : 'text-foreground'
              )}
            >
              {link.name}
              {'badge' in link && !!link.badge && (
                <span className="ml-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-r from-primary to-[hsl(var(--brand-2))] text-white text-[10px] font-semibold align-middle">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
          <Link
            to="/try-on"
            className="mt-2 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-primary to-[hsl(var(--brand-2))] text-white px-4 py-2.5 rounded-lg text-sm font-medium w-full text-center"
          >
            <Sparkles size={14} />
            Try Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
