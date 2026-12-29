import { motion } from 'framer-motion';
import { Award, Compass, Droplets, Sun } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/salonData';

function BenefitIcon({ type }: { type: (typeof WHY_CHOOSE_US)[number]['icon'] }) {
  const props = { size: 22, strokeWidth: 1.35, className: 'text-[#947850]' };
  switch (type) {
    case 'award':
      return <Award {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
    case 'sun':
      return <Sun {...props} />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="border-t border-[#2B211D]/10 bg-[#E9E0D5]/65 py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">Why Choose Us</p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.2vw,2.85rem)] leading-[1.12] text-[#2B211D]">
              Standards shaped for lasting comfort.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14px] leading-[1.65] text-[#6F635B]">
            Thoughtful details across technique, product purity, and atmosphere make every visit
            feel effortless.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-[#2B211D]/12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center border border-[#2B211D]/15 bg-[#F8F5F0]">
                <BenefitIcon type={benefit.icon} />
              </div>

              <h3 className="font-serif text-[23px] leading-[1.2] text-[#2B211D]">
                {benefit.title}
              </h3>

              <p className="mt-3 text-[14px] leading-[1.7] text-[#6F635B]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
