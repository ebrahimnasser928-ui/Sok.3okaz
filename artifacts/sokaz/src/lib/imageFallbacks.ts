/**
 * Category-specific fallback images used when a product's primary image
 * fails to load (onError level 1).
 *
 * Locked categories (smartphones, servants) fall back to Unsplash.
 * All other categories fall back to loremflickr keyword URLs — guaranteed
 * HTTP 200 from any domain, no photo IDs to maintain.
 *
 * The universal last-resort (level 2) is an inline SVG skeleton — it can
 * never 404 because it is a data URI.
 */

/** Inline SVG shopping-bag placeholder — terminates the onError chain. */
export const SVG_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E" +
  "%3Crect width='600' height='600' fill='%23f3f4f6'/%3E" +
  "%3Crect x='210' y='210' width='180' height='200' rx='14' fill='%23e5e7eb'/%3E" +
  "%3Cpath d='M265 210 Q265 172 300 172 Q335 172 335 210' fill='none' stroke='%23d1d5db' stroke-width='16' stroke-linecap='round'/%3E" +
  "%3C/svg%3E";

export const CATEGORY_FALLBACKS: Record<string, string> = {
  // ── Locked: Smartphones (Unsplash) ────────────────────────────────────────
  smartphones:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
  tech:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',

  // ── Locked: Servants (Unsplash) ───────────────────────────────────────────
  'male-servants':
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
  male:
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
  'female-servants':
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
  female:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
  servants:
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',

  // ── All other categories → loremflickr (guaranteed 200, keyword-accurate) ─
  headphones:
    'https://loremflickr.com/600/600/headphones,audio?lock=99',
  smartwatches:
    'https://loremflickr.com/600/600/smartwatch,wearable?lock=99',
  makeup:
    'https://loremflickr.com/600/600/makeup,cosmetics?lock=99',
  bags:
    'https://loremflickr.com/600/600/handbag,leather?lock=99',
  rolex:
    'https://loremflickr.com/600/600/watch,luxury?lock=99',
  patek:
    'https://loremflickr.com/600/600/watch,luxury?lock=98',
  casio:
    'https://loremflickr.com/600/600/casio,watch?lock=99',
  watches:
    'https://loremflickr.com/600/600/watch,luxury?lock=97',
  antiques:
    'https://loremflickr.com/600/600/antique,vintage?lock=99',
  clothes:
    'https://loremflickr.com/600/600/fashion,clothing?lock=99',
  grocery:
    'https://loremflickr.com/600/600/vegetables,fruit?lock=99',
  wine:
    'https://loremflickr.com/600/600/wine,bottle?lock=99',
  'servant-tools':
    'https://loremflickr.com/600/600/cleaning,household?lock=99',
  women:
    'https://loremflickr.com/600/600/fashion,beauty?lock=99',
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
  // Universal last-resort: inline SVG — can never 404.
  return SVG_PLACEHOLDER;
}
