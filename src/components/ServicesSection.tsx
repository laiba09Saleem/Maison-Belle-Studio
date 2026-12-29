import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  ServiceCategory,
  ServiceItem,
} from '../data/salonData';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const renderCard = (service: ServiceItem, idx: number) => (
    <motion.article
      key={service.id}
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col border border-[#2B211D]/10 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#B89B72]/70"
    >
      {/* Cohesive 4:3 Photography Header */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE8DF]">
        <SalonImage
          src={service.image}
          alt={service.imageAlt}
          fallbackTitle={service.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.12em] text-[#6F635B]">
          <span>{service.category}</span>
          <span className="tabular-nums">{service.duration}</span>
        </div>

        <h3 className="mt-2.5 font-serif text-[24px] leading-[1.2] text-[#2B211D]">
          {service.name}
        </h3>

        <p className="mt-3 flex-1 text-[14px] leading-[1.65] text-[#6F635B]">
          {service.description}
        </p>

        {/* Bottom aligned price + CTA baseline */}
        <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#2B211D]/10 pt-4">
          <div>
            <p className="text-[11px] tracking-[0.1em] text-[#6F635B]">Starting from</p>
            <p className="mt-0.5 text-[18px] font-medium text-[#2B211D] tabular-nums">
              {service.startingPrice}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService(service.name)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#2B211D]/20 px-4 py-2 text-[12px] font-medium tracking-[0.06em] text-[#2B211D] transition-colors duration-200 hover:border-[#2B211D] hover:bg-[#2B211D] hover:text-[#FFFFFF]"
          >
            <span>Book Service</span>
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );

  return (
    <section
      id="services"
      className="border-t border-[#2B211D]/10 bg-[#F8F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">
              Service Menu · Sample Pricing
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] tracking-[-0.01em] text-[#2B211D]">
              Curated treatments for hair, skin, and quiet renewal.
            </h2>
          </div>

          <p className="max-w-[38ch] text-[14px] leading-[1.65] text-[#6F635B]">
            All prices shown below are illustrative demo rates and can be customized to match your
            studio&apos;s treatment menu.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#2B211D]/12 pb-4"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] cursor-pointer whitespace-nowrap px-4 py-2 text-[13px] tracking-[0.04em] transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#2B211D] font-medium text-[#FFFFFF]'
                    : 'bg-transparent text-[#6F635B] hover:bg-[#E9E0D5]/70 hover:text-[#2B211D]'
                }`}
              >
                {category === 'All' ? 'All Services' : category}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
            activeCategory === 'All' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          }`}
        >
          {filteredServices.map(renderCard)}
        </div>
      </div>
    </section>
  );
}
