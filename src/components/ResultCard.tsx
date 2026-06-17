import { useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ResultCardProps {
  imageUrl: string;
  title?: string;
  className?: string;
}

const ResultCard = ({ imageUrl, title, className }: ResultCardProps) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = title ? `${title.toLowerCase().replace(/\s+/g, '-')}.jpg` : 'try-on-result.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('Image downloaded successfully');
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'try-on-result.jpg', { type: 'image/jpeg' });

        await navigator.share({
          title: title || 'My Virtual Try-On',
          text: 'Check out my virtual try-on result!',
          files: [file],
        });
      } else {
        navigator.clipboard.writeText(imageUrl);
        toast.success('Link copied to clipboard');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      toast.error('Failed to share image');
    }
  };

  return (
    <div
      className={cn(
        'hover-lift group rounded-2xl overflow-hidden bg-card border border-border/70 shadow-[0_2px_16px_-8px_rgba(30,40,90,0.2)]',
        className
      )}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 bg-muted flex items-center justify-center" role="status" aria-live="polite">
            <div className="absolute inset-0 image-shimmer" />
            <div className="relative w-10 h-10 border-[3px] border-primary/25 border-t-primary rounded-full animate-spin" />
            <span className="sr-only">Loading result image…</span>
          </div>
        )}
        <img
          src={imageUrl}
          alt={title || 'Virtual try-on result'}
          className={cn(
            'w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.04]',
            isLoading ? 'opacity-0' : 'opacity-100'
          )}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoading(false)}
        />
        {/* Action overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 pt-10 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-lg transition-transform hover:scale-105"
          >
            <Download size={14} />
            Download
          </button>
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/20 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/40 transition-transform hover:scale-105"
          >
            <Share2 size={14} />
            Share
          </button>
        </div>
      </div>

      <div className="p-4">
        {title && <h3 className="font-semibold mb-2 truncate">{title}</h3>}

        <div className="flex justify-between">
          <button
            onClick={handleDownload}
            className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Download size={16} className="mr-1.5" />
            Download
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Share2 size={16} className="mr-1.5" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
