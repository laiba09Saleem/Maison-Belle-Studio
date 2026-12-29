import { motion } from 'framer-motion';
import { BRAND_VALUES, IMAGES } from '../data/salonData';
import { SalonImage } from './SalonImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#2B211D]/10 bg-[#E9E0D5]/45 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Craft Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="border border-[#2B211D]/10 bg-[#F8F5F0] p-2.5 md:p-3.5">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9E0D5]">
                <SalonImage
                  src={IMAGES.aboutCraft}
                  alt="Artisanal tortoiseshell brass comb, botanical oil dropper bottle, organic linen towel, and white garden rose on travertine stone"
                  fallbackTitle="Studio Craft"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
            <p className="mt-4 text-[12px] tracking-[0.06em] text-[#6F635B]">
              Botanical oils, warm travertine, and freshly prepared organic linens for every guest.
            </p>
          </motion.div>

          {/* Brand Story & Three Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">About the Studio</p>

            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] tracking-[-0.01em] text-[#2B211D]">
              A quiet space built around thoughtful beauty.
            </h2>

            <p className="mt-6 max-w-[50ch] text-[15px] leading-[1.75] text-[#6F635B]">
              Maison Belle Studio was conceived as an alternative to hurried, crowded salons.
              Every appointment unfolds in natural light with unhurried pacing, refined technique,
              and formulations chosen for lasting hair and skin health.
            </p>

            <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.75] text-[#6F635B]">
              From subtle tonal hair color to serene bridal preparation, our focus remains simple:
              timeless elegance tailored honestly to you.
            </p>

            {/* Three Brand Values */}
            <div className="mt-10 divide-y divide-[#2B211D]/12 border-y border-[#2B211D]/12">
              {BRAND_VALUES.map((value) => (
                <div
                  key={value.title}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="text-[12px] text-[#947850] tabular-nums">{value.index}.</span>
                    <h3 className="font-serif text-[22px] leading-snug text-[#2B211D]">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.65] text-[#6F635B] sm:col-span-7">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
