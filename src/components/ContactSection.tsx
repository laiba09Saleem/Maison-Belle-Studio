import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../data/salonData';

export function ContactSection() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${STUDIO_CONFIG.brandName}, I have a question about your services and availability.`
  );

  return (
    <section
      id="contact"
      className="border-t border-[#2B211D]/10 bg-[#F8F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Information Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">
              Contact &amp; Location
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] text-[#2B211D]">
              Visit our studio sanctuary.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[14px] leading-[1.7] text-[#6F635B]">
              All contact details and location details shown below are sample placeholders designed
              to be replaced effortlessly with your salon&apos;s live information.
            </p>

            <div className="mt-9 divide-y divide-[#2B211D]/12 border-y border-[#2B211D]/12">
              <div className="flex items-start gap-3.5 py-4">
                <Phone
                  size={17}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-[#947850]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                    Phone (Placeholder)
                  </p>
                  <a
                    href={`tel:${STUDIO_CONFIG.phoneDisplay.replace(/\D/g, '')}`}
                    className="mt-0.5 block text-[15px] text-[#2B211D] tabular-nums transition-colors hover:text-[#947850]"
                  >
                    {STUDIO_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Mail
                  size={17}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-[#947850]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                    Email (Placeholder)
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="mt-0.5 block break-all text-[15px] text-[#2B211D] transition-colors hover:text-[#947850]"
                  >
                    {STUDIO_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin
                  size={17}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-[#947850]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                    Address (Demo Placeholder)
                  </p>
                  {STUDIO_CONFIG.addressLines.map((line) => (
                    <p key={line} className="mt-0.5 text-[15px] text-[#2B211D]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Clock
                  size={17}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-[#947850]"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <p className="text-[11px] tracking-[0.12em] text-[#6F635B]">Opening Hours</p>
                  <dl className="mt-2 space-y-1.5 text-[13px]">
                    {STUDIO_CONFIG.openingHours.map((item) => (
                      <div key={item.days} className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#6F635B]">{item.days}</dt>
                        <dd className="text-right font-medium text-[#2B211D] tabular-nums">
                          {item.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#2B211D] px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#3F312B]"
            >
              <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </motion.div>

          {/* Architectural Demo Location Map Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-7"
          >
            <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden border border-[#2B211D]/12 bg-[#EFE8DF] p-6 sm:p-8">
              {/* Architectural vector street grid diagram */}
              <svg
                viewBox="0 0 800 500"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
              >
                {/* Blocks */}
                <rect x="40" y="30" width="170" height="120" fill="#E9E0D5" fillOpacity="0.6" />
                <rect x="240" y="30" width="210" height="120" fill="#E9E0D5" fillOpacity="0.45" />
                <rect x="485" y="30" width="275" height="120" fill="#E9E0D5" fillOpacity="0.55" />
                <rect x="40" y="185" width="170" height="145" fill="#E9E0D5" fillOpacity="0.45" />
                <rect x="240" y="185" width="210" height="145" fill="#FFFFFF" fillOpacity="0.6" stroke="#B89B72" strokeOpacity="0.4" />
                <rect x="485" y="185" width="130" height="145" fill="#E9E0D5" fillOpacity="0.5" />
                <rect x="640" y="185" width="120" height="145" fill="#E9E0D5" fillOpacity="0.65" />
                <rect x="40" y="365" width="280" height="105" fill="#E9E0D5" fillOpacity="0.55" />
                <rect x="355" y="365" width="405" height="105" fill="#E9E0D5" fillOpacity="0.4" />

                {/* Avenues */}
                <line x1="0" y1="167" x2="800" y2="167" stroke="#2B211D" strokeOpacity="0.16" strokeWidth="1.5" />
                <line x1="0" y1="347" x2="800" y2="347" stroke="#2B211D" strokeOpacity="0.14" strokeWidth="1.5" />
                <line x1="225" y1="0" x2="225" y2="500" stroke="#2B211D" strokeOpacity="0.16" strokeWidth="1.5" />
                <line x1="468" y1="0" x2="468" y2="500" stroke="#2B211D" strokeOpacity="0.14" strokeWidth="1.5" />
                <line x1="628" y1="167" x2="628" y2="347" stroke="#2B211D" strokeOpacity="0.12" strokeWidth="1" />

                {/* Compass crosshairs */}
                <circle cx="345" cy="257" r="44" stroke="#B89B72" strokeOpacity="0.45" strokeDasharray="3 4" />
                <circle cx="345" cy="257" r="24" stroke="#B89B72" strokeOpacity="0.6" />
                <circle cx="345" cy="257" r="7" fill="#2B211D" />
                <circle cx="345" cy="257" r="3" fill="#B89B72" />

                {/* Subtle sample avenue labels */}
                <text x="58" y="159" fill="#6F635B" fontSize="11" letterSpacing="2">ATELIER PROMENADE</text>
                <text x="498" y="340" fill="#6F635B" fontSize="11" letterSpacing="2">GALLERY BOULEVARD</text>
                <text x="234" y="112" fill="#6F635B" fontSize="10" letterSpacing="2" transform="rotate(-90 234 112)">LINDEN AVE</text>
              </svg>

              {/* Top clear demo badge text */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="border border-[#2B211D]/15 bg-[#F8F5F0]/92 px-3.5 py-1.5 text-[11px] tracking-[0.12em] text-[#2B211D]">
                  {STUDIO_CONFIG.districtLabel}
                </span>
                <span className="text-[11px] tracking-[0.1em] text-[#6F635B]">
                  Replaceable Map Embed Area
                </span>
              </div>

              {/* Bottom anchored studio location card */}
              <div className="relative z-10 mt-auto max-w-sm border border-[#2B211D]/12 bg-[#FFFFFF]/95 p-5">
                <p className="font-serif text-[23px] leading-tight text-[#2B211D]">
                  {STUDIO_CONFIG.brandName}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#6F635B]">
                  {STUDIO_CONFIG.addressLines[0]}
                </p>
                <p className="mt-1 text-[12px] tracking-[0.04em] text-[#947850]">
                  Connect your studio&apos;s live map pin here before launch.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
