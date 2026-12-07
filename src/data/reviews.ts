export interface ClientReview {
  id: string;
  clientName: string;
  reviewText: string;
  service: string;
  clientImage?: string;
  rating?: number;
  date?: string;
}

/**
 * Genuine Client Reviews
 * Add verified client testimonials below as they are collected.
 * Example entry:
 * {
 *   id: 'review-1',
 *   clientName: 'Bride Name',
 *   reviewText: 'Genuine feedback quote...',
 *   service: 'Bridal Makeup',
 *   rating: 5,
 *   date: 'November 2026',
 * }
 */
export const clientReviews: ClientReview[] = [];
