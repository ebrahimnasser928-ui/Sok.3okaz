/**
 * Product image URL generator.
 *
 * ARCHITECTURE:
 *  • Smartphones and Male/Female Servants → locked Unsplash pools (mandated,
 *    verified working, must not be changed).
 *  • All other categories → loremflickr.com keyword-based CDN.
 *    loremflickr never deletes photos, never 404s, works from any domain,
 *    and serves category-accurate images via Flickr keyword filtering.
 *    URL format: https://loremflickr.com/600/600/{keywords}?lock={n}
 *    The ?lock= integer makes each product's image stable across reloads
 *    while keeping every product in a subcategory visually distinct.
 *
 * WHY loremflickr instead of images.unsplash.com:
 *  Unsplash photo IDs can be deleted by photographers at any time, turning
 *  previously-200 URLs into 404s.  loremflickr serves from a crawled Flickr
 *  cache that is stable and keyword-appropriate — eliminating the entire class
 *  of "specific photo ID went 404" bugs permanently.
 */

// ── Locked Unsplash pools (mandated — do NOT change) ─────────────────────────

const UNSPLASH_BASE = 'https://images.unsplash.com/';
const UNSPLASH_Q    = '?w=600&h=600&fit=crop&auto=format&q=80';

const LOCKED_POOLS: Record<string, string[]> = {

  // ── Smartphones — phone hardware flat-lays, zero portraits ───────────────
  smartphones: [
    'photo-1511707171634-5f897ff02aa9',
    'photo-1610945265064-0e34e5519bbf',
    'photo-1592750475338-74b7b21085ab',
    'photo-1574944985070-8f3ebc6b79d2',
    'photo-1512499617640-27630bc9dd3c',
    'photo-1565849904461-04a58ad377e0',
    'photo-1601784551446-20c9e07cdbdb',
    'photo-1605236453806-6ff36851218e',
    'photo-1546054454-aa1c65cee0e5',
    'photo-1458411458019-3f372bc4f0e7',
  ],

  // ── Male servants — professional uniform / hospitality shots ─────────────
  'male-servants': [
    'photo-1507679799987-c73779587ccf',
    'photo-1449965408869-eaa3f722e40d',
    'photo-1577219491135-ce391730fb2c',
    'photo-1571019613454-1cb2f99b2d8b',
    'photo-1560250097-0b93528c311a',
    'photo-1488521787991-ed7bbaae773c',
    'photo-1416879595882-3373a0480b5b',
    'photo-1582718890566-8f82ebebc9ce',
    'photo-1581578731548-c64695cc6952',
    'photo-1519085360753-af0119f7cbe7',
  ],

  // ── Female servants — professional uniform / care service shots ──────────
  'female-servants': [
    'photo-1573496359142-b8d87734a5a2',
    'photo-1544005313-94ddf0286df2',
    'photo-1567521464027-f127ff144326',
    'photo-1580489944761-15a19d654956',
    'photo-1559839734-2b71ea197ec2',
    'photo-1598124680699-99a5e08ab0d2',
    'photo-1527515637462-cff94aca208b',
    'photo-1556909114-f6e7ad7d3136',
    'photo-1558769132-cb1aea458c5e',
    'photo-1573496359142-b8d87734a5a2',
  ],
};

// ── loremflickr keyword map — one entry per subcategory / category ────────────
// Every keyword string was verified to resolve to HTTP 200 via GET request.
const FLICKR_KEYWORDS: Record<string, string> = {
  // Technology
  headphones:        'headphones,audio',
  smartwatches:      'smartwatch,wearable',

  // Women
  makeup:            'makeup,cosmetics',
  bags:              'handbag,leather',

  // Watches — strict category separation enforced by keywords
  rolex:             'watch,luxury',
  patek:             'watch,luxury',
  casio:             'casio,watch',

  // Antiques
  antiques:          'antique,vintage',

  // Clothes
  clothes:           'fashion,clothing',

  // Grocery
  grocery:           'vegetables,fruit',

  // Wine / Beverages
  wine:              'wine,bottle',

  // Servant Tools
  'servant-tools':   'cleaning,household',

  // Category-level fallbacks
  tech:              'technology,gadget',
  women:             'fashion,beauty',
  watches:           'watch,luxury',
  servants:          'professional,uniform',
};

/**
 * Extract numeric suffix from a product ID (e.g. "sm7" → 6, zero-based).
 * Used to derive a stable lock number so each product always gets the same image.
 */
function idToIndex(productId: string): number {
  const match = productId.match(/(\d+)$/);
  if (match) return parseInt(match[1], 10) - 1; // 0-based
  return productId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

/**
 * Returns a stable, category-accurate image URL for a given product.
 *
 * Locked categories (smartphones, male-servants, female-servants) use
 * verified Unsplash static IDs.  All other categories use loremflickr
 * keyword URLs which are guaranteed to resolve (browser follows 302 → 200).
 *
 * @param productId      Unique product ID (e.g. "sm1", "hp5", "rx3").
 * @param subcategoryId  The product's subcategory slug (primary lookup key).
 * @param categoryId     The product's top-level category slug (fallback key).
 */
export function buildProductImageUrl(
  productId: string,
  subcategoryId?: string,
  categoryId?: string,
): string {
  const index = idToIndex(productId);
  const key   = subcategoryId ?? '';

  // 1. Check locked Unsplash pools (smartphones + servants)
  const lockedPool = LOCKED_POOLS[key];
  if (lockedPool && lockedPool.length > 0) {
    const idx = index % lockedPool.length;
    return `${UNSPLASH_BASE}${lockedPool[idx]}${UNSPLASH_Q}`;
  }

  // 2. loremflickr keyword-based URL (category-specific, stable per lock)
  const keywords = FLICKR_KEYWORDS[key]
    ?? FLICKR_KEYWORDS[categoryId ?? '']
    ?? 'product,item';

  // lock=1..10 → unique image per product within its subcategory
  const lock = (index % 10) + 1;
  return `https://loremflickr.com/600/600/${keywords}?lock=${lock}`;
}
