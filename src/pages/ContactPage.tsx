import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { BookingEnquiryForm } from '../components/forms/BookingEnquiryForm';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/whatsapp';

const QUICK_WHATSAPP_SHORTCUTS = [
  {
    label: 'Bridal & Pellikuthuru Enquiry',
    message: whatsappMessages.bridal,
  },
  {
    label: 'Makeup Packages Enquiry',
    message: whatsappMessages.packages,
  },
  {
    label: 'Only Hair, Saree & Box Folding',
    message: whatsappMessages.service('Only Hair & Saree / Saree Box Folding'),
  },
  {
    label: 'Outstation Travel Enquiry',
    message: whatsappMessages.travel,
  },
];

export function ContactPage() {
  usePageMeta({
    title: 'Contact & Book Appointment | Gousia Makeovers Vijayawada',
    description:
      'Book Bridal, Engagement, Pellikuthuru, Haldi, Party, Basic makeup, Saree Box Folding, or Only Hair & Saree with Gousia Makeovers across Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam & Gudivada.',
  });

  return (
    <>
      <PageHero
        kicker="Appointments & Enquiries"
        title="Book Your Appointment"
        description="All bookings and availability enquiries are handled personally via WhatsApp so Gousia can discuss your ceremony dates, look preferences, and travel details with you directly."
        bottomSlot={
          <div className="grid grid-cols-2 border border-[#D8C1AA] bg-[#FFFFFF]/80 sm:grid-cols-3 lg:hidden">
            <div className="border-r border-b border-[#E8D8CA] px-3.5 py-3 sm:border-b-0">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42]">
                Based In
              </p>
              <p className="mt-0.5 font-serif text-sm text-[#24201E]">
                {siteConfig.shortLocation}
              </p>
            </div>
            <div className="border-b border-[#E8D8CA] px-3.5 py-3 sm:border-r sm:border-b-0">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42]">
                WhatsApp
              </p>
              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-block font-serif text-sm tabular-nums text-[#24201E] underline decoration-[#C6A477] underline-offset-4"
              >
                +91 {siteConfig.whatsapp.displayNumber}
              </a>
            </div>
            <div className="col-span-2 px-3.5 py-3 sm:col-span-1">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42]">
                Instagram
              </p>
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-block font-serif text-sm text-[#24201E] underline decoration-[#C6A477] underline-offset-4"
              >
                {siteConfig.instagram.username}
              </a>
            </div>
          </div>
        }
      />

      <section className="bg-[#FAF7F3] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Booking Form First on Mobile, Right Column on Desktop */}
            <Reveal delay={0.05} className="order-1 lg:order-2 lg:col-span-7">
              <BookingEnquiryForm />
            </Reveal>

            {/* Business Details & Quick WhatsApp Column */}
            <Reveal className="order-2 space-y-6 lg:order-1 lg:col-span-5">
              <div className="border border-[#D8C1AA] bg-[#FFFFFF] p-5 sm:p-8">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A6A42]">
                  Artist &amp; Studio Details
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#C6A477]/70 bg-[#FFFFFF]">
                    <img
                      src={siteConfig.logo.src}
                      alt={siteConfig.logo.alt}
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl text-[#24201E] sm:text-3xl">
                      {siteConfig.brandName}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#352923]/75">{siteConfig.profession}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-5 border-t border-[#E8D8CA] pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#24201E]">{siteConfig.location}</p>
                      <p className="mt-0.5 text-xs text-[#352923]/75">
                        {siteConfig.availability}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#352923]/60">
                        WhatsApp / Call
                      </p>
                      <a
                        href={buildWhatsAppUrl(whatsappMessages.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-medium tabular-nums text-[#24201E] underline decoration-[#C6A477] underline-offset-4 hover:text-[#8A6A42]"
                      >
                        +91 {siteConfig.whatsapp.displayNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Instagram
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#352923]/60">
                        Instagram
                      </p>
                      <a
                        href={siteConfig.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-medium text-[#24201E] underline decoration-[#C6A477] underline-offset-4 hover:text-[#8A6A42]"
                      >
                        {siteConfig.instagram.username}
                      </a>
                      <p className="mt-0.5 text-xs text-[#352923]/70">
                        DM {siteConfig.instagram.dmHandle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Shortcuts */}
              <div className="border border-[#D8C1AA] bg-[#E8D8CA]/40 p-5 sm:p-8">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A6A42]">
                  Quick WhatsApp Messages
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#352923]/75">
                  Prefer to message right away? Choose a pre-filled topic below:
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-1">
                  {QUICK_WHATSAPP_SHORTCUTS.map((shortcut) => (
                    <a
                      key={shortcut.label}
                      href={buildWhatsAppUrl(shortcut.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] items-center justify-between gap-2 border border-[#D8C1AA] bg-[#FAF7F3] px-3 py-2.5 text-[10px] font-medium tracking-[0.08em] uppercase text-[#24201E] transition-colors hover:border-[#8A6A42] hover:bg-[#FFFFFF] sm:px-4 sm:py-3 sm:text-xs sm:tracking-[0.1em]"
                    >
                      <span className="leading-snug">{shortcut.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#8A6A42]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
