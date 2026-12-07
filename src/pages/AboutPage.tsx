
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';

import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/ui/Reveal';
import { WhatsAppCtaBand } from '../components/sections/WhatsAppCtaBand';
import {
  buildWhatsAppUrl,
  whatsappMessages,
} from '../utils/whatsapp';

export function AboutPage() {
  usePageMeta({
    title: 'About Gousia — Bridal & Natural Makeup Artist in Vijayawada',
    description:
      'Discover Gousia, a professional bridal and natural makeup artist in Vijayawada with over 5 years of experience in bridal makeup, hairstyling and elegant transformations.',
  });

  return (
    <>
      {/* ABOUT THE ARTIST */}
      <section className="overflow-hidden border-b border-[#D8C1AA]/70 bg-[#FAF7F3] py-12 sm:py-16 lg:py-24">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

          {/* Main Editorial Layout */}
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">

            {/* Artist Image */}
            <Reveal>
              <div className="relative mx-auto w-full max-w-[540px]">

                <div className="border border-[#C6A477]/50 bg-white p-2 sm:p-3">
                  <MediaFrame
                    src={siteConfig.about.portraitImage}
                    alt={siteConfig.about.portraitAlt}
                    placeholderLabel={
                      siteConfig.about.portraitPlaceholderLabel
                    }
                    aspectClass="aspect-[4/5]"
                    variant="nude"
                    priority
                  />
                </div>

                <div className="mt-3 flex items-center justify-between border border-[#E8D8CA] bg-white px-4 py-3 text-xs text-[#352923]/80 sm:px-5">
                  <span>{siteConfig.artistName}</span>
                  <span>{siteConfig.instagram.username}</span>
                </div>

                {/* Experience Detail */}
                <div className="absolute -right-2 top-8 hidden border border-[#C6A477]/60 bg-[#FAF7F3] px-5 py-4 shadow-sm sm:block lg:-right-5">
                  <p className="font-serif text-3xl text-[#8A6A42]">
                    5+
                  </p>
                  <p className="text-[10px] tracking-[0.16em] text-[#352923] uppercase">
                    Years of Experience
                  </p>
                </div>

              </div>
            </Reveal>

            {/* Introduction & Biography */}
            <Reveal delay={0.08} className="flex flex-col lg:pt-5">

              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#C6A477]" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A42] uppercase">
                  About the Artist
                </p>
              </div>

              <h1 className="max-w-xl font-serif text-4xl leading-[1.12] font-normal text-[#24201E] sm:text-5xl lg:text-[64px]">
                Meet the Artist
                <br />
                Behind the Look
              </h1>

              <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-[#352923] sm:text-xl lg:text-2xl">
                Based in {siteConfig.shortLocation}, Gousia is a bridal
                and natural makeup artist with over 5 years of
                experience, creating luminous bridal transformations,
                effortless skin-like finishes, beautiful hairstyles
                and traditional saree draping.
              </p>

              <div className="my-7 h-px w-full bg-[#E8D8CA]" />

              {/* Personal Biography */}
              <div className="space-y-5 text-sm leading-[1.9] text-[#352923]/85 sm:text-base">

                <p>
                  For Gousia, makeup has always been more than just
                  a profession. It is a journey built on passion,
                  perseverance, challenges and countless lessons.
                  Every step has shaped her into the artist she is
                  today.
                </p>

                <p>
                  The journey has not always been easy, but every
                  difficulty has strengthened her determination to
                  follow her dreams and grow as an artist. With over
                  five years of experience, each bride, every
                  transformation and every smile continues to inspire
                  her to do better and create something beautiful.
                </p>

                <p>
                  Proud of how far she has come, Gousia believes this
                  is only the beginning. Her passion for makeup
                  continues to drive her forward, with every new
                  experience bringing another opportunity to make
                  someone feel confident, elegant and effortlessly
                  beautiful.
                </p>

              </div>

              {/* Signature */}
              <div className="mt-7 flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-[#C6A477]" />
                <p className="font-serif text-lg italic text-[#8A6A42]">
                  Every bride deserves to feel beautiful.
                </p>
              </div>

            </Reveal>
          </div>

          {/* Information Cards - Full Width */}
          <Reveal delay={0.1}>
            <div className="mt-12 grid gap-4 border-t border-[#E8D8CA] pt-8 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:mt-20">

              {/* Specialties */}
              <div className="border border-[#D8C1AA]/80 bg-white p-6 sm:p-8">

                <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A6A42] uppercase">
                  Core Specialties
                </p>

                <h3 className="mt-3 font-serif text-2xl text-[#24201E] sm:text-3xl">
                  Makeup & Hairstyling
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#352923]/75">
                  Bridal transformations, engagement and reception
                  looks, HD and airbrush makeup, natural skin-like
                  finishes, professional hairstyling and traditional
                  saree and dupatta draping.
                </p>

              </div>

              {/* Location */}
              <div className="border border-[#D8C1AA]/80 bg-white p-6 sm:p-8">

                <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A6A42] uppercase">
                  Location & Reach
                </p>

                <h3 className="mt-3 flex items-center gap-2 font-serif text-2xl text-[#24201E] sm:text-3xl">
                  <MapPin className="h-5 w-5 shrink-0 text-[#C6A477]" />
                  {siteConfig.shortLocation}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#352923]/75">
                  {siteConfig.availability} for bridal makeup,
                  destination weddings and special occasions.
                  Bringing beautiful makeup experiences wherever
                  your celebrations take you.
                </p>

              </div>

            </div>
          </Reveal>

          {/* Action Buttons */}
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">

              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#352923] px-7 py-4 text-xs font-medium tracking-[0.15em] text-[#FAF7F3] uppercase transition-colors hover:bg-[#8A6A42]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A477]" />
                Book a Consultation
              </a>

              <Link
                to="/portfolio"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#352923]/40 px-7 py-4 text-xs font-medium tracking-[0.15em] text-[#24201E] uppercase transition-colors hover:border-[#8A6A42] hover:bg-[#E8D8CA]/30"
              >
                Explore Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

      {/* ARTISTRY PHILOSOPHY */}
      <section className="bg-[#E8D8CA]/45 py-14 sm:py-20 lg:py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">

          <Reveal className="space-y-6">

            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#C6A477]" />
              <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A42] uppercase">
                Artistry Philosophy
              </p>
            </div>

            <h2 className="max-w-lg font-serif text-3xl leading-tight text-[#24201E] sm:text-4xl lg:text-5xl">
              Refined Beauty That Feels Like You
            </h2>

            <p className="text-sm leading-8 text-[#352923]/85 sm:text-base">
              Whether preparing for a wedding muhurtham, an outdoor
              pre-wedding shoot, a Srimantham ceremony or an evening
              reception, Gousia approaches every look with thoughtful
              attention to detail.
            </p>

            <p className="text-sm leading-8 text-[#352923]/85 sm:text-base">
              Her approach focuses on enhancing natural skin
              radiance, defining the eyes beautifully and creating
              hairstyles and saree draping that complement each
              bride's individual style.
            </p>

            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#8A6A42] pb-1 text-xs font-medium tracking-[0.15em] text-[#24201E] uppercase transition-colors hover:text-[#8A6A42]"
            >
              <Instagram className="h-4 w-4 text-[#8A6A42]" />
              View Recent Work on {siteConfig.instagram.username}
            </a>

          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-[#D8C1AA] bg-white p-2 sm:p-3">

              <MediaFrame
                src={siteConfig.about.studioImage}
                alt="Gousia Makeovers makeup artistry and hairstyling session"
                placeholderLabel={siteConfig.about.studioPlaceholderLabel}
                aspectClass="aspect-[4/3]"
                variant="blush"
              />

            </div>
          </Reveal>

        </div>
      </section>

      <WhatsAppCtaBand />
    </>
  );
}
