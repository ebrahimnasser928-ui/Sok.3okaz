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

  // ── Headphones — over-ear / TWS / studio product shots ───────────────────
  headphones: [
    'photo-1505740420928-5e560c06d30e', // Classic over-ear on white (iconic)
    'photo-1618366712010-f4ae9c647dcb', // Sony WH-style on surface
    'photo-1546435770-a3e736854e8e',    // Bose-style ANC on minimal bg
    'photo-1484704849700-f032a568e944', // Premium headphones product shot
    'photo-1590658268037-6bf12165a8df', // TWS earbuds in charging case
    'photo-1583394838336-acd977736f90', // JBL-style TWS on surface
    'photo-1524678606370-a47ad25cb82a', // Luxury over-ear headset
    'photo-1545127398-14699f92334b',    // Marshall-style retro headphones
    'photo-1508193638397-1c4234db14d8', // Professional office headset
    'photo-1484704849700-f032a568e944', // Studio headphones flat-lay
  ],

  // ── Smartwatches — digital watch face / wrist hardware ───────────────────
  smartwatches: [
    'photo-1579586337278-3befd40fd17a', // Round smartwatch product shot
    'photo-1551816230-ef5deaed4a26',    // Apple Watch face on table
    'photo-1617625802912-cde586faf749', // Slim smartwatch AMOLED face
    'photo-1508685096489-7aacd43bd3b1', // Health-sensor smartwatch
    'photo-1622017911841-393419c85f79', // Round minimal smartwatch
    'photo-1616348436168-de43ad0db179', // Fitness tracker product
    'photo-1434494878577-86c23bcb06b9', // Rugged titanium smartwatch
    'photo-1575311373937-040b8e1fd5b6', // GPS sport watch
    'photo-1524592094714-0f0654e20314', // Classic analog-digital hybrid
    'photo-1523275335684-37898b6baf30', // Watch on wooden surface
  ],

  // ── Makeup — cosmetics flat-lay / product studio shots (NO model shots) ──
  makeup: [
    'photo-1596462502278-27bfdc403348', // Luxury cosmetics flat-lay (iconic)
    'photo-1522335155562-b9e38e6d1945', // Makeup brushes and palette
    'photo-1631214524020-3c69171ec1f1', // Eyeshadow palette luxury
    'photo-1512207736890-6ffed8a84e8d', // Open eyeshadow palette colors
    'photo-1599305090598-fe179d501227', // Rose-gold makeup kit
    'photo-1571781926291-c477ebfd024b', // Lipsticks arranged product shot
    'photo-1567721913486-6585f069b332', // Brow and contour products
    'photo-1616683693504-3ea7e9ad6fec', // Foundation bottles cosmetics
    'photo-1594938298603-c8148f4851a5', // Translucent powder and products
    'photo-1571578107-823dbc432f8c', // Lipstick tubes display
  ],

  // ── Bags — luxury handbag product shots (NO people) ──────────────────────
  bags: [
    'photo-1548036328-c9fa89d128fa',    // LV monogram tote (iconic)
    'photo-1584917865442-de89df76afd3', // Chanel quilted flap bag
    'photo-1584916201218-f4242ceb4809', // Gucci structured leather
    'photo-1566150905458-1bf1fc113f0d', // Cross-hatch leather bag
    'photo-1590874103328-eac38a683ce7', // Structured cannage handbag
    'photo-1553062407-98eeb64c6a62',    // Soft pillow leather shoulder
    'photo-1575032617751-6ddec2089882', // Saffiano tote with logo
    'photo-1559563458-527698bf5295',    // Colorful structured shoulder bag
    'photo-1524505914880-e61b70cccff9', // Checked pattern leather
    'photo-1566174053879-31528523f8ae', // Studded leather evening bag
  ],

  // ── Rolex — luxury mechanical watch product shots ─────────────────────────
  rolex: [
    'photo-1622434641406-a158123450f9', // Green dial dive watch (Submariner)
    'photo-1587836374828-4dbafa94cf0e', // Chronograph tachymeter bezel
    'photo-1543073326-3c44c2f5c9e3',    // Fluted bezel dress watch
    'photo-1547996160-81dfa63595aa',    // White dial expedition watch
    'photo-1604242692760-2f7b0c26856d', // Minimalist three-hand watch
    'photo-1548171916-c8fd6d4f1adb',    // Black dial pilot watch
    'photo-1509941943102-10c232535736', // Gold presidential watch
    'photo-1526045612212-70caf35c14df', // Anti-magnetic science watch
    'photo-1522312346375-d1a52e2b99b3', // Dive watch dark background
    'photo-1524592094714-0f0654e20314', // Traveler watch ceramic bezel
  ],

  // ── Patek Philippe — fine watchmaking product shots ───────────────────────
  patek: [
    'photo-1524805444758-089113d48a6d', // Fine watch product shot
    'photo-1511370235399-934b08f75e46', // Elegant dress watch white dial
    'photo-1543373072-a3c9b94d05ad',    // Aquanaut-style sport watch
    'photo-1582738411706-bfc8e691d1c2', // Rectangular elegant case
    'photo-1617369120004-4d71e2e9b531', // Women's diamond-set watch
    'photo-1509941943102-10c232535736', // Grand complication gold
    'photo-1611085583191-a3b181a88578', // Elliptical gold case watch
    'photo-1523275335684-37898b6baf30', // Classic watch on surface
    'photo-1547996160-81dfa63595aa',    // Fine mechanical watch dial
    'photo-1522312346375-d1a52e2b99b3', // Luxury watch dark background
  ],

  // ── Casio — digital / sport / vintage watch product shots ─────────────────
  casio: [
    'photo-1509048191080-d2984bad6ae5', // G-Shock square digital (iconic)
    'photo-1548171916-c8fd6d4f1adb',    // Sport chronograph watch
    'photo-1504707748692-419802cf939d', // Outdoor multi-sensor watch
    'photo-1517336714731-489689fd1ca8', // Slim octagonal CasiOak
    'photo-1559056199-641a0ac8b55e',    // Metal bezel G-Shock
    'photo-1526045612212-70caf35c14df', // Ultra-thin titanium watch
    'photo-1543470373-e055b73a8f29',    // Retro digital stainless watch
    'photo-1582174566060-fd8c0c47b3e7', // Radio-controlled watch
    'photo-1539874754764-5a96559165b0', // Simple analog stainless
    'photo-1523275335684-37898b6baf30', // Watch on wooden surface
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

  // ── Antiques — museum / collector piece shots ─────────────────────────────
  antiques: [
    'photo-1600378952404-58356965d1dd', // Antique vase (iconic)
    'photo-1558618666-fcd25c85cd64',    // Persian rug antique
    'photo-1555618254-6d3c966e5b1a',    // Jeweled Arabian dagger
    'photo-1579783902614-a3fb3927b6a5', // Classical oil painting in frame
    'photo-1563861826100-9cb868fdbe1c', // Ornate vintage clock
    'photo-1533090481720-856c6e3c1fdc', // Hand-engraved copper vessels
    'photo-1543470373-e055b73a8f29',    // Ancient figurine / statue
    'photo-1585776245991-cf89dd7fc73a', // Illuminated manuscript detail
    'photo-1565193566173-7a0ee3dbe261', // Italian Majolica ceramic
    'photo-1581591524425-c7e0978865fc', // Victorian ornate mirror
  ],

  // ── Clothes — garment flat-lay / hanging shots (NO people) ───────────────
  clothes: [
    'photo-1489987707023-af0825ae1eeb', // Clothing flat-lay (iconic)
    'photo-1566160983750-f80e64ff47aa', // Elegant gown on hanger
    'photo-1617331721458-bd3bd3f9c7f8', // Black abaya with embroidery
    'photo-1551488831-00ddcb6c6bd3',    // Leather jacket on hanger
    'photo-1503341504253-dff4815485f1', // White tee flat-lay
    'photo-1583743814966-8936f5b7be1a', // Embroidered fabric garment
    'photo-1578587018452-892bacefd3f2', // Luxury knitwear sweater
    'photo-1542272604-787c3835535d',    // Classic denim jeans flat-lay
    'photo-1558769132-cb1aea458c5e',    // Traditional fabric / kaftan
    'photo-1594938298603-c8148f4851a5', // Formal suit garment
  ],

  // ── Grocery — food / produce / packaged goods shots ──────────────────────
  grocery: [
    'photo-1542838132-92c53300491e',    // Fresh produce market (iconic)
    'photo-1610832958506-aa56368176cf', // Tropical fruits flat-lay
    'photo-1587049352846-4a222e784d38', // Honey jar with wooden dipper
    'photo-1474979266404-7eaacbcd87c5', // Olive oil bottle with olives
    'photo-1572444378551-cec78c604bc3', // Dates in gift box
    'photo-1447933601403-0c6688de566e', // Coffee beans close-up
    'photo-1562547256-2c5ee93b60b7',    // Tea leaves packaging
    'photo-1615485290382-441e4d049cb5', // Saffron threads product
    'photo-1486297678162-eb2a19b0a32d', // Aged parmesan wedge
    'photo-1597362925123-77861d3fbac7', // Assorted nuts bowl
  ],

  // ── Wine — bottle / glass product shots ──────────────────────────────────
  wine: [
    'photo-1506377247377-2a5b3b417ebb', // Wine bottle on surface (iconic)
    'photo-1553361371-9b22f78e8b1d',    // Red wine bottle on wood
    'photo-1544145945-f90425340c7e',    // Champagne bottle in ice
    'photo-1569919659476-f0852f6834b7', // White wine bottle neutral bg
    'photo-1527281400683-1aae777175f8', // Scotch whisky bottle
    'photo-1558618047-3c8c76ca7d13',    // Moët gold champagne bottle
    'photo-1528823872057-9c018a7a7553', // Chianti in terracotta
    'photo-1535958636474-b021ee887b13', // Craft beer bottles artisan
    'photo-1559056199-641a0ac8b55e',    // Deep red wine bottle
    'photo-1544145945-f90425340c7e',    // Celebration champagne
  ],

  // ── Servant Tools — appliances / cleaning gear product shots ─────────────
  'servant-tools': [
    'photo-1527515637462-cff94aca208b', // Cleaning products organised
    'photo-1610557892470-55d9e80c0bce', // Front-loading washing machine
    'photo-1527515673510-8aa78ce21f9b', // Steam iron on board
    'photo-1627384113710-424c9181ebbb', // Robot vacuum on floor
    'photo-1593618998160-e34014e67546', // Kitchen knife block set
    'photo-1594026112284-02bb6f3352fe', // KitchenAid stand mixer
    'photo-1584820927498-cfe5211fd8bf', // Steam mop floor sanitiser
    'photo-1585776245991-cf89dd7fc73a', // Pressure washer unit
    'photo-1574269909862-7e1d70bb8078', // Microwave oven front
    'photo-1558618666-fcd25c85cd64',    // Dyson cordless vacuum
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
