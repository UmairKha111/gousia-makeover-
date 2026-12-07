import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';
import { Reveal } from '../ui/Reveal';

interface WhatsAppCtaBandProps {
  kicker?: string;
  heading?: string;
  description?: string;
  whatsappMessage?: string;
  primaryLabel?: string;
}

export function WhatsAppCtaBand({
  kicker = 'Reserve Your Date',
  heading = 'Let’s Craft Your Timeless Look',
  description = 'Available for Bridal, Engagement, Pellikuthuru, Haldi, Party, Basic makeup, Saree Box Folding & Only Hair & Saree across Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam & Gudivada.',
  whatsappMessage = whatsappMessages.bridal,
  primaryLabel = 'Book via WhatsApp',
}: WhatsAppCtaBandProps) {
  return (
    <section className="border-t border-[#D8C1AA]/60 bg-[#E8D8CA]/45 py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-10">
        <Reveal className="space-y-4 sm:space-y-6">
          <p className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A6A42] sm:text-xs sm:tracking-[0.2em]">
            <span className="h-px w-5 bg-[#C6A477] sm:w-6" aria-hidden="true" />
            <span>{kicker}</span>
            <span className="h-px w-5 bg-[#C6A477] sm:w-6" aria-hidden="true" />
          </p>

          <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight font-normal text-[#24201E] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#352923]/80 sm:text-base">
            {description}
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-2 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#352923] px-3 py-3 text-[11px] font-medium tracking-[0.1em] uppercase text-[#FAF7F3] whitespace-nowrap transition-colors duration-200 hover:bg-[#24201E] sm:px-8 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C6A477] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#352923]/40 bg-[#FAF7F3]/70 px-3 py-3 text-[11px] font-medium tracking-[0.1em] uppercase text-[#24201E] whitespace-nowrap transition-colors duration-200 hover:border-[#352923] hover:bg-[#FAF7F3] sm:bg-transparent sm:px-8 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
            >
              Enquiry Form
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
