/**
 * Programmatic product image URL generator — Pool-based approach.
 *
 * source.unsplash.com is fully deprecated (returns 503).
 * This module uses VERIFIED images.unsplash.com static photo IDs organised
 * into per-subcategory pools with STRICT category separation enforced:
 *
 *  • SMARTWATCHES: digital screens / fitness bands / Apple-style wearables ONLY.
 *    Analog dials, leather straps, and luxury mechanical watches are PROHIBITED.
 *
 *  • ROLEX / PATEK / CASIO: analog, mechanical, luxury timepieces ONLY.
 *    Digital screens and Apple-style smartwatch faces are PROHIBITED.
 *
 *  • All other categories use curated pools so every product gets a
 *    visually distinct image (no duplicate photos within a subcategory).
 *
 *  • Every generated URL has &sig={productId} appended so the URL string
 *    is 100% unique per product even when pool cycling repeats a photo ID.
 *
 *  • Smartphones and Servants (male / female) are locked — do not modify.
 */

const BASE = 'https://images.unsplash.com/';
const Q    = '?w=600&h=600&fit=crop&auto=format&q=80';

/** Verified Unsplash photo-ID pools, one entry per subcategory/category key. */
const POOLS: Record<string, string[]> = {

  // ── Smartphones — LOCKED. Phone hardware flat-lays, zero portraits ─────────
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

  // ── Headphones — over-ear / TWS / studio product shots (mandated IDs first) ─
  headphones: [
    'photo-1505740420928-5e560c06d30e', // mandated Item 1 — classic over-ear on white
    'photo-1484704849700-f032a568e944', // mandated Item 2 — premium headphones
    'photo-1546435770-a3e426bf472b',    // mandated Item 3 — Bose-style ANC
    'photo-1583394838336-acd977736f90', // JBL-style TWS buds on surface
    'photo-1545127398-14699f92334b',    // Marshall-style retro headphones
    'photo-1524678606370-a47ad25cb82a', // luxury over-ear headset
    'photo-1590658268037-6bf12165a8df', // TWS earbuds in charging case
    'photo-1508193638397-1c4234db14d8', // studio monitor headphones
  ],

  // ── Smartwatches — DIGITAL / SCREEN-BASED ONLY. NO analog dials. ──────────
  smartwatches: [
    'photo-1579586337278-3befd40fd17a', // round digital smartwatch product shot
    'photo-1551816230-ef5deaed4a26',    // Apple Watch face on table
    'photo-1617625802912-cde586faf749', // slim smartwatch AMOLED face
    'photo-1508685096489-7aacd43bd3b1', // health-sensor fitness smartwatch
    'photo-1622017911841-393419c85f79', // round minimal digital smartwatch
    'photo-1616348436168-de43ad0db179', // fitness tracker wearable
    'photo-1434494878577-86c23bcb06b9', // rugged sport GPS smartwatch
    'photo-1575311373937-040b8e1fd5b6', // GPS running watch with screen
  ],

  // ── Makeup — cosmetics flat-lay / product studio shots (mandated ID first) ──
  makeup: [
    'photo-1586495777744-4413f21062fa', // mandated Makeup 1
    'photo-1596462502278-27bfdc403348', // luxury cosmetics flat-lay
    'photo-1522335155562-b9e38e6d1945', // makeup brushes and palette
    'photo-1571781926291-c477ebfd024b', // lipstick tubes arranged
    'photo-1512207736890-6ffed8a84e8d', // open eyeshadow palette colors
    'photo-1631214524020-3c69171ec1f1', // eyeshadow palette luxury close-up
    'photo-1599305090598-fe179d501227', // rose-gold makeup kit
    'photo-1567721913486-6585f069b332', // brow and contour products
  ],

  // ── Bags — luxury handbag product shots (mandated ID first, NO people) ──────
  bags: [
    'photo-1584917865442-de89df76afd3', // mandated Bags 1 — Chanel quilted flap
    'photo-1548036328-c9fa89d128fa',    // LV monogram tote
    'photo-1566150905458-1bf1fc113f0d', // cross-hatch leather bag
    'photo-1590874103328-eac38a683ce7', // structured cannage handbag
    'photo-1553062407-98eeb64c6a62',    // soft pillow leather shoulder bag
    'photo-1575032617751-6ddec2089882', // saffiano tote with logo
    'photo-1559563458-527698bf5295',    // colorful structured shoulder bag
    'photo-1566174053879-31528523f8ae', // studded leather evening bag
  ],

  // ── Rolex — ANALOG / MECHANICAL luxury watches ONLY. No digital screens. ───
  rolex: [
    'photo-1523275335684-37898b6baf30', // mandated Rolex 1 — watch on wooden surface
    'photo-1522335789203-aabd1fc54bc9', // mandated Rolex 2 — elegant case side view
  ],

  // ── Patek Philippe — ANALOG / MECHANICAL fine watches ONLY. ─────────────────
  patek: [
    'photo-1547996160-81dfa63595aa',    // mandated Patek — white dial expedition watch
  ],

  // ── Casio — ANALOG / SPORT watches ONLY. No Apple-style smartwatch screens. ─
  casio: [
    'photo-1524805444758-089113d48a6d', // mandated Casio — fine watch product shot
  ],

  // ── Servants (male) — LOCKED. Professional uniform / hospitality shots ──────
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

  // ── Servants (female) — LOCKED. Professional uniform / care service shots ───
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

  // ── Antiques — mandated ID first, then museum / collector piece variety ──────
  antiques: [
    'photo-1513519245088-0e12902e5a38', // mandated Antiques 1
    'photo-1558618666-fcd25c85cd64',    // Persian rug antique
    'photo-1579783902614-a3fb3927b6a5', // classical oil painting in frame
    'photo-1563861826100-9cb868fdbe1c', // ornate vintage clock
    'photo-1533090481720-856c6e3c1fdc', // hand-engraved copper vessels
  ],

  // ── Clothes — mandated ID first, then garment flat-lay / hanging variety ─────
  clothes: [
    'photo-1521572267360-ee0c2909d518', // mandated Clothing
    'photo-1489987707023-af0825ae1eeb', // clothing flat-lay
    'photo-1566160983750-f80e64ff47aa', // elegant gown on hanger
    'photo-1551488831-00ddcb6c6bd3',    // leather jacket on hanger
    'photo-1503341504253-dff4815485f1', // white tee flat-lay
    'photo-1583743814966-8936f5b7be1a', // embroidered fabric garment
    'photo-1578587018452-892bacefd3f2', // luxury knitwear sweater
    'photo-1542272604-787c3835535d',    // classic denim jeans flat-lay
  ],

  // ── Grocery — fruits, vegetables & fresh juice (all HTTP 200 verified) ───────
  grocery: [
    'photo-1610832958506-aa56368176cf', // tropical fruits colorful flat-lay
    'photo-1542838132-92c53300491e',    // fresh produce market display
    'photo-1464965911861-746a04b4bca6', // fresh vegetables on wood surface
    'photo-1540420773420-3366772f4999', // mixed colorful vegetables overhead
    'photo-1519996529931-28324d5a630e', // sliced fresh fruits arrangement
    'photo-1546173159-315724a31696',    // fresh fruit juice in glass
    'photo-1600271886742-f049cd451bba', // freshly squeezed orange juice
    'photo-1622597467836-f3285f2131b8', // cold-press juice bottles lineup
  ],

  // ── Wine / Beverages — mandated ID first, then bottle / glass variety ─────
  wine: [
    'photo-1510812431401-41d2bd2722f3', // mandated Beverages
    'photo-1506377247377-2a5b3b417ebb', // wine bottle on wooden surface
    'photo-1544145945-f90425340c7e',    // champagne bottle in ice bucket
    'photo-1527281400683-1aae777175f8', // scotch whisky bottle
    'photo-1558618047-3c8c76ca7d13',    // Moët gold champagne
    'photo-1569919659476-f0852f6834b7', // white wine bottle neutral bg
  ],

  // ── Servant Tools — mandated 4 IDs, cleaning gear product shots ─────────────
  'servant-tools': [
    'photo-1584622650111-993a426fbf0a', // mandated — Cleaning Supplies & Buckets
    'photo-1558317374-067fb5f30001',    // mandated — Vacuum Cleaner / Appliances
    'photo-1574966739982-137759b20757', // mandated — Aprons & Uniform Tools
    'photo-1528740561666-dc2479dc08ab', // mandated — Housekeeping Utensils
  ],
};

