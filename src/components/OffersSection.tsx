import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { OfferPackage, SPECIAL_OFFERS } from '../data/salonData';

interface OffersSectionProps {
  onSelectOffer: (offer: OfferPackage) => void;
}

export function OffersSection({ onSelectOffer }: OffersSectionProps) {
  return (
    <section className="border-t border-[#2B211D]/10 bg-[#F8F5F0] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">
            Curated Packages · Demo Offers
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.15rem,3.8vw,3.35rem)] leading-[1.08] text-[#2B211D]">
            Your Beauty, Your Moment
          </h2>
          <p className="mx-auto mt-4 max-w-[50ch] text-[15px] leading-[1.7] text-[#6F635B]">
            Thoughtfully paired rituals designed for unhurried studio visits. Sample package rates
            below can be adjusted to suit any seasonal promotion.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SPECIAL_OFFERS.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`flex h-full flex-col border p-8 transition-colors duration-200 ${
                idx === 1
                  ? 'border-[#B89B72] bg-[#FFFFFF]'
                  : 'border-[#2B211D]/12 bg-[#FFFFFF]/80 hover:border-[#B89B72]/70'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] text-[#6F635B]">
                <span>{offer.label}</span>
                <span className="tabular-nums">{offer.duration}</span>
              </div>

              <h3 className="mt-4 font-serif text-[29px] leading-[1.15] text-[#2B211D]">
                {offer.title}
              </h3>

              <div className="mt-5 flex items-baseline gap-3 border-b border-[#2B211D]/10 pb-5">
                <span className="font-serif text-[40px] leading-none text-[#2B211D] tabular-nums">
                  {offer.price}
                </span>
                <span className="text-[12px] tracking-[0.04em] text-[#947850] tabular-nums">
                  {offer.savingsNote}
                </span>
              </div>

              <p className="mt-5 text-[14px] leading-[1.7] text-[#6F635B]">{offer.description}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#2B211D]">
                    <Check
                      size={15}
                      strokeWidth={1.6}
                      className="mt-1 shrink-0 text-[#947850]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectOffer(offer)}
                className={`mt-8 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap px-6 py-3 text-[13px] font-medium tracking-[0.07em] transition-colors duration-200 ${
                  idx === 1
                    ? 'bg-[#2B211D] text-[#FFFFFF] hover:bg-[#3F312B]'
                    : 'border border-[#2B211D]/25 bg-transparent text-[#2B211D] hover:border-[#2B211D] hover:bg-[#2B211D] hover:text-[#FFFFFF]'
                }`}
              >
                <span>Request This Package</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
