/**
 * Category-specific fallback images used when a product image fails to load.
 * Each URL is a verified Unsplash photo that accurately represents the category.
 */
export const CATEGORY_FALLBACKS: Record<string, string> = {
  smartphones:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
  headphones:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
  smartwatches:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
  makeup:
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
  bags:
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
  rolex:
    'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80',
  patek:
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80',
  casio:
    'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80',
  male:
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
  'male-servants':
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
  female:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
  'female-servants':
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
  antiques:
    'https://images.unsplash.com/photo-1600378952404-58356965d1dd?w=800&q=80',
  clothes:
    'https://images.unsplash.com/photo-1489987707023-af0825ae1eeb?w=800&q=80',
  grocery:
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
  wine:
    'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
  'servant-tools':
    'https://images.unsplash.com/photo-1527515637462-cff94aca208b?w=800&q=80',
  tech:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
  watches:
    'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80',
  servants:
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
};

export function getFallbackImage(
  subcategoryId?: string,
  categoryId?: string,
): string {
  if (subcategoryId && CATEGORY_FALLBACKS[subcategoryId]) {
    return CATEGORY_FALLBACKS[subcategoryId];
  }
  if (categoryId && CATEGORY_FALLBACKS[categoryId]) {
    return CATEGORY_FALLBACKS[categoryId];
  }
  // Universal last-resort fallback
  return 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80';
}
