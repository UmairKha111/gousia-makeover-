export const portfolioCategories = [
  'All',
  'Bridal Transformations',
  'Traditional Bridal Looks',
  'Engagement Looks',
  'Reception Looks',
  'Party Makeup',
  'HD Makeup',
  'Hairstyling',
  'Special Occasion Looks',
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  aspectClass: 'aspect-[3/4]' | 'aspect-[4/5]' | 'aspect-square' | 'aspect-[4/3]';
  featured?: boolean;
  /**
   * Editorial preview image.
   * Replace with Gousia's real photograph path (e.g., '/assets/images/portfolio/bridal-01.jpg').
   */
  image?: string;
  placeholderNote: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'look-01',
    title: 'Timeless Ivory & Gold Bridal Look',
    category: 'Bridal Transformations',
    description: 'Luminous skin finish paired with classic kohl-defined eyes and rosewood bridal lip.',
    aspectClass: 'aspect-[3/4]',
    featured: true,
    image: '/src/assets/images/Elegant Gold Lehenga Portrait.png',
    placeholderNote: 'Preview Image 01 · Replace with Bridal Transformation Photo',
  },
  {
    id: 'look-02',
    title: 'Heritage Traditional Bridal Look',
    category: 'Traditional Bridal Looks',
    description: 'Cultural bridal styling balanced with gold-toned warmth and classic red bridal lip.',
    aspectClass: 'aspect-[4/5]',
    featured: true,
    image: '/src/assets/images/Radiant Saree Portrait in a Banquet Room.png',
    placeholderNote: 'Preview Image 02 · Replace with Traditional Bridal Photo',
  },
  {
    id: 'look-03',
    title: 'Soft Pastel Engagement Glamour',
    category: 'Engagement Looks',
    description: 'Dewy complexion, rosewood tones, and soft floral waves for ring-ceremony portraits.',
    aspectClass: 'aspect-[4/3]',
    featured: true,
    image: '/src/assets/images/Serene South Indian Bridal Portrait.png',
    placeholderNote: 'Preview Image 03 · Replace with Engagement Look Photo',
  },
  {
    id: 'look-04',
    title: 'Evening Reception Sculpt & Glow',
    category: 'Reception Looks',
    description: 'Editorial smokey definition and sleek low bun hairstyling designed for evening flash.',
    aspectClass: 'aspect-[3/4]',
    featured: true,
    image: '/src/assets/images/Radiant Indian Wedding Portrait.png',
    placeholderNote: 'Preview Image 04 · Replace with Reception Look Photo',
  },
  {
    id: 'look-05',
    title: 'Radiant Sangeet & Party Glam',
    category: 'Party Makeup',
    description: 'Fresh, breathable glam tailored for wedding guests and celebratory evenings.',
    aspectClass: 'aspect-square',
    featured: true,
    image: '/src/assets/images/Royal Blue Bridal Portrait.png',
    placeholderNote: 'Preview Image 05 · Replace with Party Makeup Photo',
  },
  {
    id: 'look-06',
    title: 'Seamless HD Complexion Study',
    category: 'HD Makeup',
    description: 'Weightless high-definition base engineered for close-up bridal photography.',
    aspectClass: 'aspect-[4/5]',
    featured: true,
    image: '/src/assets/images/Glamorous Sequined Portrait with Chandelier Earrings.png',
    placeholderNote: 'Preview Image 06 · Replace with HD Makeup Photo',
  },
  {
    id: 'look-07',
    title: 'Textured Floral Bridal Updo',
    category: 'Hairstyling',
    description: 'Structured bridal hairstyling accented with fresh jasmine and pearl pins.',
    aspectClass: 'aspect-[3/4]',
    image: '/src/assets/images/Traditional Saree Back Portrait.png',
    placeholderNote: 'Preview Image 07 · Replace with Hairstyling Photo',
  },
  {
    id: 'look-08',
    title: 'Graceful Festive & Occasion Look',
    category: 'Special Occasion Looks',
    description: 'Refined, understated beauty tailored for milestone family celebrations.',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/Elegant Purple and Mint Saree Portrait.png',
    placeholderNote: 'Preview Image 08 · Replace with Special Occasion Photo',
  },
];
