import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Gousia Makeovers on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-[#C6A477]/80 bg-[#24201E] text-xs font-medium tracking-[0.12em] uppercase text-[#FAF7F3] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#352923] sm:right-6 sm:bottom-6 sm:w-auto sm:px-5"
    >
      <MessageCircle className="h-5 w-5 text-[#C6A477] sm:h-4 sm:w-4" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
