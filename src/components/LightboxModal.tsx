import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxAsset {
  src: string;
  title: string;
  subtitle?: string;
  alt: string;
}

interface LightboxModalProps {
  items: LightboxAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, hasMultiple, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2557]/70 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-2xl border border-blue-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-blue-100 bg-gradient-to-r from-[#EEF4FF] via-white to-sky-50">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-[#0F2557] truncate">
              {current.title}
            </h3>
            {current.subtitle && (
              <p className="text-xs text-[#4A6491] mt-0.5 truncate">{current.subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged preview"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white text-[#0F2557] hover:bg-blue-50 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#F4F8FF] flex items-center justify-center overflow-auto p-3 sm:p-5 flex-1">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-sm"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-blue-200 shadow-md flex items-center justify-center text-[#0F2557] hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-blue-200 shadow-md flex items-center justify-center text-[#0F2557] hover:bg-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-6 py-3 border-t border-blue-100 bg-white flex items-center justify-between text-xs text-[#4A6491]">
          <span>Click outside or press ESC to close</span>
          {hasMultiple && (
            <span className="font-mono tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
