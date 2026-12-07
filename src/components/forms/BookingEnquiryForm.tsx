import { FormEvent, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  BookingEnquiryPayload,
  buildWhatsAppUrl,
  whatsappMessages,
} from '../../utils/whatsapp';

const EVENT_TYPE_OPTIONS = [
  'Bridal Makeup',
  'Engagement Makeup',
  'Pellikuthuru Makeup',
  'Haldi Makeup',
  'Party Makeup (Birthday / Srimantham / Bridesmaids / Groom Maids)',
  'Basic Makeup',
  'Saree Box Folding',
  'Only Hair & Saree Draping',
  'Multi-Event Wedding Booking',
  'Other Special Occasion',
];

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
}

export function BookingEnquiryForm({
  defaultEventType = 'Bridal Makeup',
}: {
  defaultEventType?: string;
}) {
  const [formData, setFormData] = useState<BookingEnquiryPayload>({
    fullName: '',
    phone: '',
    email: '',
    eventType: defaultEventType,
    eventDate: '',
    eventLocation: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const hiddenTriggerRef = useRef<HTMLAnchorElement | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }

    if (formData.email && formData.email.trim().length > 0) {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
      if (!emailValid) {
        nextErrors.email = 'Please enter a valid email address or leave this field blank.';
      }
    }

    if (!formData.eventType.trim()) {
      nextErrors.eventType = 'Please select an event type.';
    }

    if (!formData.eventDate.trim()) {
      nextErrors.eventDate = 'Please select your event date.';
    }

    if (!formData.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please enter your event city or venue location.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formattedMessage = whatsappMessages.bookingForm(formData);
    const url = buildWhatsAppUrl(formattedMessage);
    setPreparedWhatsAppUrl(url);

    // Trigger anchor click in the next microtask so React sets href first
    requestAnimationFrame(() => {
      hiddenTriggerRef.current?.click();
    });
  };

  const inputBaseClass =
    'w-full min-h-[48px] border border-[#D8C1AA] bg-[#FFFFFF] px-4 py-3 text-base text-[#24201E] placeholder:text-[#352923]/45 transition-colors focus:border-[#8A6A42] focus:outline-none sm:text-sm';

  return (
    <div className="border border-[#D8C1AA]/80 bg-[#FFFFFF] p-4 sm:p-10">
      <div className="mb-5 space-y-1.5 border-b border-[#E8D8CA] pb-4 sm:mb-8 sm:space-y-2 sm:pb-6">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A6A42]">
          Booking Enquiry
        </p>
        <h3 className="font-serif text-2xl text-[#24201E] sm:text-3xl">
          Share Your Event Details
        </h3>
        <p className="text-sm text-[#352923]/75">
          Complete the details below to continue directly to WhatsApp with your pre-filled enquiry for Gousia Makeovers.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-full-name"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
            >
              Full Name <span className="text-[#8A6A42]">*</span>
            </label>
            <input
              id="booking-full-name"
              type="text"
              required
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              className={inputBaseClass}
            />
            {errors.fullName && (
              <p className="text-xs text-[#9E2A2B]">{errors.fullName}</p>
            )}
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-phone"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
            >
              Phone / WhatsApp Number <span className="text-[#8A6A42]">*</span>
            </label>
            <input
              id="booking-phone"
              type="tel"
              required
              placeholder="10-digit mobile number"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              className={inputBaseClass}
            />
            {errors.phone && (
              <p className="text-xs text-[#9E2A2B]">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {/* Email Address (Optional) */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-email"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
            >
              Email Address <span className="text-[#352923]/50">(Optional)</span>
            </label>
            <input
              id="booking-email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={inputBaseClass}
            />
            {errors.email && (
              <p className="text-xs text-[#9E2A2B]">{errors.email}</p>
            )}
          </div>

          {/* Event Type */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-event-type"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
            >
              Event Type <span className="text-[#8A6A42]">*</span>
            </label>
            <select
              id="booking-event-type"
              required
              value={formData.eventType}
              onChange={(e) => {
                setFormData({ ...formData, eventType: e.target.value });
                if (errors.eventType) setErrors({ ...errors, eventType: undefined });
              }}
              className={inputBaseClass}
            >
              {EVENT_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.eventType && (
              <p className="text-xs text-[#9E2A2B]">{errors.eventType}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {/* Event Date */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-date"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
            >
              Event Date <span className="text-[#8A6A42]">*</span>
            </label>
            <input
              id="booking-date"
              type="date"
              required
              value={formData.eventDate}
              onChange={(e) => {
                setFormData({ ...formData, eventDate: e.target.value });
                if (errors.eventDate) setErrors({ ...errors, eventDate: undefined });
              }}
              className={inputBaseClass}
            />
            {errors.eventDate && (
              <p className="text-xs text-[#9E2A2B]">{errors.eventDate}</p>
            )}
          </div>

          {/* Event Location / City */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-location"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
            >
              Event Location / City <span className="text-[#8A6A42]">*</span>
            </label>
            <input
              id="booking-location"
              type="text"
              required
              placeholder="e.g., Vijayawada, Guntur, Hyderabad, Ongole, Eluru"
              value={formData.eventLocation}
              onChange={(e) => {
                setFormData({ ...formData, eventLocation: e.target.value });
                if (errors.eventLocation)
                  setErrors({ ...errors, eventLocation: undefined });
              }}
              className={inputBaseClass}
            />
            <p className="text-[11px] text-[#352923]/65">
              Core travel: Vijayawada, Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam &amp; Gudivada.
            </p>
            {errors.eventLocation && (
              <p className="text-xs text-[#9E2A2B]">{errors.eventLocation}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-message"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#352923]"
          >
            Message / Look Preferences
          </label>
          <textarea
            id="booking-message"
            rows={4}
            placeholder="Share your ceremony timing, number of looks, outfit notes, or any questions..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={inputBaseClass}
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 bg-[#352923] px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#FAF7F3] transition-colors duration-200 hover:bg-[#24201E]"
        >
          <MessageCircle className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
          <span>Continue to WhatsApp Enquiry</span>
        </button>

        {/* Hidden programmatic link to trigger WhatsApp without window.open */}
        <a
          ref={hiddenTriggerRef}
          href={preparedWhatsAppUrl ?? '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        >
          Open WhatsApp
        </a>

        {/* Honest redirect state notice */}
        {preparedWhatsAppUrl && (
          <div
            role="status"
            aria-live="polite"
            className="space-y-3 border border-[#C6A477] bg-[#FAF7F3] p-5"
          >
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#8A6A42]">
              Redirecting to WhatsApp
            </p>
            <p className="text-sm leading-relaxed text-[#352923]">
              Your enquiry message has been formatted with your event details. Please
              send the pre-filled message in WhatsApp so Gousia Makeovers receives your
              request directly.
            </p>
            <a
              href={preparedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#352923] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#24201E] transition-colors hover:bg-[#E8D8CA]/50"
            >
              <span>Open WhatsApp Chat</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
