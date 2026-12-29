import { motion } from 'framer-motion';
import { SAMPLE_TESTIMONIALS } from '../data/salonData';

export function TestimonialsSection() {
  return (
    <section className="border-t border-[#2B211D]/10 bg-[#FFFFFF] py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">
              Client Reflections · Sample Demo Content
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-[#2B211D]">
              Kind words from the studio chair.
            </h2>
          </div>

          <p className="max-w-[38ch] text-[13px] leading-[1.6] text-[#6F635B]">
            Placeholder reviews displayed to illustrate the layout. Replace with verified client
            feedback before publishing live.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between border border-[#2B211D]/10 bg-[#F8F5F0]/75 p-7 md:p-8"
            >
              <div>
                <p className="text-[11px] tracking-[0.14em] text-[#947850]">{item.label}</p>
                <blockquote className="mt-5 font-serif text-[21px] leading-[1.5] text-[#2B211D]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-[#2B211D]/10 pt-4">
                <p className="text-[14px] font-medium text-[#2B211D]">{item.author}</p>
                <p className="mt-0.5 text-[12px] tracking-[0.04em] text-[#6F635B]">
                  {item.service}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
