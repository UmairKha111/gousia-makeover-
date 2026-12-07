import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import { makeupServices } from '../data/services';
import { portfolioItems, PortfolioItem } from '../data/portfolio';
import { makeupPackages } from '../data/packages';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';
import { MediaFrame } from '../components/ui/MediaFrame';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { PortfolioLightbox } from '../components/ui/PortfolioLightbox';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { WhatsAppCtaBand } from '../components/sections/WhatsAppCtaBand';

export function HomePage() {
  usePageMeta({
    title: 'Gousia Makeovers — Bridal & Natural Makeup Artist in Vijayawada',
    description:
      'Gousia Makeovers offers Bridal, Engagement, Pellikuthuru, Haldi, Party, and Basic makeup, Saree Box Folding, and Only Hair & Saree across Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam, and Gudivada.',
  });

  const featuredServices = makeupServices.filter((s) => s.featured);
  const selectedPortfolio = portfolioItems.filter((item) => item.featured);
  const featuredPackages = makeupPackages.filter((pkg) => pkg.featured);

  const [activeLookIndex, setActiveLookIndex] = useState<number | null>(null);
  const activeLook: PortfolioItem | null =
    activeLookIndex !== null ? selectedPortfolio[activeLookIndex] ?? null : null;

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D8C1AA]/70 bg-[#FAF7F3]">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-6 sm:gap-10 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-10 xl:py-12">
          {/* Hero Typography Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-4 sm:space-y-6 lg:col-span-6"
          >
            <p className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A6A42] sm:gap-3 sm:text-xs sm:tracking-[0.2em]">
              <span className="h-px w-6 shrink-0 bg-[#C6A477] sm:w-8" aria-hidden="true" />
              <span>{siteConfig.hero.supportingText}</span>
            </p>

            <h1 className="font-serif text-[2.35rem] leading-[1.05] font-normal tracking-tight text-[#24201E] sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem]">
              {siteConfig.hero.heading}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#352923]/85 sm:text-base lg:text-[17px]">
              {siteConfig.hero.description}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-row sm:items-center sm:gap-3.5 sm:pt-2">
              <a
                href={buildWhatsAppUrl(whatsappMessages.bridal)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#352923] px-3 py-3 text-[11px] font-medium tracking-[0.11em] uppercase text-[#FAF7F3] whitespace-nowrap transition-colors duration-200 hover:bg-[#24201E] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C6A477] sm:h-4 sm:w-4" aria-hidden="true" />
                <span className="sm:hidden">Book Now</span>
                <span className="hidden sm:inline">{siteConfig.hero.primaryCta}</span>
              </a>

              <Link
                to="/portfolio"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 border border-[#352923]/35 bg-[#FFFFFF]/60 px-3 py-3 text-[11px] font-medium tracking-[0.11em] uppercase text-[#24201E] whitespace-nowrap transition-colors duration-200 hover:border-[#352923] hover:bg-[#E8D8CA]/45 sm:gap-2 sm:bg-transparent sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                <span className="sm:hidden">Explore Work</span>
                <span className="hidden sm:inline">{siteConfig.hero.secondaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="hidden items-center gap-4 border-t border-[#E8D8CA] pt-5 text-xs tracking-[0.12em] uppercase text-[#352923]/70 sm:flex">
              <span>Bridal &amp; Pellikuthuru</span>
              <span className="text-[#C6A477]" aria-hidden="true">·</span>
              <span>Haldi &amp; Party</span>
              <span className="text-[#C6A477]" aria-hidden="true">·</span>
              <span>Only Hair &amp; Saree</span>
            </div>
          </motion.div>

          {/* Hero Visual Column — height-bounded to fit cleanly above the fold on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="mx-auto w-full max-w-[520px] border border-[#C6A477]/45 bg-[#FFFFFF] p-2 sm:p-3 lg:ml-auto lg:mr-0 lg:max-w-none">
              <MediaFrame
                src={siteConfig.hero.image}
                alt={siteConfig.hero.imageAlt}
                placeholderLabel={siteConfig.hero.placeholderLabel}
                aspectClass="aspect-[4/5] sm:aspect-[4/5] lg:aspect-auto lg:h-[460px] xl:h-[510px]"
                imgPositionClass="object-[50%_20%]"
                variant="blush"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Brand Attributes Strip */}
        <div className="border-t border-[#E8D8CA] bg-[#FFFFFF]/70">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-0 sm:px-6 lg:grid-cols-4 lg:px-10">
            <div className="border-r border-b border-[#E8D8CA] px-3.5 py-3.5 sm:px-5 sm:py-4 lg:border-b-0">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.16em]">
                Based In
              </p>
              <p className="mt-1 font-serif text-sm text-[#24201E] sm:text-lg">
                Vijayawada, Andhra Pradesh
              </p>
            </div>
            <div className="border-b border-[#E8D8CA] px-3.5 py-3.5 sm:px-5 sm:py-4 lg:border-r lg:border-b-0">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.16em]">
                Travel Destinations
              </p>
              <p className="mt-1 font-serif text-sm text-[#24201E] sm:text-lg">
                9 Core AP &amp; TS Cities
              </p>
            </div>
            <div className="border-r border-[#E8D8CA] px-3.5 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.16em]">
                Specialties
              </p>
              <p className="mt-1 font-serif text-sm text-[#24201E] sm:text-lg">
                Bridal · Party · Hair &amp; Saree
              </p>
            </div>
            <div className="px-3.5 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.16em]">
                Direct Contact
              </p>
              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-serif text-sm tabular-nums text-[#24201E] underline decoration-[#C6A477] underline-offset-4 hover:text-[#8A6A42] sm:text-lg"
              >
                +91 {siteConfig.whatsapp.displayNumber}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction / Meet Gousia */}
      <section className="bg-[#F3E5E3]/45 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-5">
            <div className="border border-[#D8C1AA] bg-[#FFFFFF] p-2 sm:p-2.5">
              <MediaFrame
                src={siteConfig.about.portraitImage}
                alt={siteConfig.about.portraitAlt}
                placeholderLabel={siteConfig.about.portraitPlaceholderLabel}
                aspectClass="aspect-[4/5] lg:aspect-[4/5]"
                variant="nude"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5 sm:space-y-6 lg:col-span-7">
            <SectionHeading
              kicker="Meet Gousia"
              title={siteConfig.about.heading}
              description={siteConfig.about.lead}
            />
            <p className="text-sm leading-relaxed text-[#352923]/80 sm:text-base">
              {siteConfig.about.paragraphs[0]}
            </p>
            <p className="text-sm leading-relaxed text-[#352923]/80 sm:text-base">
              {siteConfig.about.paragraphs[2]}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 sm:gap-6">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#352923] px-6 py-3 text-xs font-medium tracking-[0.15em] uppercase text-[#24201E] transition-colors hover:bg-[#352923] hover:text-[#FAF7F3]"
              >
                <span>Read Artist Story</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#8A6A42] transition-colors hover:text-[#24201E]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.instagram.username}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Makeup Services */}
      <section className="bg-[#FAF7F3] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Signature Offerings"
              title="Makeup & Hairstyling Services"
              description="Bridal, Engagement, Pellikuthuru, Haldi, Party (Birthday, Srimantham, Bridesmaids & Groom Maids), Basic makeup, Saree Box Folding, and Only Hair & Saree."
              action={
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border-b border-[#C6A477] pb-1 text-xs font-medium tracking-[0.15em] uppercase text-[#352923] transition-colors hover:text-[#8A6A42]"
                >
                  <span>View All 8 Services</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col border border-[#D8C1AA]/85 bg-[#FFFFFF] transition-all duration-300 hover:border-[#C6A477] hover:shadow-[0_12px_28px_-16px_rgba(53,41,35,0.2)]">
                  <MediaFrame
                    src={service.image}
                    alt={service.name}
                    placeholderLabel={service.placeholderLabel}
                    aspectClass="aspect-[4/3]"
                    variant={idx % 2 === 0 ? 'nude' : 'blush'}
                  />
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-7">
                    <div className="space-y-1.5 sm:space-y-2.5">
                      <p className="truncate text-[9px] font-medium tracking-[0.12em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.18em]">
                        <span className="font-serif text-[11px] tabular-nums text-[#C6A477] sm:text-xs">
                          0{idx + 1}
                        </span>{' '}
                        · {service.category}
                      </p>
                      <h3 className="font-serif text-base leading-snug text-[#24201E] sm:text-2xl">
                        {service.name}
                      </h3>
                      <p className="line-clamp-3 text-xs leading-relaxed text-[#352923]/75 sm:line-clamp-none sm:text-sm">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-col gap-1.5 border-t border-[#E8D8CA] pt-2.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
                      {service.price ? (
                        <span className="text-xs font-medium tabular-nums text-[#24201E] sm:text-sm">
                          {service.price}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#352923]/65 sm:text-xs">
                          Custom consultation
                        </span>
                      )}
                      <a
                        href={buildWhatsAppUrl(whatsappMessages.service(service.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-[11px] font-medium tracking-[0.1em] uppercase text-[#352923] transition-colors hover:text-[#8A6A42] sm:min-h-0 sm:gap-1.5 sm:text-xs sm:tracking-[0.14em]"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Selected Makeup Portfolio */}
      <section className="border-y border-[#E8D8CA] bg-[#FFFFFF] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Curated Portfolio"
              title="Selected Makeup & Bridal Looks"
              description="Explore bridal transformations, engagement glamour, reception elegance, and intricate hairstyling. Click any frame to preview."
              action={
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 border-b border-[#C6A477] pb-1 text-xs font-medium tracking-[0.15em] uppercase text-[#352923] transition-colors hover:text-[#8A6A42]"
                >
                  <span>Full Portfolio Gallery</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {selectedPortfolio.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setActiveLookIndex(idx)}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-[#C6A477]"
                >
                  <div className="relative overflow-hidden border border-[#E8D8CA] bg-[#FAF7F3] transition-all duration-300 group-hover:border-[#C6A477] group-hover:shadow-[0_12px_28px_-16px_rgba(53,41,35,0.2)]">
                    <MediaFrame
                      src={item.image}
                      alt={item.title}
                      placeholderLabel={item.placeholderNote}
                      aspectClass="aspect-[3/4]"
                      variant={idx % 3 === 0 ? 'beige' : idx % 3 === 1 ? 'blush' : 'nude'}
                    />
                    <div className="flex items-end justify-between gap-2 border-t border-[#E8D8CA] bg-[#FAF7F3] px-2.5 py-2.5 transition-colors group-hover:bg-[#E8D8CA]/40 sm:gap-4 sm:px-5 sm:py-4">
                      <div className="min-w-0">
                        <p className="truncate text-[9px] font-medium tracking-[0.1em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.16em]">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 truncate font-serif text-sm text-[#24201E] sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                      <span className="shrink-0 text-[10px] font-medium tracking-[0.08em] uppercase text-[#352923]/75 group-hover:text-[#24201E] sm:text-xs sm:tracking-[0.12em]">
                        View
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Gousia */}
      <section className="bg-[#E8D8CA]/40 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="The Experience"
              title="Why Brides Choose Gousia"
              description="Thoughtful preparation, refined technique, and calm professionalism from your first consultation to your final saree pleat and dupatta pin."
            />
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {siteConfig.whyChoose.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.06}>
                <div className="h-full border border-[#D8C1AA] bg-[#FAF7F3] p-3.5 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <p className="font-serif text-lg text-[#C6A477] tabular-nums sm:text-2xl">
                      {pillar.index}.
                    </p>
                    <span className="h-px flex-1 bg-[#D8C1AA]/70" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2.5 font-serif text-base leading-snug text-[#24201E] sm:mt-4 sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#352923]/80 sm:mt-3 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Makeup Packages */}
      <section className="bg-[#FAF7F3] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Curated Packages"
              title="Bridal & Occasion Packages"
              description="Structured makeup and hairstyling experiences tailored to your ceremony itinerary. Custom quotes shared directly on WhatsApp."
              action={
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 border-b border-[#C6A477] pb-1 text-xs font-medium tracking-[0.15em] uppercase text-[#352923] transition-colors hover:text-[#8A6A42]"
                >
                  <span>Explore All Packages</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-8 lg:grid-cols-3">
            {featuredPackages.map((pkg, idx) => (
              <Reveal
                key={pkg.id}
                delay={idx * 0.06}
                className={
                  featuredPackages.length % 2 === 1 && idx === featuredPackages.length - 1
                    ? 'col-span-2 lg:col-span-1'
                    : ''
                }
              >
                <article className="flex h-full flex-col justify-between border border-[#D8C1AA] bg-[#FFFFFF] p-3.5 sm:p-8">
                  <div className="space-y-3 sm:space-y-5">
                    <div className="space-y-1.5 border-b border-[#E8D8CA] pb-3 sm:space-y-2 sm:pb-5">
                      <p className="text-[9px] font-medium tracking-[0.1em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.18em]">
                        {pkg.tierLabel}
                      </p>
                      <h3 className="font-serif text-base leading-snug text-[#24201E] sm:text-3xl">
                        {pkg.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#352923]/70 sm:text-xs">
                        {pkg.looksOrEvents}
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed text-[#352923]/80 sm:text-sm">
                      {pkg.description}
                    </p>

                    <ul
                      className={`pt-0.5 sm:space-y-2.5 sm:pt-1 ${
                        featuredPackages.length % 2 === 1 &&
                        idx === featuredPackages.length - 1
                          ? 'grid grid-cols-2 gap-x-3 gap-y-1.5 sm:block'
                          : 'space-y-1.5'
                      }`}
                    >
                      {pkg.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[11px] leading-snug text-[#352923] sm:gap-2.5 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A477] sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[#E8D8CA] pt-3.5 sm:mt-8 sm:space-y-4 sm:pt-6">
                    <p className="text-[11px] font-medium text-[#8A6A42] sm:text-xs">
                      {pkg.price ? pkg.price : pkg.priceNote}
                    </p>
                    <a
                      href={buildWhatsAppUrl(whatsappMessages.package(pkg.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-[#352923] px-3 py-2.5 text-[10px] font-medium tracking-[0.1em] uppercase text-[#FAF7F3] transition-colors hover:bg-[#24201E] sm:gap-2 sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[0.14em]"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5 shrink-0 text-[#C6A477]"
                        aria-hidden="true"
                      />
                      <span>Enquire Package</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials */}
      <ReviewsSection limit={3} />

      {/* 8. Core Travel Destinations Showcase */}
      <section className="bg-[#24201E] py-14 text-[#FAF7F3] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <Reveal className="space-y-5 lg:col-span-6">
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#C6A477]">
              <span className="h-px w-8 shrink-0 bg-[#C6A477]" aria-hidden="true" />
              <span>On-Location Travel · Andhra Pradesh &amp; Telangana</span>
            </p>
            <h2 className="font-serif text-3xl leading-tight font-normal text-[#FAF7F3] sm:text-4xl lg:text-5xl">
              Available Across 9 Core Travel Destinations
            </h2>
            <p className="font-serif text-xl italic text-[#E8D8CA] sm:text-2xl">
              Venue-ready artistry brought directly to your celebration
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-[#E8D8CA]/80 sm:text-base">
              Based in Vijayawada, Gousia travels seamlessly for bridal muhurthams,
              Pellikuthuru, Haldi, engagements, Srimantham, birthday celebrations, and Only
              Hair &amp; Saree bookings across key cities in Andhra Pradesh and Telangana.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={buildWhatsAppUrl(whatsappMessages.travel)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#C6A477] bg-[#C6A477] px-3 py-3 text-[11px] font-medium tracking-[0.11em] uppercase text-[#24201E] whitespace-nowrap transition-colors hover:bg-[#D8C1AA] sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                <span className="sm:hidden">Check Dates</span>
                <span className="hidden sm:inline">Check Travel Dates on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 border border-[#E8D8CA]/35 px-3 py-3 text-[11px] font-medium tracking-[0.11em] uppercase text-[#FAF7F3] whitespace-nowrap transition-colors hover:border-[#C6A477] sm:gap-2 sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
              >
                <span>Submit Event Details</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="border border-[#C6A477]/35 bg-[#FAF7F3]/[0.03] p-4 sm:p-6">
              <p className="mb-3.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C6A477] sm:mb-4">
                Core Travel Network
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {siteConfig.travelDestinations.map((city, idx) => (
                  <div
                    key={city}
                    className={`border border-[#E8D8CA]/20 bg-[#24201E]/60 px-3.5 py-3 transition-colors hover:border-[#C6A477]/65 sm:px-4 sm:py-3.5 ${
                      idx === siteConfig.travelDestinations.length - 1
                        ? 'col-span-2 sm:col-span-1'
                        : ''
                    }`}
                  >
                    <p className="font-serif text-xs tabular-nums text-[#C6A477]">
                      {String(idx + 1).padStart(2, '0')}.
                    </p>
                    <p className="mt-0.5 font-serif text-base text-[#FAF7F3] sm:text-lg">
                      {city}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Instagram Gallery */}
      <section className="bg-[#FAF7F3] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              kicker="Instagram Journal"
              title={`Follow ${siteConfig.instagram.username}`}
              description="Discover recent bridal looks, hairstyling details, and behind-the-scenes artistry on Instagram."
              action={
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#352923] px-5 py-3 text-xs font-medium tracking-[0.15em] uppercase text-[#24201E] transition-colors hover:bg-[#352923] hover:text-[#FAF7F3]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Open Instagram</span>
                </a>
              }
            />
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-4">
            {siteConfig.instagramGallery.map((tile, idx) => (
              <Reveal key={tile.id} delay={idx * 0.05}>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-[#D8C1AA]/80 bg-[#FFFFFF]"
                >
                  <MediaFrame
                    src={tile.image}
                    alt={tile.caption}
                    placeholderLabel={`Instagram Slot · ${tile.label}`}
                    aspectClass="aspect-square"
                    variant={idx % 2 === 0 ? 'blush' : 'nude'}
                  />
                  <div className="border-t border-[#E8D8CA] px-3 py-2.5 sm:px-4 sm:py-3">
                    <p className="truncate text-[10px] font-medium tracking-[0.12em] uppercase text-[#8A6A42] sm:text-[11px] sm:tracking-[0.14em]">
                      {tile.label}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#352923]/75">
                      {tile.caption}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final WhatsApp Booking CTA */}
      <WhatsAppCtaBand />

      {/* Lightbox for Featured Portfolio */}
      <PortfolioLightbox
        item={activeLook}
        onClose={() => setActiveLookIndex(null)}
        onPrev={() =>
          setActiveLookIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + selectedPortfolio.length) % selectedPortfolio.length
          )
        }
        onNext={() =>
          setActiveLookIndex((prev) =>
            prev === null ? 0 : (prev + 1) % selectedPortfolio.length
          )
        }
        hasMultiple={selectedPortfolio.length > 1}
        counterLabel={
          activeLookIndex !== null
            ? `${String(activeLookIndex + 1).padStart(2, '0')} / ${String(selectedPortfolio.length).padStart(2, '0')}`
            : undefined
        }
      />
    </>
  );
}
