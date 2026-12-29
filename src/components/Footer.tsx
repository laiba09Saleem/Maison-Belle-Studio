import { useState } from 'react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../data/salonData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Book Appointment', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleScroll = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSocialClick = (label: string, handle: string) => {
    setSocialNotice(`${label} placeholder: ${handle} — connect your live link before launch.`);
    window.setTimeout(() => setSocialNotice(null), 4000);
  };

  return (
    <footer className="border-t border-[#2B211D]/12 bg-[#2B211D] text-[#F8F5F0]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Description */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#home');
              }}
              className="font-serif text-[28px] font-normal tracking-[0.02em] text-[#FFFFFF]"
            >
              {STUDIO_CONFIG.brandName}
            </a>
            <p className="mt-2 text-[13px] italic text-[#E9E0D5]">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="mt-5 max-w-[36ch] text-[13px] leading-[1.7] text-[#E9E0D5]/80">
              {STUDIO_CONFIG.shortDescription}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[11px] tracking-[0.16em] text-[#B89B72]">Navigation</p>
            <ul className="mt-5 space-y-2.5 text-[13px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(link.href);
                    }}
                    className="text-[#E9E0D5]/85 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.16em] text-[#B89B72]">Contact (Demo)</p>
            <div className="mt-5 space-y-2.5 text-[13px] text-[#E9E0D5]/85">
              <p className="tabular-nums">{STUDIO_CONFIG.phoneDisplay}</p>
              <p className="break-all">{STUDIO_CONFIG.email}</p>
              <p>{STUDIO_CONFIG.addressLines[0]}</p>
            </div>
          </div>

          {/* Social Placeholders */}
          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.16em] text-[#B89B72]">Connect</p>
            <ul className="mt-5 space-y-2.5 text-[13px]">
              {STUDIO_CONFIG.socials.map((social) =>
                social.label === 'WhatsApp' ? (
                  <li key={social.label}>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${STUDIO_CONFIG.brandName}, I would like to inquire about appointments.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E9E0D5]/85 transition-colors hover:text-[#FFFFFF]"
                    >
                      {social.label} · {social.handle}
                    </a>
                  </li>
                ) : (
                  <li key={social.label}>
                    <button
                      type="button"
                      onClick={() => handleSocialClick(social.label, social.handle)}
                      className="cursor-pointer text-left text-[#E9E0D5]/85 transition-colors hover:text-[#FFFFFF]"
                    >
                      {social.label} · {social.handle}
                    </button>
                  </li>
                )
              )}
            </ul>

            {socialNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 border border-[#B89B72]/35 bg-[#3A2E29] px-3 py-2 text-[12px] leading-[1.5] text-[#F8F5F0]"
              >
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F8F5F0]/12 pt-7 text-[12px] text-[#E9E0D5]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. Fictional demo website for
            presentation purposes.
          </p>
          <p>All sample prices, contact details, and reviews are replaceable.</p>
        </div>
      </div>
    </footer>
  );
}
