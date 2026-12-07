import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PortfolioItem } from '../../data/portfolio';
import { MediaFrame } from './MediaFrame';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
  counterLabel?: string;
}

export function PortfolioLightbox({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
  counterLabel,
}: PortfolioLightboxProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#24201E]/92 p-3 backdrop-blur-sm sm:p-6 lg:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-y-auto border border-[#C6A477]/35 bg-[#FAF7F3] shadow-2xl md:grid md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Top Header Bar — keeps Close button clear of the photo */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E8D8CA] bg-[#FAF7F3] px-4 py-2.5 md:hidden">
              <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A6A42]">
                <span className="truncate">{item.category}</span>
                {counterLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0 tabular-nums text-[#352923]/65">
                      {counterLabel}
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close look preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C1AA] bg-[#FFFFFF] text-[#24201E] transition-colors hover:bg-[#E8D8CA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Centered Full-View Media Gallery Stage */}
            <div className="relative flex items-center justify-center border-b border-[#E8D8CA] bg-[#FFFFFF] p-3 sm:p-5 md:col-span-7 md:border-r md:border-b-0 md:p-6">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[50dvh] w-auto max-w-full object-contain md:max-h-[72dvh]"
                />
              ) : (
                <div className="w-full max-w-md">
                  <MediaFrame
                    src={item.image}
                    alt={item.title}
                    placeholderLabel={item.placeholderNote}
                    aspectClass="aspect-[3/4]"
                    variant="nude"
                  />
                </div>
              )}

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous look"
                    className="absolute top-1/2 left-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#D8C1AA] bg-[#FFFFFF]/95 text-[#24201E] shadow-sm transition-colors hover:bg-[#FAF7F3] sm:left-3.5 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next look"
                    className="absolute top-1/2 right-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#D8C1AA] bg-[#FFFFFF]/95 text-[#24201E] shadow-sm transition-colors hover:bg-[#FAF7F3] sm:right-3.5 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Editorial Details Column */}
            <div className="flex flex-col justify-between bg-[#FAF7F3] p-5 sm:p-6 md:col-span-5 md:p-7">
              <div className="space-y-3.5">
                <div className="hidden items-center justify-between gap-4 md:flex">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#8A6A42]">
                    <span>{item.category}</span>
                    {counterLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-[#352923]/60">
                          {counterLabel}
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close look preview"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C1AA] bg-[#FFFFFF] text-[#24201E] transition-colors hover:bg-[#E8D8CA]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <h3 className="font-serif text-2xl leading-tight text-[#24201E] sm:text-3xl">
                  {item.title}
                </h3>
                <div className="h-px w-12 bg-[#C6A477]" />
                <p className="text-sm leading-relaxed text-[#352923]/80">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#E8D8CA] pt-5 md:mt-6">
                <a
                  href={buildWhatsAppUrl(
                    whatsappMessages.portfolioLook(item.title, item.category)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#352923] px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF7F3] transition-colors hover:bg-[#24201E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
                  <span>Enquire About This Look</span>
                </a>
                <p className="text-center text-xs text-[#352923]/65">
                  Direct booking consultation with Gousia via WhatsApp
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
