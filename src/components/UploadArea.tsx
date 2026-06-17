import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Upload, ImageIcon, X, AlertCircle } from 'lucide-react';

interface UploadAreaProps {
  onFileSelected: (file: File) => void;
  label?: string;
  className?: string;
  accept?: string;
  maxSize?: number; // in MB
  initialPreview?: string; // Add this prop to handle external preview URLs
}

const UploadArea = ({
  onFileSelected,
  label = 'Upload an image',
  className,
  accept = 'image/*',
  maxSize = 5, // 5MB default
  initialPreview = null,
}: UploadAreaProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(initialPreview);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update preview when initialPreview changes
  useEffect(() => {
    if (initialPreview) {
      setPreview(initialPreview);
    }
  }, [initialPreview]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length) {
      validateAndProcessFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      validateAndProcessFile(files[0]);
    }
  };

  const validateAndProcessFile = (file: File) => {
    setError(null);

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    onFileSelected(file);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      className={cn(
        'group relative rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-6 cursor-pointer overflow-hidden',
        isDragging
          ? 'border-primary bg-primary/5 ring-glow scale-[1.01]'
          : preview
            ? 'border-transparent bg-muted/40'
            : 'border-border hover:border-primary/60 hover:bg-primary/[0.03]',
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      />

      {preview ? (
        <div className="w-full h-full relative">
          <img
            src={preview}
            alt="Preview of the image you selected"
            className="w-full h-full object-contain rounded-xl"
          />
          {/* Hover overlay hint */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
            <span className="text-xs font-medium text-white bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
              Click to replace
            </span>
          </div>
          <button
            type="button"
            className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-sm text-white p-1.5 rounded-full transition-transform hover:scale-110 hover:bg-destructive"
            aria-label="Remove selected image"
            onClick={(e) => {
              e.stopPropagation();
              setPreview(null);
              if (inputRef.current) inputRef.current.value = '';
            }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          <div
            className={cn(
              'mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300',
              isDragging
                ? 'bg-primary text-white scale-110 rotate-3'
                : 'bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary group-hover:-translate-y-1'
            )}
          >
            {isDragging ? <ImageIcon size={26} /> : <Upload size={24} />}
          </div>
          <p className="text-center mb-1 font-semibold text-foreground">
            {isDragging ? 'Drop to upload' : label}
          </p>
          <p className="text-sm text-muted-foreground text-center">
            Drag &amp; drop or <span className="text-primary font-medium">browse</span>
          </p>
          <p className="text-xs text-muted-foreground/70 mt-2 text-center">
            JPG, PNG, WEBP · Max {maxSize}MB
          </p>
        </>
      )}

      {error && (
        <div className="mt-3 flex items-center gap-1.5 text-destructive text-sm font-medium">
          <AlertCircle size={14} />
          {error}
        </div>
      )}
    </div>
  );
};

export default UploadArea;
