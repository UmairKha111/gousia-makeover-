import { Link } from 'react-router-dom';
import { MessageCircle, Star } from 'lucide-react';
import { clientReviews } from '../../data/reviews';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';

export function ReviewsSection({ limit }: { limit?: number }) {
  const displayedReviews = limit ? clientReviews.slice(0, limit) : clientReviews;

  return (
    <section className="bg-[#FAF7F3] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            kicker="Client Reflections"
            title="Words From Brides & Clients"
            description="Authentic experiences shared by brides and clients styled by Gousia Makeovers."
            action={
              limit && clientReviews.length > limit ? (
                <Link
                  to="/reviews"
                  className="inline-block border-b border-[#C6A477] pb-1 text-xs font-medium tracking-[0.15em] uppercase text-[#352923] transition-colors hover:text-[#8A6A42]"
                >
                  View All Reviews
                </Link>
              ) : undefined
            }
          />
        </Reveal>

        {displayedReviews.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-8 lg:grid-cols-3">
            {displayedReviews.map((review, index) => (
              <Reveal
                key={review.id}
                delay={index * 0.06}
                className={
                  displayedReviews.length % 2 === 1 &&
                  index === displayedReviews.length - 1
                    ? 'col-span-2 lg:col-span-1'
                    : ''
                }
              >
                <article className="flex h-full flex-col justify-between border border-[#D8C1AA]/80 bg-[#FFFFFF] p-4 sm:p-8">
                  <div className="space-y-3 sm:space-y-4">
                    {review.rating && (
                      <div
                        className="flex items-center gap-1 text-[#C6A477]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-[#C6A477]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    )}

                    <p className="font-serif text-base leading-relaxed text-[#24201E] sm:text-xl">
                      “{review.reviewText}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#E8D8CA] pt-3.5 sm:mt-8 sm:gap-3.5 sm:pt-5">
                    {review.clientImage && (
                      <img
                        src={review.clientImage}
                        alt={review.clientName}
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 rounded-full object-cover sm:h-11 sm:w-11"
                      />
                    )}
                    <div>
                      <p className="text-xs font-medium text-[#24201E] sm:text-sm">
                        {review.clientName}
                      </p>
                      <p className="text-[11px] text-[#352923]/70 sm:text-xs">
                        {review.service}
                        {review.date ? ` · ${review.date}` : ''}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-9 border border-[#D8C1AA]/80 bg-[#F3E5E3]/40 p-6 sm:mt-12 sm:p-12">
              <div className="mx-auto max-w-2xl space-y-4 text-center">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A6A42]">
                  Verified Testimonials Archive
                </p>
                <h3 className="font-serif text-2xl text-[#24201E] sm:text-3xl">
                  Genuine Client Stories Coming Soon
                </h3>
                <p className="text-sm leading-relaxed text-[#352923]/80">
                  We publish only authentic, verified feedback shared by Gousia’s real
                  brides and clients. Have you recently been styled by Gousia Makeovers?
                  We would love to feature your experience.
                </p>
                <div className="flex flex-col items-center justify-center gap-3.5 pt-3 sm:flex-row sm:gap-4">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Gousia, I would love to share my review and experience from my makeup session with you.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#352923] bg-[#352923] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF7F3] transition-colors hover:bg-[#24201E] sm:w-auto"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C6A477]" aria-hidden="true" />
                    <span>Share Your Experience</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border-b border-[#8A6A42] pb-0.5 text-xs font-medium tracking-[0.14em] uppercase text-[#352923] transition-colors hover:text-[#8A6A42]"
                  >
                    Enquire for Availability
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
