export interface MakeupPackage {
  id: string;
  name: string;
  tierLabel: string;
  description: string;
  price?: string; // Editable placeholder: add verified pricing when ready
  priceNote: string;
  looksOrEvents: string;
  inclusions: string[];
  additionalDetails: string;
  featured?: boolean;
}

/**
 * Editable Makeup Packages Catalogue
 * Update `price`, `looksOrEvents`, and `inclusions` directly in this file
 * whenever package pricing and offerings are finalized.
 */
export const makeupPackages: MakeupPackage[] = [
  {
    id: 'signature-bridal-package',
    name: 'Signature Bridal Package',
    tierLabel: 'Wedding Day Experience',
    description:
      'A complete bridal makeup, hairstyling, and saree draping experience tailored around your wedding attire, jewellery, and ceremony lighting.',
    priceNote: 'Custom quote shared upon consultation',
    looksOrEvents: '1 Bridal Look · Main Wedding Ceremony',
    inclusions: [
      'Skin preparation and customized bridal makeup',
      'Professional bridal hairstyling & floral pinning',
      'Saree or bridal dupatta draping',
      'Lashes and finishing touch coordination',
    ],
    additionalDetails:
      'Available in Vijayawada and for travel across Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam, and Gudivada.',
    featured: true,
  },
  {
    id: 'bridal-celebration-suite',
    name: 'Bridal Multi-Event Package',
    tierLabel: 'Pellikuthuru, Haldi, Engagement & Wedding',
    description:
      'Cohesive multi-ceremony styling crafted so each wedding celebration features a distinct, flattering look.',
    priceNote: 'Custom quote shared upon consultation',
    looksOrEvents: 'Multiple Looks · Ceremony Count Customizable',
    inclusions: [
      'Curated looks across Pellikuthuru, Haldi & Bridal',
      'Coordinated hairstyling variations for each outfit',
      'Saree draping & saree box folding coordination',
      'Timeline planning aligned with your ceremony schedule',
    ],
    additionalDetails:
      'Ideal for brides booking Pellikuthuru, Haldi, Engagement, and Wedding together. Event count is customized to your itinerary.',
    featured: true,
  },
  {
    id: 'engagement-party-package',
    name: 'Engagement & Party Package',
    tierLabel: 'Ceremony & Special Occasions',
    description:
      'Dedicated artistry for engagements, birthday makeups, Srimantham ceremonies, bridesmaids, and groom maids.',
    priceNote: 'Custom quote shared upon consultation',
    looksOrEvents: '1 Complete Look · Single Event or Group',
    inclusions: [
      'Customized natural, basic, or party makeup finish',
      'Bespoke hairstyling suited to saree, lehenga, or gown',
      'Crisp saree draping and dupatta pinning',
      'Coordinated scheduling for bridesmaids & groom maids',
    ],
    additionalDetails:
      'Can be booked individually for Srimantham or birthdays, or as a group alongside bridal ceremonies.',
    featured: true,
  },
  {
    id: 'hair-saree-box-folding-package',
    name: 'Only Hair, Saree & Box Folding',
    tierLabel: 'Standalone Styling & Preparation',
    description:
      'Focused hairstyling, crisp saree draping, and pre-pleated saree box folding without full makeup application.',
    priceNote: 'Custom quote shared upon consultation',
    looksOrEvents: 'Per Saree / Per Styling Session',
    inclusions: [
      'Standalone bridal or occasion hairstyling',
      'Precision saree draping tailored to your silhouette',
      'Pre-pleated saree box folding for easy travel',
      'Optional add-on for family & wedding guests',
    ],
    additionalDetails:
      'Ideal for brides preparing multiple ceremony sarees ahead of travel or guests seeking hair and draping only.',
  },
  {
    id: 'destination-travel-package',
    name: 'Travel & Outstation Package',
    tierLabel: 'AP & Telangana Travel Bookings',
    description:
      'On-location bridal and family makeup services across Guntur, Ongole, Eluru, Hyderabad, Vuyyuru, Khammam, Ibrahimpatnam, and Gudivada.',
    priceNote: 'Custom quote shared upon consultation',
    looksOrEvents: 'Outstation Ceremony Itinerary',
    inclusions: [
      'On-location bridal, Pellikuthuru, Haldi & party looks',
      'Optional group styling for bridesmaids & groom maids',
      'Saree draping and pre-event saree box folding',
      'Transparent travel scheduling from Vijayawada',
    ],
    additionalDetails:
      'Travel logistics across Andhra Pradesh and Telangana destinations are coordinated clearly during your WhatsApp consultation.',
  },
];
