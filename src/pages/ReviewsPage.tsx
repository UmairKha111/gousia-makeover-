import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/ui/PageHero';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { WhatsAppCtaBand } from '../components/sections/WhatsAppCtaBand';

export function ReviewsPage() {
  usePageMeta({
    title: 'Client Reviews — Bridal & Makeup Experiences | Gousia Makeovers',
    description:
      'Read verified client and bridal experiences with Gousia Makeovers, Bridal & Natural Makeup Artist in Vijayawada, India.',
  });

  return (
    <>
      <PageHero
        surface="blush"
        kicker="Client Voices"
        title="Client Reviews & Reflections"
        description="Real words from brides and occasion clients styled by Gousia Makeovers."
      />

      <ReviewsSection />

      <WhatsAppCtaBand
        heading="Ready to Book Your Makeup Session?"
        description="Connect with Gousia on WhatsApp to check availability for your wedding or special event."
      />
    </>
  );
}
