/**
 * Category-specific fallback images used when a product image fails to load.
 * Each URL is a verified Unsplash photo that accurately represents the category.
 *
 * The universal last-resort is an inline SVG skeleton — it NEVER shows a
 * Polaroid camera or any unrelated stock photo.
 */

/** Inline SVG placeholder — renders a clean grey shopping-bag skeleton.
 *  Being a data URI it can never 404, so it terminates the onError chain. */
export const SVG_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E" +
  "%3Crect width='600' height='600' fill='%23f3f4f6'/%3E" +
  "%3Crect x='210' y='210' width='180' height='200' rx='14' fill='%23e5e7eb'/%3E" +
  "%3Cpath d='M265 210 Q265 172 300 172 Q335 172 335 210' fill='none' stroke='%23d1d5db' stroke-width='16' stroke-linecap='round'/%3E" +
  "%3C/svg%3E";

export const CATEGORY_FALLBACKS: Record<string, string> = {
  // ── Technology ────────────────────────────────────────────────────────────
  smartphones:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
  headphones:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
  smartwatches:
    'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
  tech:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',

  // ── Women ─────────────────────────────────────────────────────────────────
  makeup:
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80',
  bags:
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
  women:
    'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80',

  // ── Watches ───────────────────────────────────────────────────────────────
  rolex:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
  patek:
    'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',
  casio:
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80',
  watches:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',

  // ── Servants ──────────────────────────────────────────────────────────────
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

  // ── Antiques ──────────────────────────────────────────────────────────────
  antiques:
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',

  // ── Clothes (mandated URL) ─────────────────────────────────────────────────
  clothes:
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80',

  // ── Grocery (mandated URL) ─────────────────────────────────────────────────
  grocery:
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',

  // ── Wine / Beverages (mandated URL) ───────────────────────────────────────
  wine:
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',

  // ── Servant Tools (mandated URL) ──────────────────────────────────────────
  'servant-tools':
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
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
  // Universal last-resort: inline SVG skeleton — never a Polaroid camera.
  return SVG_PLACEHOLDER;
}
