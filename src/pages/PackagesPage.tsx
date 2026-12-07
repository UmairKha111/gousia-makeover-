import { Check, MessageCircle } from 'lucide-react';
import { makeupPackages } from '../data/packages';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { WhatsAppCtaBand } from '../components/sections/WhatsAppCtaBand';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/whatsapp';

export function PackagesPage() {
  usePageMeta({
    title: 'Bridal, Party & Hair & Saree Packages | Gousia Makeovers',
    description:
      'Explore Bridal, Pellikuthuru, Haldi, Engagement, Party, Basic makeup, Saree Box Folding, and Only Hair & Saree packages by Gousia Makeovers across Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam & Gudivada.',
  });

  return (
    <>
      <PageHero
        kicker="Service Catalogue"
        title="Makeup, Hair & Saree Packages"
        description="Structured packages for Bridal, Engagement, Pellikuthuru, Haldi, Party & Basic makeup, Saree Box Folding, and Only Hair & Saree—with travel across Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam, and Gudivada."
        bottomSlot={
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {makeupPackages.map((pkg, idx) => (
              <a
                key={pkg.id}
                href={`#${pkg.id}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#D8C1AA] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase text-[#352923] whitespace-nowrap shrink-0 transition-colors hover:border-[#352923] hover:bg-[#352923] hover:text-[#FAF7F3]"
              >
                <span className="font-serif tabular-nums text-[#C6A477]">
                  0{idx + 1}.
                </span>
                <span>{pkg.name.replace(' Package', '')}</span>
              </a>
            ))}
          </div>
        }
      />

      <section className="bg-[#FAF7F3] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="space-y-6 sm:space-y-8">
            {makeupPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.05}>
                <article
                  id={pkg.id}
                  className="grid border border-[#D8C1AA] bg-[#FFFFFF] transition-colors hover:border-[#C6A477] lg:grid-cols-12"
                >
                  {/* Left Overview Column */}
                  <div className="flex flex-col justify-between border-b border-[#E8D8CA] p-5 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div className="space-y-2.5 sm:space-y-3">
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A6A42]">
                        0{idx + 1}. {pkg.tierLabel}
                      </p>
                      <h2 className="font-serif text-2xl text-[#24201E] sm:text-3xl">
                        {pkg.name}
                      </h2>
                      <p className="text-xs font-medium tracking-wide text-[#352923]/75">
                        {pkg.looksOrEvents}
                      </p>
                      <p className="pt-1.5 text-sm leading-relaxed text-[#352923]/80 sm:pt-2">
                        {pkg.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#E8D8CA] pt-4 sm:mt-8 sm:pt-5">
                      <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#352923]/60">
                        Investment
                      </p>
                      <p className="mt-1 font-serif text-xl tabular-nums text-[#24201E] sm:text-2xl">
                        {pkg.price ? pkg.price : pkg.priceNote}
                      </p>
                    </div>
                  </div>

                  {/* Right Inclusions & CTA Column */}
                  <div className="flex flex-col justify-between bg-[#FAF7F3]/50 p-5 sm:p-10 lg:col-span-7">
                    <div className="space-y-5 sm:space-y-6">
                      <div>
                        <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A6A42]">
                          Included in This Package
                        </h3>
                        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:mt-4 sm:gap-3">
                          {pkg.inclusions.map((inclusion) => (
                            <li
                              key={inclusion}
                              className="flex items-start gap-2 text-xs leading-snug text-[#24201E] sm:gap-2.5 sm:text-sm"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A477] sm:h-4 sm:w-4"
                                aria-hidden="true"
                              />
                              <span>{inclusion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-[#E8D8CA] pt-4 sm:pt-5">
                        <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#352923]/65">
                          Additional Notes
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#352923]/80">
                          {pkg.additionalDetails}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col items-stretch justify-between gap-3.5 border-t border-[#E8D8CA] pt-5 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 sm:pt-6">
                      <span className="text-xs text-[#352923]/70">
                        Pre-filled enquiry includes “{pkg.name}”
                      </span>
                      <a
                        href={buildWhatsAppUrl(whatsappMessages.package(pkg.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#352923] px-6 py-3.5 text-center text-xs font-medium tracking-[0.14em] uppercase text-[#FAF7F3] transition-colors hover:bg-[#24201E]"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0 text-[#C6A477]"
                          aria-hidden="true"
                        />
                        <span>Book {pkg.name}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCtaBand
        whatsappMessage={whatsappMessages.packages}
        heading="Need a Customized Multi-Day Wedding Quote?"
        description="Share your wedding dates, number of family members, and venue city on WhatsApp for a tailored package proposal."
      />
    </>
  );
}
