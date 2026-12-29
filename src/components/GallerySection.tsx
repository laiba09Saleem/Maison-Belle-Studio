import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';
import { SalonImage } from './SalonImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="border-t border-[#2B211D]/10 bg-[#FFFFFF] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">Featured Gallery</p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] tracking-[-0.01em] text-[#2B211D]">
              Inside the studio &amp; signature finishes.
            </h2>
          </div>

          <p className="max-w-[36ch] text-[14px] leading-[1.65] text-[#6F635B]">
            Select any photograph to view full detail across hair styling, bridal beauty, skincare,
            nail craft, and interiors.
          </p>
        </div>

        {/* Balanced Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[250px] lg:auto-rows-[275px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View gallery photo: ${item.title} (${item.category})`}
              className={`group relative cursor-pointer overflow-hidden border border-[#2B211D]/10 bg-[#E9E0D5] text-left focus-visible:outline-2 focus-visible:outline-[#B89B72] ${item.layoutClass} min-h-[260px] md:min-h-0`}
            >
              <SalonImage
                src={item.src}
                alt={item.alt}
                fallbackTitle={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Hover contrast scrim */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B211D]/80 via-[#2B211D]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              />

              {/* Top expand cue */}
              <div
                className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-[#F8F5F0]/90 text-[#2B211D] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <Expand size={15} strokeWidth={1.5} />
              </div>

              {/* Bottom editorial caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 md:translate-y-1.5">
                <p className="text-[11px] tracking-[0.14em] text-[#E9E0D5]">{item.category}</p>
                <p className="mt-1 font-serif text-[22px] leading-tight text-[#FFFFFF]">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2B211D]/92 p-4 backdrop-blur-sm md:p-8"
          >
            <div
              className="relative flex w-full max-w-5xl flex-col bg-[#F8F5F0] md:max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Lightbox Bar */}
              <div className="flex items-center justify-between border-b border-[#2B211D]/10 px-5 py-3.5 md:px-6">
                <div className="flex items-center gap-3 text-[12px] tracking-[0.1em] text-[#6F635B]">
                  <span className="tabular-nums">
                    {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                    {String(GALLERY_ITEMS.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.category}</span>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close gallery viewer"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#2B211D]/15 text-[#2B211D] transition-colors hover:bg-[#E9E0D5]"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Lightbox Image Area */}
              <div className="relative flex max-h-[62vh] items-center justify-center overflow-hidden bg-[#E9E0D5]/60 md:max-h-[68vh]">
                <SalonImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  loading="eager"
                  fallbackTitle={activeItem.title}
                  className="max-h-[62vh] w-full object-contain md:max-h-[68vh]"
                />

                {/* Prev / Next Navigation Buttons */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#2B211D]/15 bg-[#F8F5F0]/90 text-[#2B211D] transition-colors hover:bg-[#FFFFFF] md:left-5"
                >
                  <ChevronLeft size={20} strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#2B211D]/15 bg-[#F8F5F0]/90 text-[#2B211D] transition-colors hover:bg-[#FFFFFF] md:right-5"
                >
                  <ChevronRight size={20} strokeWidth={1.5} />
                </button>
              </div>

              {/* Lightbox Caption */}
              <div className="flex flex-col gap-1.5 border-t border-[#2B211D]/10 px-5 py-4 md:flex-row md:items-baseline md:justify-between md:px-6 md:py-5">
                <h3 className="font-serif text-[24px] leading-tight text-[#2B211D]">
                  {activeItem.title}
                </h3>
                <p className="max-w-[52ch] text-[13px] leading-[1.6] text-[#6F635B]">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
