import { useState } from 'react';
import { Expand, Instagram } from 'lucide-react';
import {
  portfolioCategories,
  PortfolioCategory,
  portfolioItems,
} from '../data/portfolio';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/ui/PageHero';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/ui/Reveal';
import { PortfolioLightbox } from '../components/ui/PortfolioLightbox';
import { WhatsAppCtaBand } from '../components/sections/WhatsAppCtaBand';

export function PortfolioPage() {
  usePageMeta({
    title: 'Makeup Portfolio — Bridal & Natural Looks | Gousia Makeovers',
    description:
      'Explore bridal transformations, traditional bridal looks, engagement glamour, reception makeup, HD makeup, hairstyling, and special occasion portfolios by Gousia Makeovers.',
  });

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <>
      <PageHero
        kicker="Visual Archive"
        title="Makeup & Hairstyling Portfolio"
        description="Organized across bridal transformations, traditional looks, engagement, reception, party, HD makeup, and hairstyling. Tap any frame to preview in full detail."
        action={
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 border border-[#352923] bg-[#FFFFFF]/70 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#24201E] transition-colors hover:bg-[#352923] hover:text-[#FAF7F3] sm:w-auto"
          >
            <Instagram className="h-4 w-4 text-[#8A6A42]" aria-hidden="true" />
            <span>View {siteConfig.instagram.username}</span>
          </a>
        }
        bottomSlot={
          <div
            role="tablist"
            aria-label="Filter portfolio by look category"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? portfolioItems.length
                  : portfolioItems.filter((i) => i.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[44px] px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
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
          {/* Responsive 2-Column Mobile / 3-Column Desktop Portfolio Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const isOddLastOnMobile =
                filteredItems.length % 2 === 1 && idx === filteredItems.length - 1;

              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.04}
                  className={`h-full ${isOddLastOnMobile ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`group relative h-full w-full overflow-hidden border border-[#D8C1AA]/85 bg-[#FFFFFF] text-left transition-all duration-300 hover:border-[#C6A477] hover:shadow-[0_12px_28px_-16px_rgba(53,41,35,0.2)] ${
                      isOddLastOnMobile
                        ? 'grid grid-cols-2 sm:flex sm:flex-col'
                        : 'flex flex-col'
                    }`}
                  >
                    <div className="relative w-full">
                      <MediaFrame
                        src={item.image}
                        alt={item.title}
                        placeholderLabel={item.placeholderNote}
                        aspectClass="aspect-[3/4]"
                        variant={
                          idx % 3 === 0 ? 'nude' : idx % 3 === 1 ? 'blush' : 'beige'
                        }
                      />
                      <span className="pointer-events-none absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center border border-[#C6A477]/50 bg-[#FAF7F3]/90 text-[#24201E] opacity-90 transition-opacity duration-200 sm:top-3 sm:right-3 sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between space-y-1.5 border-t border-[#E8D8CA] p-2.5 sm:p-5">
                      <div className="space-y-1">
                        <p className="truncate text-[9px] font-medium tracking-[0.12em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.16em]">
                          {item.category}
                        </p>
                        <h2 className="font-serif text-sm leading-snug text-[#24201E] sm:text-2xl">
                          {item.title}
                        </h2>
                      </div>
                      <p
                        className={`text-[11px] leading-relaxed text-[#352923]/75 sm:line-clamp-none sm:text-xs ${
                          isOddLastOnMobile ? 'line-clamp-4' : 'line-clamp-2'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <WhatsAppCtaBand
        heading="Inspired by a Look in This Portfolio?"
        description="Send a message on WhatsApp to discuss customizing a similar finish for your wedding or special event."
      />

      <PortfolioLightbox
        item={activeItem}
        onClose={() => setSelectedIndex(null)}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + filteredItems.length) % filteredItems.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev + 1) % filteredItems.length
          )
        }
        hasMultiple={filteredItems.length > 1}
        counterLabel={
          selectedIndex !== null
            ? `${String(selectedIndex + 1).padStart(2, '0')} / ${String(filteredItems.length).padStart(2, '0')}`
            : undefined
        }
      />
    </>
  );
}
