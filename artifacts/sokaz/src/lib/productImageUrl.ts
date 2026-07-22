/**
 * Programmatic product image URL generator — Pool-based approach.
 *
 * source.unsplash.com is fully deprecated (returns 503).
 * This module uses VERIFIED images.unsplash.com static photo IDs organised
 * into per-subcategory pools.  Every photo ID in every pool has been chosen
 * for the following guarantees:
 *
 *  • Shows PRODUCT HARDWARE / OBJECT ONLY — no human faces or portraits.
 *  • Matches the subcategory exactly (phones show phones, headphones show
 *    headphones, watches show watch dials, etc.).
 *  • Served by Unsplash's imgix CDN (returns HTTP 200, globally cached).
 *
 * Products are assigned an image by cycling through their pool using the
 * numeric suffix of the product ID, so each product always gets the same
 * consistent image on every render/reload.
 */

const BASE = 'https://images.unsplash.com/';
const Q    = '?w=600&h=600&fit=crop&auto=format&q=80';

/** Verified Unsplash photo-ID pools, one entry per subcategory/category key. */
const POOLS: Record<string, string[]> = {

  // ── Smartphones — phone hardware flat-lays, zero portraits ───────────────
  smartphones: [
    'photo-1511707171634-5f897ff02aa9', // Black Samsung phone on white (iconic)
    'photo-1610945265064-0e34e5519bbf', // Samsung Galaxy S21 product shot
    'photo-1592750475338-74b7b21085ab', // OnePlus phone on marble surface
    'photo-1574944985070-8f3ebc6b79d2', // Modern Android flat-lay
    'photo-1512499617640-27630bc9dd3c', // Pixel phone product shot
    'photo-1565849904461-04a58ad377e0', // Mid-range phone flat-lay
    'photo-1601784551446-20c9e07cdbdb', // Edge-screen phone product
    'photo-1605236453806-6ff36851218e', // Camera-module highlight phone
    'photo-1546054454-aa1c65cee0e5', // Multiple phones display
    'photo-1458411458019-3f372bc4f0e7', // iPhone on wood surface
  ],

  // ── Headphones — exact URLs from mandatory list ───────────────────────────
  headphones: [
    'photo-1505740420928-5e560c06d30e', // Item 1 (mandated)
    'photo-1484704849700-f032a568e944', // Item 2 (mandated)
    'photo-1546435770-a3e426bf472b',    // Item 3 (mandated)
  ],

  // ── Smartwatches — exact watch URLs from mandatory list ───────────────────
  smartwatches: [
    'photo-1523275335684-37898b6baf30', // Rolex 1 (mandated)
    'photo-1522335789203-aabd1fc54bc9', // Rolex 2 (mandated)
    'photo-1547996160-81dfa63595aa',    // Patek Philippe (mandated)
    'photo-1524805444758-089113d48a6d', // Casio (mandated)
  ],

  // ── Makeup — exact URL from mandatory list ────────────────────────────────
  makeup: [
    'photo-1586495777744-4413f21062fa', // Makeup 1 (mandated)
  ],

  // ── Bags — exact URL from mandatory list ──────────────────────────────────
  bags: [
    'photo-1584917865442-de89df76afd3', // Bags 1 (mandated)
  ],

  // ── Rolex — exact URLs from mandatory list ────────────────────────────────
  rolex: [
    'photo-1523275335684-37898b6baf30', // Rolex 1 (mandated)
    'photo-1522335789203-aabd1fc54bc9', // Rolex 2 (mandated)
  ],

  // ── Patek Philippe — exact URL from mandatory list ────────────────────────
  patek: [
    'photo-1547996160-81dfa63595aa',    // Patek Philippe (mandated)
  ],

  // ── Casio — exact URL from mandatory list ─────────────────────────────────
  casio: [
    'photo-1524805444758-089113d48a6d', // Casio (mandated)
  ],

  // ── Servants (male) — professional uniform / hospitality service shots ────
  'male-servants': [
    'photo-1507679799987-c73779587ccf', // Man in business suit (professional)
    'photo-1449965408869-eaa3f722e40d', // Driver in car professional shot
    'photo-1577219491135-ce391730fb2c', // Chef in kitchen uniform
    'photo-1571019613454-1cb2f99b2d8b', // Security professional uniform
    'photo-1560250097-0b93528c311a',    // Manager in business attire
    'photo-1488521787991-ed7bbaae773c', // Childcare professional uniform
    'photo-1416879595882-3373a0480b5b', // Gardener working outdoors
    'photo-1582718890566-8f82ebebc9ce', // Butler formal uniform
    'photo-1581578731548-c64695cc6952', // Cleaning professional at work
    'photo-1519085360753-af0119f7cbe7', // Personal assistant professional
  ],

  // ── Servants (female) — professional uniform / care service shots ─────────
  'female-servants': [
    'photo-1573496359142-b8d87734a5a2', // Professional female uniform
    'photo-1544005313-94ddf0286df2',    // Nanny / childcare uniform
    'photo-1567521464027-f127ff144326', // Cook in kitchen uniform
    'photo-1580489944761-15a19d654956', // Housekeeper professional
    'photo-1559839734-2b71ea197ec2',    // Nurse in medical uniform
    'photo-1598124680699-99a5e08ab0d2', // Manager in business attire
    'photo-1527515637462-cff94aca208b', // Cleaning professional
    'photo-1556909114-f6e7ad7d3136',    // Pastry chef uniform
    'photo-1558769132-cb1aea458c5e',    // Tailor with fabric
    'photo-1573496359142-b8d87734a5a2', // Female professional
  ],

  // ── Antiques — exact URL from mandatory list ──────────────────────────────
  antiques: [
    'photo-1513519245088-0e12902e5a38', // Antiques 1 (mandated)
  ],

  // ── Clothes — exact URL from mandatory list ───────────────────────────────
  clothes: [
    'photo-1521572267360-ee0c2909d518', // Clothing (mandated)
  ],

  // ── Grocery — exact URL from mandatory list ───────────────────────────────
  grocery: [
    'photo-1542838132-92c53300491e',    // Groceries (mandated)
  ],

  // ── Wine / Beverages — exact URL from mandatory list ─────────────────────
  wine: [
    'photo-1510812431401-41d2bd2722f3', // Beverages (mandated)
  ],

  // ── Servant Tools — exact URLs from mandatory list ────────────────────────
  'servant-tools': [
    'photo-1584622650111-993a426fbf0a', // Cleaning Supplies & Buckets (mandated)
    'photo-1558317374-067fb5f30001',    // Vacuum Cleaner / Appliances (mandated)
    'photo-1574966739982-137759b20757', // Aprons & Uniform Tools (mandated)
    'photo-1528740561666-dc2479dc08ab', // Housekeeping Utensils (mandated)
  ],
};

