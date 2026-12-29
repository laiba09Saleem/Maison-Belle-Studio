import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES, STUDIO_CONFIG } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export function HeroSection({ onBookClick, onExploreServices }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F5F0] pb-16 pt-8 md:pb-24 md:pt-12 lg:pb-28 lg:pt-14"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-6 lg:py-8"
          >
            <div>
              <p className="mb-5 text-[12px] tracking-[0.16em] text-[#6F635B]">
                Beauty Salon &amp; Hair Studio · Reusable Demo Showcase
              </p>

              <h1 className="max-w-[13ch] font-serif text-[clamp(2.75rem,5.2vw,4.5rem)] leading-[1.04] tracking-[-0.015em] text-[#2B211D]">
                {STUDIO_CONFIG.tagline}
              </h1>

              <p className="mt-7 max-w-[44ch] text-[15px] leading-[1.75] text-[#6F635B] md:text-[16px]">
                Welcome to <span className="text-[#2B211D]">{STUDIO_CONFIG.brandName}</span> — an
                intimate beauty sanctuary dedicated to bespoke hair artistry, timeless bridal
                makeup, restorative skincare, and unhurried personal care.
              </p>

              <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap bg-[#2B211D] px-7 py-3.5 text-[13px] font-medium tracking-[0.07em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#3F312B]"
                >
                  <span>Book Your Appointment</span>
                  <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap border border-[#2B211D]/25 bg-transparent px-7 py-3.5 text-[13px] font-medium tracking-[0.07em] text-[#2B211D] transition-colors duration-200 hover:border-[#2B211D] hover:bg-[#E9E0D5]/50"
                >
                  Explore Services
                </button>
              </div>
            </div>

            {/* Quiet studio details anchored at bottom of left column */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#2B211D]/12 pt-7 sm:grid-cols-3 lg:mt-16">
              <div>
                <p className="text-[11px] tracking-[0.14em] text-[#6F635B]">Hours</p>
                <p className="mt-1.5 text-[13px] font-medium text-[#2B211D] tabular-nums">
                  Tue – Sun · 09:30+
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.14em] text-[#6F635B]">Appointments</p>
                <p className="mt-1.5 text-[13px] font-medium text-[#2B211D]">
                  Online &amp; WhatsApp
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] tracking-[0.14em] text-[#6F635B]">Experience</p>
                <p className="mt-1.5 text-[13px] font-medium text-[#2B211D]">
                  8 Signature Rituals
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="relative lg:col-span-6"
          >
            <div className="relative h-full overflow-hidden border border-[#2B211D]/10 bg-[#E9E0D5] p-2.5 md:p-3.5">
              <div className="relative aspect-[3/4] max-h-[640px] w-full overflow-hidden lg:h-full lg:max-h-[680px]">
                <SalonImage
                  src={IMAGES.heroInterior}
                  alt="Sunlit interior of Maison Belle Studio featuring arched brass mirrors, cream boucle styling chairs, and travertine counter"
                  loading="eager"
                  fallbackTitle="Maison Belle Studio"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
