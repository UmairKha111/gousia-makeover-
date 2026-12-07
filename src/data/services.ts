export interface MakeupService {
  id: string;
  name: string;
  category: 'Bridal & Wedding' | 'Occasion & Party' | 'Hair & Saree';
  shortDescription: string;
  /**
   * Editorial preview image.
   * Replace with Gousia's actual service photograph path when ready.
   */
  image?: string;
  placeholderLabel: string;
  price?: string; // Optional: populate with actual pricing when ready
  featured?: boolean;
}

export const makeupServices: MakeupService[] = [
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'Bridal & Wedding',
    shortDescription:
      'Bespoke wedding-day artistry crafted for long-lasting radiance, balanced definition, and timeless bridal photography.',
    image: '/src/assets/images/Elegant Indian Wedding Portrait.png',
    placeholderLabel: 'Bridal Makeup Showcase',
    featured: true,
  },
  {
    id: 'engagement-makeup',
    name: 'Engagement Makeup',
    category: 'Bridal & Wedding',
    shortDescription:
      'Soft, luminous glamour tailored to your engagement ensemble, ring ceremony lighting, and close-up portraits.',
    image: '/src/assets/images/Radiant Indian Wedding Portrait.png',
    placeholderLabel: 'Engagement Makeup Showcase',
    featured: true,
  },
  {
    id: 'pellikuthuru-makeup',
    name: 'Pellikuthuru Makeup',
    category: 'Bridal & Wedding',
    shortDescription:
      'Warm, traditional Telugu pre-wedding styling celebrating heritage jewellery, floral hair, and natural bridal glow.',
    image: '/src/assets/images/Elegant Indian Bridal Portrait (2).png',
    placeholderLabel: 'Pellikuthuru Makeup Showcase',
    featured: true,
  },
  {
    id: 'haldi-makeup',
    name: 'Haldi Makeup',
    category: 'Bridal & Wedding',
    shortDescription:
      'Fresh, daylight-friendly, sweat-resistant skin finishes and floral hairstyling designed for outdoor Haldi rituals.',
    image: '/src/assets/images/Festive Blue and Gold Celebration Portrait.png',
    placeholderLabel: 'Haldi Makeup Showcase',
    featured: true,
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    category: 'Occasion & Party',
    shortDescription:
      'Tailored occasion beauty for Birthday makeups, Srimantham makeup, bridesmaids, groom maids, and family celebrations.',
    image: '/src/assets/images/Serene Indian Bridal Portrait (1).png',
    placeholderLabel: 'Party Makeup · Birthday, Srimantham, Bridesmaids & Groom Maids',
    featured: true,
  },
  {
    id: 'basic-makeup',
    name: 'Basic Makeup',
    category: 'Occasion & Party',
    shortDescription:
      'Clean, natural, lightweight makeup enhancing everyday features with soft skin prep, subtle eye definition, and lip tint.',
    image: '/src/assets/images/Elegant Pink Lehenga Portrait Against Teal.png',
    placeholderLabel: 'Basic Makeup Showcase',
    featured: true,
  },
  {
    id: 'saree-box-folding',
    name: 'Saree Box Folding',
    category: 'Hair & Saree',
    shortDescription:
      'Pre-pleated, crisp saree box folding prepared neatly so sarees drape effortlessly in minutes during wedding travel and ceremonies.',
    image: '/src/assets/images/Elegant Aqua Saree Portrait.png',
    placeholderLabel: 'Saree Box Folding Service',
  },
  {
    id: 'only-hair-and-saree',
    name: 'Only Hair & Saree',
    category: 'Hair & Saree',
    shortDescription:
      'Standalone professional hairstyling—braids, buns, waves, floral pinning—and silhouette-flattering saree draping without makeup.',
    image: '/src/assets/images/Elegant South Asian Bridal Braid.png',
    placeholderLabel: 'Only Hair & Saree Draping Service',
  },
];