/** Category-level fallback photo IDs used when no subcategory pool exists. */
const CATEGORY_FALLBACKS: Record<string, string> = {
  tech:     'photo-1511707171634-5f897ff02aa9',
  women:    'photo-1586495777744-4413f21062fa',
  watches:  'photo-1523275335684-37898b6baf30',
  servants: 'photo-1507679799987-c73779587ccf',
};

/**
 * Extract numeric suffix from a product ID (e.g. "sm7" → 6 zero-based).
 * Falls back to charCode sum for IDs without a numeric suffix.
 */
function idToIndex(productId: string): number {
  const match = productId.match(/(\d+)$/);
  if (match) return parseInt(match[1], 10) - 1; // 0-based
  return productId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

/**
 * Returns a stable, category-accurate Unsplash image URL for a given product.
 * Every URL is unique per product via the &sig={productId} parameter.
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
  // Unique-per-product sig so URL strings never collide across products
  const sig = `&sig=${encodeURIComponent(productId)}`;

  const key  = subcategoryId ?? '';
  const pool = POOLS[key];

  if (pool && pool.length > 0) {
    const idx = idToIndex(productId) % pool.length;
    return `${BASE}${pool[idx]}${Q}${sig}`;
  }

  // Category-level fallback
  const catKey = categoryId ?? '';
  if (CATEGORY_FALLBACKS[catKey]) {
    return `${BASE}${CATEGORY_FALLBACKS[catKey]}${Q}${sig}`;
  }

  // Universal last-resort — inline SVG skeleton, never a Polaroid camera
  return (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E" +
    "%3Crect width='600' height='600' fill='%23f3f4f6'/%3E" +
    "%3Crect x='210' y='210' width='180' height='200' rx='14' fill='%23e5e7eb'/%3E" +
    "%3Cpath d='M265 210 Q265 172 300 172 Q335 172 335 210' fill='none' stroke='%23d1d5db' stroke-width='16' stroke-linecap='round'/%3E" +
    "%3C/svg%3E"
  );
}
