import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { makeupServices, MakeupService } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/ui/PageHero';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/ui/Reveal';
import { WhatsAppCtaBand } from '../components/sections/WhatsAppCtaBand';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/whatsapp';

const CATEGORIES: Array<'All' | MakeupService['category']> = [
  'All',
  'Bridal & Wedding',
  'Occasion & Party',
  'Hair & Saree',
];

export function ServicesPage() {
  usePageMeta({
    title: 'Makeup, Hair & Saree Services in Vijayawada | Gousia Makeovers',
    description:
      'Book Bridal, Engagement, Pellikuthuru, Haldi, Party (Birthday, Srimantham, Bridesmaids, Groom Maids), Basic makeup, Saree Box Folding, and Only Hair & Saree across Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam & Gudivada.',
  });

  const [selectedCategory, setSelectedCategory] = useState<
    'All' | MakeupService['category']
  >('All');

  const filteredServices =
    selectedCategory === 'All'
      ? makeupServices
      : makeupServices.filter((service) => service.category === selectedCategory);

  return (
    <>
      <PageHero
        kicker="Bespoke Offerings"
        title="Makeup, Hairstyling & Saree Services"
        description="Bridal, Engagement, Pellikuthuru, Haldi, Party, Basic makeup, Saree Box Folding, and Only Hair & Saree. Based in Vijayawada with travel across Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam & Gudivada."
        bottomSlot={
          <div
            role="tablist"
            aria-label="Filter makeup services by category"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === 'All'
                  ? makeupServices.length
                  : makeupServices.filter((s) => s.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'border border-[#352923] bg-[#352923] text-[#FAF7F3]'
                      : 'border border-[#D8C1AA] bg-[#FFFFFF] text-[#352923] hover:border-[#8A6A42]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-1.5 text-[10px] tabular-nums ${
                      isActive ? 'text-[#C6A477]' : 'text-[#352923]/55'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        }
      />

      <section className="bg-[#FAF7F3] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Responsive 2-Col Mobile / 3-Col Desktop Services Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {filteredServices.map((service, idx) => {
              const isOddLastOnMobile =
                filteredServices.length % 2 === 1 && idx === filteredServices.length - 1;

              return (
                <Reveal
                  key={service.id}
                  delay={idx * 0.04}
                  className={isOddLastOnMobile ? 'col-span-2 sm:col-span-1' : ''}
                >
                  <article
                    id={service.id}
                    className={`group h-full border border-[#D8C1AA]/85 bg-[#FFFFFF] transition-all duration-300 hover:border-[#C6A477] hover:shadow-[0_12px_28px_-16px_rgba(53,41,35,0.2)] ${
                      isOddLastOnMobile
                        ? 'grid grid-cols-2 sm:flex sm:flex-col'
                        : 'flex flex-col'
                    }`}
                  >
                    <MediaFrame
                      src={service.image}
                      alt={service.name}
                      placeholderLabel={service.placeholderLabel}
                      aspectClass={
                        isOddLastOnMobile
                          ? 'h-full min-h-[175px] aspect-[4/5] sm:min-h-0 sm:h-auto sm:aspect-[4/3]'
                          : 'aspect-[4/3]'
                      }
                      variant={idx % 3 === 0 ? 'nude' : idx % 3 === 1 ? 'blush' : 'beige'}
                    />

                    <div className="flex flex-1 flex-col justify-between p-3 sm:p-7">
                      <div className="space-y-1.5 sm:space-y-3">
                        <p className="truncate text-[9px] font-medium tracking-[0.12em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.18em]">
                          <span className="font-serif text-[11px] tabular-nums text-[#C6A477] sm:text-xs">
                            {String(idx + 1).padStart(2, '0')}
                          </span>{' '}
                          · {service.category}
                        </p>
                        <h2 className="font-serif text-base leading-snug text-[#24201E] sm:text-[1.7rem]">
                          {service.name}
                        </h2>
                        <p
                          className={`text-xs leading-relaxed text-[#352923]/80 sm:line-clamp-none sm:text-sm ${
                            isOddLastOnMobile ? 'line-clamp-4' : 'line-clamp-3'
                          }`}
                        >
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="mt-3 space-y-2.5 border-t border-[#E8D8CA] pt-3 sm:mt-7 sm:space-y-4 sm:pt-5">
                        <div className="flex flex-col gap-0.5 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:text-xs">
                          <span className="uppercase tracking-[0.1em] text-[#352923]/60 sm:tracking-[0.14em]">
                            Consultation
                          </span>
                          <span className="font-medium tabular-nums text-[#24201E]">
                            {service.price ? service.price : 'Quote on WhatsApp'}
                          </span>
                        </div>

                        <a
                          href={buildWhatsAppUrl(whatsappMessages.service(service.name))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-[#352923] px-2.5 py-2.5 text-[10px] font-medium tracking-[0.1em] uppercase text-[#FAF7F3] transition-colors hover:bg-[#24201E] sm:gap-2 sm:px-5 sm:py-3.5 sm:text-xs sm:tracking-[0.14em]"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5 shrink-0 text-[#C6A477]"
                            aria-hidden="true"
                          />
                          <span className="sm:hidden">Enquire</span>
                          <span className="hidden sm:inline">Enquire for {service.name}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <WhatsAppCtaBand
        heading="Not Sure Which Service Fits Your Ceremony?"
        description="Message Gousia directly on WhatsApp with your event schedule for personalized recommendations."
      />
    </>
  );
}
