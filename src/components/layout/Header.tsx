import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { headerNavItems } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';

const mobileDrawerNavItems = [
  ...headerNavItems.slice(0, 5),
  { label: 'Reviews', path: '/reviews' },
  { label: 'Contact', path: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const bookWhatsAppUrl = buildWhatsAppUrl(whatsappMessages.general);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#D8C1AA]/75 bg-[#FAF7F3]/95 backdrop-blur-md'
          : 'border-[#E8D8CA]/80 bg-[#FAF7F3]/92 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-10">
        {/* Zone 1: Brand logo emblem + wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 sm:gap-3"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#C6A477]/70 bg-[#FFFFFF] sm:h-10 sm:w-10">
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              className="h-full w-full scale-[1.06] object-cover"
            />
          </span>
          <span className="font-serif text-base font-medium tracking-[0.1em] text-[#24201E] sm:text-xl sm:tracking-[0.14em]">
            {siteConfig.brandName}
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {headerNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#24201E] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#C6A477]'
                    : 'text-[#352923]/75 hover:text-[#24201E]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          <a
            href={bookWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center justify-center border border-[#352923] bg-[#352923] px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF7F3] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#C6A477] hover:bg-[#24201E] sm:inline-flex"
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#D8C1AA] bg-[#FFFFFF]/75 text-[#24201E] transition-colors hover:bg-[#E8D8CA]/50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-[#E8D8CA] bg-[#FAF7F3] px-4 py-5 shadow-xl sm:max-h-[calc(100dvh-4rem)] sm:px-6 sm:py-6 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-2 gap-2.5"
            >
              {mobileDrawerNavItems.map((item, idx) => {
                const isOddLast =
                  mobileDrawerNavItems.length % 2 === 1 &&
                  idx === mobileDrawerNavItems.length - 1;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[48px] items-center justify-between border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isOddLast ? 'col-span-2' : ''
                      } ${
                        isActive
                          ? 'border-[#C6A477] bg-[#FFFFFF] text-[#24201E]'
                          : 'border-[#E8D8CA] bg-[#FFFFFF]/65 text-[#352923] hover:border-[#D8C1AA] hover:bg-[#FFFFFF]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="font-serif text-xs tabular-nums text-[#8A6A42]">
                      0{idx + 1}
                    </span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E8D8CA] pt-4">
              <a
                href={bookWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 bg-[#352923] px-3 py-3 text-[11px] font-medium tracking-[0.12em] uppercase text-[#FAF7F3]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A477]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 border border-[#352923]/35 bg-[#FFFFFF] px-3 py-3 text-[11px] font-medium tracking-[0.12em] uppercase text-[#24201E]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#8A6A42]" aria-hidden="true" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3 text-[#8A6A42]" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-center text-xs text-[#352923]/75">
              {siteConfig.profession} · {siteConfig.shortLocation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
