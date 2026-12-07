import { siteConfig } from '../data/siteConfig';

export interface BookingEnquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  message?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${siteConfig.whatsapp.internationalNumber}?text=${encoded}`;
}

export const whatsappMessages = {
  general:
    'Hello Gousia, I visited your website and would like to enquire about your makeup services. Please share the details.',
  bridal:
    'Hello Gousia, I am interested in booking you for bridal makeup. Please share your availability and package details.',
  packages:
    'Hello Gousia, I would like to know more about your makeup packages.',
  travel:
    'Hello Gousia, I would like to enquire about travel availability and makeup booking details for my event city.',
  service: (serviceName: string) =>
    `Hello Gousia, I visited your website and would like to enquire about your ${serviceName} service. Please share availability and details.`,
  package: (packageName: string) =>
    `Hello Gousia, I would like to know more about your ${packageName}. Please share availability and pricing details.`,
  portfolioLook: (lookTitle: string, category: string) =>
    `Hello Gousia, I loved the "${lookTitle}" (${category}) look in your portfolio and would like to enquire about booking a similar look.`,
  bookingForm: (payload: BookingEnquiryPayload) => {
    const lines = [
      'Hello Gousia, I would like to submit a makeup booking enquiry:',
      '',
      `Name: ${payload.fullName.trim()}`,
      `Phone: ${payload.phone.trim()}`,
      ...(payload.email?.trim() ? [`Email: ${payload.email.trim()}`] : []),
      `Event Type: ${payload.eventType.trim()}`,
      `Event Date: ${payload.eventDate.trim()}`,
      `Event Location / City: ${payload.eventLocation.trim()}`,
      ...(payload.message?.trim() ? [`Message: ${payload.message.trim()}`] : []),
      '',
      'Please let me know your availability and details.',
    ];
    return lines.join('\n');
  },
};
