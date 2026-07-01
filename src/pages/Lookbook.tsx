import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Download,
  GitCompare,
  Share2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MetaTags } from '@/utils/MetaTags';
import {
  clearLooks,
  deleteLook,
  getAllLooks,
  LookbookEntry,
} from '@/services/lookbookService';
import { notifyLookbookChanged } from '@/hooks/useLookbookCount';
import { toast } from 'sonner';

const formatDate = (ts: number) =>
  new Date(ts).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const downloadImage = (dataUrl: string, name: string) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${name}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const shareImage = async (dataUrl: string, title: string) => {
  try {
    if (navigator.share) {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], 'try-on-result.jpg', { type: blob.type || 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ title, text: 'Check out my virtual try-on!', files: [file] });
        return;
      }
    }
    await navigator.clipboard.writeText(dataUrl);
    toast.success('Image data copied to clipboard');
  } catch (err) {
    if ((err as Error)?.name !== 'AbortError') {
      toast.error('Sharing is not supported here');
    }
  }
};

const Lookbook = () => {
  const [looks, setLooks] = useState<LookbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setLooks(await getAllLooks());
    } catch {
      setLooks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (id: string) => {
    await deleteLook(id);
    setSelected((prev) => prev.filter((s) => s !== id));
    await load();
    notifyLookbookChanged();
    toast.success('Look removed from your lookbook');
  };

  const handleClear = async () => {
    if (!window.confirm('Remove all saved looks? This cannot be undone.')) return;
    await clearLooks();
    setSelected([]);
    setCompareMode(false);
    await load();
    notifyLookbookChanged();
    toast.success('Lookbook cleared');
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= 2) {
        toast.info('Compare two looks at a time. Deselect one first.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const enterCompare = () => {
    setCompareMode(true);
    setSelected([]);
  };

  const exitCompare = () => {
    setCompareMode(false);
    setSelected([]);
  };

  const compared = useMemo(
    () => selected.map((id) => looks.find((l) => l.id === id)).filter(Boolean) as LookbookEntry[],
    [selected, looks]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <MetaTags
        title="My Lookbook"
        description="Revisit, compare, download and share every outfit you have tried on virtually. Your personal AI try-on wardrobe."
        canonicalUrl="https://aitryon.zuhd.store/lookbook"
      />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-24 pb-16 focus:outline-none">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-3">
                <Sparkles size={14} />
                Your saved try-ons
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">My Lookbook</h1>
              <p className="text-muted-foreground text-lg mt-2">
                Every outfit you try on is saved here so you can compare fits and decide with confidence.
              </p>
            </div>

            {looks.length > 0 && (
              <div className="flex items-center gap-3 shrink-0">
                {compareMode ? (
                  <>
                    <button
                      onClick={() => setCompareOpen(true)}
                      disabled={compared.length !== 2}
                      className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <GitCompare size={16} />
                      Compare ({compared.length}/2)
                    </button>
                    <button
                      onClick={exitCompare}
                      className="inline-flex items-center gap-2 border px-4 py-2 rounded-md text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={enterCompare}
                      className="inline-flex items-center gap-2 border px-4 py-2 rounded-md text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <GitCompare size={16} />
                      Compare
                    </button>
                    <button
                      onClick={handleClear}
                      className="inline-flex items-center gap-2 text-destructive border border-destructive/20 px-4 py-2 rounded-md text-sm font-medium hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 size={16} />
                      Clear all
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {compareMode && (
            <div className="mb-6 text-sm text-primary bg-primary/5 border border-primary/10 rounded-lg px-4 py-3">
              Select two looks to compare them side by side.
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] rounded-xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : looks.length === 0 ? (
            <div className="text-center py-20 border border-dashed rounded-2xl">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
                <Sparkles size={28} />
              </div>
              <h2 className="text-xl font-semibold mb-2">No looks saved yet</h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Generate your first virtual try-on and it will automatically appear here, ready to
                revisit and compare any time.
              </p>
              <Link
                to="/try-on"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-all group"
              >
                Start a try-on
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {looks.map((look) => {
                const isSelected = selected.includes(look.id);
                return (
                  <div
                    key={look.id}
                    onClick={compareMode ? () => toggleSelect(look.id) : undefined}
                    className={`group relative rounded-xl overflow-hidden bg-white shadow-subtle hover:shadow-elevated transition-all ${
                      compareMode ? 'cursor-pointer' : ''
                    } ${isSelected ? 'ring-4 ring-primary ring-offset-2' : ''}`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                      <img
                        src={look.resultDataUrl}
                        alt={look.garmentTitle || 'Saved try-on look'}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />

                      {compareMode && (
                        <div
                          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center border-2 ${
                            isSelected
                              ? 'bg-primary border-primary text-white'
                              : 'bg-white/80 border-white'
                          }`}
                        >
                          {isSelected && <Check size={16} />}
                        </div>
                      )}

                      {!compareMode && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center gap-2 p-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              downloadImage(look.resultDataUrl, look.garmentTitle || 'try-on');
                            }}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-foreground hover:bg-white transition-colors"
                            aria-label="Download"
                          >
                            <Download size={16} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              shareImage(look.resultDataUrl, look.garmentTitle || 'My try-on');
                            }}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-foreground hover:bg-white transition-colors"
                            aria-label="Share"
                          >
                            <Share2 size={16} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(look.id);
                            }}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-destructive hover:bg-white transition-colors"
                            aria-label="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="p-3">
                      <p className="text-sm font-medium truncate">
                        {look.garmentTitle || 'Custom garment'}
                      </p>
                      <p className="text-xs text-muted-foreground">{formatDate(look.createdAt)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {compareOpen && compared.length === 2 && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h3 className="font-semibold text-lg">Side-by-side comparison</h3>
              <button
                onClick={() => setCompareOpen(false)}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Close comparison"
              >
                <X size={22} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-px bg-border">
              {compared.map((look) => (
                <div key={look.id} className="bg-white">
                  <div className="aspect-[3/4] bg-muted">
                    <img
                      src={look.resultDataUrl}
                      alt={look.garmentTitle || 'Comparison look'}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-sm font-medium truncate">
                      {look.garmentTitle || 'Custom garment'}
                    </p>
                    <p className="text-xs text-muted-foreground">{formatDate(look.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Lookbook;
