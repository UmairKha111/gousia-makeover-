import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { footerQuickLinks, footerServiceLinks } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(whatsappMessages.general);

  return (
    <footer className="border-t border-[#C6A477]/30 bg-[#24201E] text-[#FAF7F3]">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-8 sm:gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <Link
                to="/"
                aria-label="Gousia Makeovers home"
                className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#C6A477]/65 bg-[#FFFFFF] transition-opacity hover:opacity-90"
              >
                <img
                  src={siteConfig.logo.src}
                  alt={siteConfig.logo.alt}
                  className="h-full w-full scale-[1.06] object-cover"
                />
              </Link>
              <div>
                <Link
                  to="/"
                  className="font-serif text-xl font-medium tracking-[0.12em] text-[#FAF7F3] sm:text-2xl"
                >
                  {siteConfig.brandName}
                </Link>
                <p className="mt-1 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6A477]">
                  {siteConfig.subtitle}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#E8D8CA]/80">
              {siteConfig.profession} based in {siteConfig.location}. Specializing in bridal,
              engagement, Pellikuthuru, Haldi, party &amp; basic makeup, saree box folding,
              and hair &amp; saree draping across our travel network.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Gousia Makeovers on Instagram"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#C6A477]/40 px-3 py-2 text-xs font-medium tracking-wider text-[#FAF7F3] transition-colors hover:border-[#C6A477] hover:bg-[#352923] sm:px-4"
              >
                <Instagram className="h-3.5 w-3.5 shrink-0 text-[#C6A477]" aria-hidden="true" />
                <span className="truncate">{siteConfig.instagram.username}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Gousia Makeovers on WhatsApp"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#C6A477]/40 px-3 py-2 text-xs font-medium tracking-wider text-[#FAF7F3] transition-colors hover:border-[#C6A477] hover:bg-[#352923] sm:px-4"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C6A477]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A477]">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:block sm:space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-sm text-[#E8D8CA]/80 transition-colors hover:text-[#FAF7F3] sm:py-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A477]">
              Services
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:block sm:space-y-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-block py-1 text-sm text-[#E8D8CA]/80 transition-colors hover:text-[#FAF7F3] sm:py-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Availability */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A477]">
              Bookings &amp; Location
            </h3>
            <div className="space-y-2.5 text-sm text-[#E8D8CA]/80 sm:space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" aria-hidden="true" />
                <div>
                  <p className="text-[#FAF7F3]">{siteConfig.location}</p>
                  <p className="mt-0.5 text-xs text-[#E8D8CA]/70">
                    {siteConfig.availability}
                  </p>
                </div>
              </div>
              <p>
                WhatsApp:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums text-[#FAF7F3] underline decoration-[#C6A477]/60 underline-offset-4 transition-colors hover:text-[#C6A477]"
                >
                  +91 {siteConfig.whatsapp.displayNumber}
                </a>
              </p>
              <p>
                Instagram:{' '}
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7F3] underline decoration-[#C6A477]/60 underline-offset-4 transition-colors hover:text-[#C6A477]"
                >
                  {siteConfig.instagram.username}
                </a>
                <span className="ml-2 text-xs text-[#E8D8CA]/65">
                  (DM {siteConfig.instagram.dmHandle})
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2.5 border-t border-[#E8D8CA]/15 pt-6 text-xs text-[#E8D8CA]/65 sm:mt-14 sm:flex-row sm:items-center sm:gap-4 sm:pt-8">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>
            {siteConfig.profession} · {siteConfig.shortLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