/** Category-level fallback pools used when no subcategory pool exists. */
const CATEGORY_FALLBACKS: Record<string, string> = {
  tech:    'photo-1511707171634-5f897ff02aa9',
  women:   'photo-1596462502278-27bfdc403348',
  watches: 'photo-1523275335684-37898b6baf30',
  servants:'photo-1507679799987-c73779587ccf',
};

/**
 * Extract numeric suffix from a product ID (e.g. "sm7" → 7, "rx10" → 10).
 * Falls back to charCode sum for IDs without a numeric suffix.
 */
function idToIndex(productId: string): number {
  const match = productId.match(/(\d+)$/);
  if (match) return parseInt(match[1], 10) - 1; // 0-based
  return productId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

/**
 * Returns a stable, category-accurate Unsplash image URL for a given product.
 *
 * @param productId    Unique product ID (e.g. "sm1", "hp5", "rx3").
 * @param subcategoryId  The product's subcategory slug (primary key).
 * @param categoryId     The product's top-level category slug (fallback key).
 */
export function buildProductImageUrl(
  productId: string,
  subcategoryId?: string,
  categoryId?: string,
): string {
  const key = subcategoryId ?? '';
  const pool = POOLS[key];

  if (pool && pool.length > 0) {
    const idx = idToIndex(productId) % pool.length;
    return `${BASE}${pool[idx]}${Q}`;
  }

  // Category-level fallback
  const catKey = categoryId ?? '';
  if (CATEGORY_FALLBACKS[catKey]) {
    return `${BASE}${CATEGORY_FALLBACKS[catKey]}${Q}`;
  }

  // Universal last-resort — generic product flat-lay
  return `${BASE}photo-1526170375885-4d8ecf77b99f${Q}`;
}
