import { buildProductImageUrl } from '../lib/productImageUrl';

export interface Category {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  subcategories?: SubCategory[];
  image?: string;
}

export interface SubCategory {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  image: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  descriptionAr: string;
  descriptionEn: string;
  categoryId: string;
  subcategoryId?: string;
}

export const categories: Category[] = [
  {
    id: "tech",
    slug: "technology",
    nameAr: "التقنية",
    nameEn: "Technology Devices",
    subcategories: [
      { id: "smartphones", slug: "smartphones", nameAr: "هواتف ذكية", nameEn: "Smartphones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80" },
      { id: "headphones", slug: "headphones", nameAr: "سماعات", nameEn: "Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" },
      { id: "smartwatches", slug: "smartwatches", nameAr: "ساعات ذكية", nameEn: "Smartwatches", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80" }
    ]
  },
  {
    id: "women",
    slug: "women-arena",
    nameAr: "عالم المرأة",
    nameEn: "Women Arena",
    subcategories: [
      { id: "makeup", slug: "makeup", nameAr: "مكياج", nameEn: "Makeup", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80" },
      { id: "bags", slug: "bags", nameAr: "حقائب", nameEn: "Bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80" }
    ]
  },
  {
    id: "watches",
    slug: "watches",
    nameAr: "الساعات",
    nameEn: "Watches",
    subcategories: [
      { id: "rolex", slug: "rolex", nameAr: "رولكس", nameEn: "Rolex", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80" },
      { id: "patek", slug: "patek", nameAr: "باتيك فيليب", nameEn: "Patek Philippe", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80" },
      { id: "casio", slug: "casio", nameAr: "كاسيو", nameEn: "Casio", image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80" }
    ]
  },
  {
    id: "servants",
    slug: "servants",
    nameAr: "الخدم",
    nameEn: "Servants",
    subcategories: [
      { id: "male-servants", slug: "male-servants", nameAr: "خدم ذكور", nameEn: "Male Servants", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80" },
      { id: "female-servants", slug: "female-servants", nameAr: "خادمات إناث", nameEn: "Female Servants", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" }
    ]
  },
  {
    id: "antiques",
    slug: "antiques",
    nameAr: "التحف",
    nameEn: "Antiques",
    image: "https://images.unsplash.com/photo-1600378952404-58356965d1dd?w=800&q=80"
  },
  {
    id: "clothes",
    slug: "clothes",
    nameAr: "الملابس",
    nameEn: "Clothes",
    image: "https://images.unsplash.com/photo-1489987707023-af0825ae1eeb?w=800&q=80"
  },
  {
    id: "grocery",
    slug: "grocery",
    nameAr: "البقالة",
    nameEn: "Grocery",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80"
  },
  {
    id: "wine",
    slug: "wine",
    nameAr: "النبيذ",
    nameEn: "Wine",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80"
  },
  {
    id: "servant-tools",
    slug: "servant-tools",
    nameAr: "أدوات الخدم",
    nameEn: "Servant Tools",
    image: "https://images.unsplash.com/photo-1527515637462-cff94aca208b?w=800&q=80"
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SMARTPHONES — all images show phone hardware (no people)
// ─────────────────────────────────────────────────────────────────────────────
const smartphones: Product[] = [
  {
    id: "sm1",
    nameAr: "آيفون 15 برو ماكس",
    nameEn: "iPhone 15 Pro Max",
    price: 42000,
    rating: 4.9,
    reviews: 1240,
    // iPhone 15 Pro – titanium frame flat-lay (Apple event official shot)
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800&q=80",
    descriptionAr: "أحدث هواتف أبل بمعالج A17 Pro وهيكل تيتانيوم وكاميرا استثنائية.",
    descriptionEn: "Apple's latest with A17 Pro chip, titanium frame and exceptional camera.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm2",
    nameAr: "سامسونج جالكسي S24 ألترا",
    nameEn: "Samsung Galaxy S24 Ultra",
    price: 38000,
    rating: 4.8,
    reviews: 950,
    // Samsung Galaxy S series product shot
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80",
    descriptionAr: "شاشة مذهلة وقلم S Pen مدمج وكاميرا بدقة 200 ميجابكسل.",
    descriptionEn: "Stunning display, built-in S Pen and 200 MP camera system.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm3",
    nameAr: "آيفون 15",
    nameEn: "iPhone 15",
    price: 28000,
    rating: 4.7,
    reviews: 820,
    // iPhone 15 standard – Dynamic Island visible
    image: "https://images.unsplash.com/photo-1695048133142-1a20484429af?w=800&q=80",
    descriptionAr: "آيفون 15 بنظام كاميرا محسّن ومعالج A16 وشاشة Super Retina XDR.",
    descriptionEn: "iPhone 15 with improved camera system, A16 chip and Super Retina XDR display.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm4",
    nameAr: "جوجل بيكسل 8 برو",
    nameEn: "Google Pixel 8 Pro",
    price: 26000,
    rating: 4.6,
    reviews: 430,
    // Pixel device – clean product shot
    image: "https://images.unsplash.com/photo-1512499617640-27630bc9dd3c?w=800&q=80",
    descriptionAr: "كاميرا ذكاء اصطناعي رائدة مع معالج Google Tensor G3.",
    descriptionEn: "Leading AI camera with Google Tensor G3 processor.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm5",
    nameAr: "هواوي P60 برو",
    nameEn: "Huawei P60 Pro",
    price: 24000,
    rating: 4.5,
    reviews: 310,
    // Modern smartphone flat lay – clean background
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&q=80",
    descriptionAr: "كاميرا بيريسكوب متطورة وتصميم فاخر من هواوي.",
    descriptionEn: "Advanced periscope camera and luxury design from Huawei.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm6",
    nameAr: "ون بلس 12",
    nameEn: "OnePlus 12",
    price: 22000,
    rating: 4.5,
    reviews: 280,
    // Smartphone on marble surface – product styling
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
    descriptionAr: "أداء مذهل وشحن سريع 100 واط مع شاشة AMOLED.",
    descriptionEn: "Blazing performance and 100 W fast charging with AMOLED display.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm7",
    nameAr: "شاومي 14 ألترا",
    nameEn: "Xiaomi 14 Ultra",
    price: 30000,
    rating: 4.7,
    reviews: 390,
    // Smartphone with camera module highlight – product shot
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&q=80",
    descriptionAr: "كاميرا لايكا الاحترافية بأربعة عدسات ومعالج Snapdragon 8 Gen 3.",
    descriptionEn: "Professional Leica quad-camera with Snapdragon 8 Gen 3.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm8",
    nameAr: "سامسونج جالكسي A55",
    nameEn: "Samsung Galaxy A55",
    price: 14000,
    rating: 4.3,
    reviews: 650,
    // Samsung mid-range product flat lay
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=80",
    descriptionAr: "هاتف متوسط المدى بشاشة AMOLED ومقاومة IP67.",
    descriptionEn: "Mid-range phone with AMOLED display and IP67 resistance.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm9",
    nameAr: "أوبو فايند X7",
    nameEn: "Oppo Find X7",
    price: 20000,
    rating: 4.4,
    reviews: 210,
    // Smartphone with curved screen – product
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    descriptionAr: "شاشة منحنية وكاميرا Hasselblad من حافة إلى حافة.",
    descriptionEn: "Curved edge display with Hasselblad camera system.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "sm10",
    nameAr: "موتورولا إيدج 50 برو",
    nameEn: "Motorola Edge 50 Pro",
    price: 12000,
    rating: 4.2,
    reviews: 180,
    // Phone product shot side profile
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    descriptionAr: "هاتف ذكي بشاشة pOLED وشحن لاسلكي 68 واط.",
    descriptionEn: "Smartphone with pOLED display and 68 W wireless charging.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// HEADPHONES — studio/over-ear/in-ear product shots
// ─────────────────────────────────────────────────────────────────────────────
const headphones: Product[] = [
  {
    id: "hp1",
    nameAr: "سوني WH-1000XM5",
    nameEn: "Sony WH-1000XM5",
    price: 7500,
    rating: 4.9,
    reviews: 820,
    // Sony over-ear headphones on white surface
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    descriptionAr: "أفضل سماعات عزل ضوضاء بجودة صوت Hi-Res استثنائية.",
    descriptionEn: "Best noise-cancelling headphones with Hi-Res audio quality.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp2",
    nameAr: "آبل إيرpods برو 2",
    nameEn: "Apple AirPods Pro 2",
    price: 6500,
    rating: 4.8,
    reviews: 1120,
    // AirPods Pro in charging case – product shot
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80",
    descriptionAr: "صوت نقي وعزل ضوضاء H2 فعال مع تصميم مدمج مريح.",
    descriptionEn: "Pure sound, H2 noise cancellation and comfortable compact design.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp3",
    nameAr: "بوز كويت كومفورت 45",
    nameEn: "Bose QuietComfort 45",
    price: 8000,
    rating: 4.7,
    reviews: 630,
    // Over-ear headphones flat lay on minimal background
    image: "https://images.unsplash.com/photo-1546435770-a3e736854e8e?w=800&q=80",
    descriptionAr: "راحة فائقة وعزل ضوضاء أسطوري من بوز مع بطارية 24 ساعة.",
    descriptionEn: "Supreme comfort and legendary Bose ANC with 24-hour battery.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp4",
    nameAr: "سينهايزر مومنتوم 4",
    nameEn: "Sennheiser Momentum 4",
    price: 9500,
    rating: 4.7,
    reviews: 410,
    // Premium headphones product shot
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
    descriptionAr: "جودة صوت ألمانية استثنائية بتصميم فاخر وبطارية 60 ساعة.",
    descriptionEn: "Exceptional German sound quality with premium design and 60 h battery.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp5",
    nameAr: "بيتس ستوديو برو",
    nameEn: "Beats Studio Pro",
    price: 5500,
    rating: 4.5,
    reviews: 500,
    // Studio headphones on clean surface
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    descriptionAr: "صوت قوي وباس عميق مع تصميم أنيق من بيتس.",
    descriptionEn: "Powerful sound and deep bass with sleek Beats design.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp6",
    nameAr: "سوني WF-1000XM5",
    nameEn: "Sony WF-1000XM5",
    price: 5000,
    rating: 4.8,
    reviews: 760,
    // TWS earbuds in case product shot
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    descriptionAr: "سماعات لاسلكية صغيرة بعزل ضوضاء رائد في الصناعة.",
    descriptionEn: "Compact wireless earbuds with industry-leading noise cancellation.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp7",
    nameAr: "JBL تور برو 2",
    nameEn: "JBL Tour Pro 2",
    price: 3500,
    rating: 4.4,
    reviews: 340,
    // TWS earbuds with smart case
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
    descriptionAr: "علبة شحن ذكية مع شاشة لمس وجودة صوت ممتازة من JBL.",
    descriptionEn: "Smart charging case with touchscreen and excellent JBL sound.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp8",
    nameAr: "بانج آند أولوفسن H95",
    nameEn: "Bang & Olufsen H95",
    price: 18000,
    rating: 4.9,
    reviews: 120,
    // Luxury premium headphones on minimal background
    image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&q=80",
    descriptionAr: "تحفة فنية صوتية بألومنيوم وجلد طبيعي وصوت Hi-Fi.",
    descriptionEn: "Audio masterpiece in aluminium and genuine leather with Hi-Fi sound.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp9",
    nameAr: "مارشال مونيتور III",
    nameEn: "Marshall Monitor III",
    price: 4500,
    rating: 4.5,
    reviews: 280,
    // Retro-styled headphones product
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80",
    descriptionAr: "صوت روك أصيل بتصميم كلاسيكي مميز من مارشال.",
    descriptionEn: "Authentic rock sound with Marshall's distinctive classic design.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
  {
    id: "hp10",
    nameAr: "جابرا إيفولف 2 85",
    nameEn: "Jabra Evolve2 85",
    price: 7000,
    rating: 4.6,
    reviews: 195,
    // Professional office wireless headset
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=80",
    descriptionAr: "سماعات مكتبية احترافية مع ANC متفوق للعمل عن بُعد.",
    descriptionEn: "Professional office headset with superior ANC for remote work.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SMARTWATCHES — watch face / wrist hardware shots
// ─────────────────────────────────────────────────────────────────────────────
const smartwatches: Product[] = [
  {
    id: "sw1",
    nameAr: "آبل ووتش سيريس 9",
    nameEn: "Apple Watch Series 9",
    price: 12000,
    rating: 4.8,
    reviews: 940,
    // Apple Watch face on table – product shot
    image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800&q=80",
    descriptionAr: "أذكى ساعة ذكية بشريحة S9 وميزة Double Tap الجديدة.",
    descriptionEn: "Smartest watch with S9 chip and new Double Tap gesture.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw2",
    nameAr: "سامسونج جالكسي ووتش 7",
    nameEn: "Samsung Galaxy Watch 7",
    price: 8000,
    rating: 4.6,
    reviews: 560,
    // Round smartwatch on surface
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
    descriptionAr: "ساعة ذكية بمتابعة صحية شاملة وبطارية تدوم 40 ساعة.",
    descriptionEn: "Smartwatch with comprehensive health tracking and 40-hour battery.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw3",
    nameAr: "جارمن فينكس 8",
    nameEn: "Garmin Fenix 8",
    price: 22000,
    rating: 4.9,
    reviews: 320,
    // Rugged sports/GPS watch product shot
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80",
    descriptionAr: "ساعة الرياضيين المحترفين بـ GPS متعدد النطاقات وعمر بطارية أسبوعين.",
    descriptionEn: "Pro-athlete watch with multi-band GPS and two-week battery.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw4",
    nameAr: "آبل ووتش ألترا 2",
    nameEn: "Apple Watch Ultra 2",
    price: 20000,
    rating: 4.9,
    reviews: 410,
    // Large titanium smartwatch product
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&q=80",
    descriptionAr: "الساعة الأقوى من آبل بهيكل تيتانيوم للمغامرين والرياضيين.",
    descriptionEn: "Apple's most rugged titanium watch for adventurers and athletes.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw5",
    nameAr: "هواوي ووتش GT 4",
    nameEn: "Huawei Watch GT 4",
    price: 4500,
    rating: 4.4,
    reviews: 380,
    // Smartwatch with health sensor display
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
    descriptionAr: "بطارية تدوم أسبوعين مع تتبع لياقة بدنية وقياس SpO2.",
    descriptionEn: "Two-week battery with fitness tracking and SpO2 monitoring.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw6",
    nameAr: "أمازفيت GTR 4",
    nameEn: "Amazfit GTR 4",
    price: 3000,
    rating: 4.3,
    reviews: 290,
    // Slim round smartwatch product
    image: "https://images.unsplash.com/photo-1617625802912-cde586faf749?w=800&q=80",
    descriptionAr: "ساعة ذكية بخصائص غنية وسعر تنافسي مع شاشة AMOLED.",
    descriptionEn: "Feature-rich smartwatch at a competitive price with AMOLED screen.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw7",
    nameAr: "جوجل بيكسل ووتش 2",
    nameEn: "Google Pixel Watch 2",
    price: 7000,
    rating: 4.5,
    reviews: 230,
    // Round minimal smartwatch face
    image: "https://images.unsplash.com/photo-1622017911841-393419c85f79?w=800&q=80",
    descriptionAr: "ساعة ذكية مع Fitbit مدمج ونظام Wear OS من جوجل.",
    descriptionEn: "Smartwatch with integrated Fitbit and Google's Wear OS.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw8",
    nameAr: "فيتبيت سينس 3",
    nameEn: "Fitbit Sense 3",
    price: 5500,
    rating: 4.3,
    reviews: 420,
    // Health-focused fitness tracker
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=800&q=80",
    descriptionAr: "ساعة صحية متخصصة بمتابعة التوتر وتخطيط القلب ECG.",
    descriptionEn: "Health-focused watch with stress tracking and ECG monitoring.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw9",
    nameAr: "سامسونج جالكسي ووتش FE",
    nameEn: "Samsung Galaxy Watch FE",
    price: 4000,
    rating: 4.2,
    reviews: 310,
    // Galaxy watch fan edition product
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    descriptionAr: "ساعة جالكسي بخصائص جوهرية وسعر اقتصادي مناسب.",
    descriptionEn: "Galaxy watch with core features at an affordable price.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
  {
    id: "sw10",
    nameAr: "ويذينجز سكان ووتش 2",
    nameEn: "Withings ScanWatch 2",
    price: 6500,
    rating: 4.6,
    reviews: 175,
    // Classic analog-digital hybrid watch
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    descriptionAr: "ساعة هجينة بأناقة كلاسيكية ومتابعة صحية ECG وSpO2.",
    descriptionEn: "Hybrid watch with classic elegance, ECG and SpO2 health tracking.",
    categoryId: "tech",
    subcategoryId: "smartwatches"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAKEUP — cosmetics flat-lay / product studio shots
// ─────────────────────────────────────────────────────────────────────────────
const makeup: Product[] = [
  {
    id: "mk1",
    nameAr: "مجموعة مكياج شانيل الكاملة",
    nameEn: "Chanel Complete Makeup Set",
    price: 8500,
    rating: 4.9,
    reviews: 310,
    // Luxury cosmetics product arrangement on white
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    descriptionAr: "مجموعة فاخرة: أحمر شفاه شانيل، ماسكارا، وبودرة أساس.",
    descriptionEn: "Luxury set: Chanel lipstick, mascara and powder foundation.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk2",
    nameAr: "طقم مكياج ديور الفاخر",
    nameEn: "Dior Beauty Luxury Kit",
    price: 9000,
    rating: 4.8,
    reviews: 240,
    // Eyeshadow palette luxury cosmetics
    image: "https://images.unsplash.com/photo-1631214524020-3c69171ec1f1?w=800&q=80",
    descriptionAr: "طقم ديور الكامل للعيون والشفاه والبشرة بتغليف فاخر.",
    descriptionEn: "Complete Dior set for eyes, lips and skin with luxury packaging.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk3",
    nameAr: "مجموعة MAC للمكياج",
    nameEn: "MAC Cosmetics Collection",
    price: 4500,
    rating: 4.7,
    reviews: 580,
    // Makeup brushes and cosmetics flat lay
    image: "https://images.unsplash.com/photo-1522335155562-b9e38e6d1945?w=800&q=80",
    descriptionAr: "أساسيات المكياج الاحترافي من MAC مع فرش وظلال.",
    descriptionEn: "Professional makeup essentials from MAC with brushes and shadows.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk4",
    nameAr: "باليت أوربان ديكاي",
    nameEn: "Urban Decay Naked Palette",
    price: 3200,
    rating: 4.6,
    reviews: 420,
    // Eyeshadow palette open showing colors
    image: "https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=800&q=80",
    descriptionAr: "باليت ظلال عيون 12 لوناً بثبات طويل من أوربان ديكاي.",
    descriptionEn: "12-shade eyeshadow palette with long-lasting Urban Decay pigments.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk5",
    nameAr: "طقم شارلوت تيلبوري",
    nameEn: "Charlotte Tilbury Pillow Talk Kit",
    price: 6000,
    rating: 4.8,
    reviews: 290,
    // Rose-gold makeup kit product shot
    image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&q=80",
    descriptionAr: "مجموعة Pillow Talk الأيقونية بتدرجات الوردي الراقية.",
    descriptionEn: "Iconic Pillow Talk collection in sophisticated pink tones.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk6",
    nameAr: "طقم NARS الكامل",
    nameEn: "NARS Complete Set",
    price: 3800,
    rating: 4.5,
    reviews: 350,
    // Lipsticks and blush product arrangement
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80",
    descriptionAr: "أساس NARS، بلاشر ودومينيك، وظلال عيون متعددة.",
    descriptionEn: "NARS foundation, Orgasm blush, and multiple eyeshadow palettes.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk7",
    nameAr: "مجموعة أناستازيا بيفرلي هيلز",
    nameEn: "Anastasia Beverly Hills Set",
    price: 2500,
    rating: 4.4,
    reviews: 480,
    // Brow pomade and brow products
    image: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=800&q=80",
    descriptionAr: "أفضل منتجات الحواجب والكونتور في السوق من ABH.",
    descriptionEn: "Best brow and contour products in the market from ABH.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk8",
    nameAr: "مجموعة فينتي بيوتي",
    nameEn: "Fenty Beauty Collection",
    price: 4000,
    rating: 4.7,
    reviews: 690,
    // Foundation bottles and cosmetics
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&q=80",
    descriptionAr: "مجموعة شاملة بـ 40 درجة لون تناسب جميع أنواع البشرة.",
    descriptionEn: "Inclusive collection in 40 shades for all skin tones.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk9",
    nameAr: "طقم لورا مرسييه",
    nameEn: "Laura Mercier Flawless Set",
    price: 5500,
    rating: 4.6,
    reviews: 210,
    // Translucent powder and makeup products
    image: "https://images.unsplash.com/photo-1594938298603-c8148f4851a5?w=800&q=80",
    descriptionAr: "أساس طبيعي مثالي مع بودرة فينيش الشهيرة وفرشاة احترافية.",
    descriptionEn: "Perfect natural foundation with iconic finishing powder and brush.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  {
    id: "mk10",
    nameAr: "مجموعة إيف سان لوران",
    nameEn: "Yves Saint Laurent Beauty",
    price: 7500,
    rating: 4.8,
    reviews: 160,
    // YSL lipstick tubes product display
    image: "https://images.unsplash.com/photo-1571578107-823dbc432f8c?w=800&q=80",
    descriptionAr: "أحمر شفاه Rouge Pur Couture وماسكارا Mascara Volume وبودرة.",
    descriptionEn: "Rouge Pur Couture lipstick, Volume mascara and loose powder.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// BAGS — luxury handbag product shots (no people)
// ─────────────────────────────────────────────────────────────────────────────
const bags: Product[] = [
  {
    id: "bg1",
    nameAr: "لويس فيتون نيفرفول MM",
    nameEn: "Louis Vuitton Neverfull MM",
    price: 85000,
    rating: 4.9,
    reviews: 380,
    // LV monogram tote bag on neutral surface
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    descriptionAr: "الحقيبة الأيقونية الأكثر مبيعاً بالكانفاس المونوغرام.",
    descriptionEn: "Louis Vuitton's best-selling iconic Monogram canvas tote.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg2",
    nameAr: "شانيل كلاسيك فلاب",
    nameEn: "Chanel Classic Flap",
    price: 150000,
    rating: 5.0,
    reviews: 210,
    // Quilted leather flap bag with chain strap
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    descriptionAr: "أيقونة الأناقة الأبدية بالجلد المبطن وسلسلة ذهبية.",
    descriptionEn: "Timeless elegance icon in quilted leather with gold chain.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg3",
    nameAr: "جوتشي GG مارمونت",
    nameEn: "Gucci GG Marmont",
    price: 55000,
    rating: 4.7,
    reviews: 290,
    // Structured leather bag product shot
    image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80",
    descriptionAr: "تصميم مبدع مع شعار GG الذهبي المميز من جوتشي.",
    descriptionEn: "Creative design with Gucci's distinctive GG gold logo.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg4",
    nameAr: "برادا صفيانو",
    nameEn: "Prada Saffiano Bag",
    price: 45000,
    rating: 4.7,
    reviews: 190,
    // Cross-hatch leather structured bag
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80",
    descriptionAr: "جلد صفيانو المقاوم للخدش بتصميم عملي أنيق من برادا.",
    descriptionEn: "Scratch-resistant Saffiano leather with elegant practical design.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg5",
    nameAr: "ديور ليدي ديور",
    nameEn: "Dior Lady Dior",
    price: 120000,
    rating: 4.9,
    reviews: 150,
    // Structured cannage stitched handbag
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
    descriptionAr: "حقيبة الأميرة ديانا الأيقونية بنمط الكاناج وقفل CD.",
    descriptionEn: "Princess Diana's iconic bag in Cannage pattern with CD lock.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg6",
    nameAr: "كوتش تابي",
    nameEn: "Coach Tabby Bag",
    price: 18000,
    rating: 4.5,
    reviews: 420,
    // Soft pillow leather shoulder bag
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    descriptionAr: "حقيبة كوتش العصرية بجلد ناعم وتصميم وسادة مبتكر.",
    descriptionEn: "Modern Coach bag in soft leather with innovative pillow design.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg7",
    nameAr: "مايكل كورس جيت سيت",
    nameEn: "Michael Kors Jet Set",
    price: 12000,
    rating: 4.4,
    reviews: 560,
    // Saffiano tote with logo hardware
    image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=800&q=80",
    descriptionAr: "حقيبة يد عملية أنيقة بتوقيع مايكل كورس الأيقوني.",
    descriptionEn: "Practical elegant handbag with iconic Michael Kors signature.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg8",
    nameAr: "كيت سبيد نيو يورك",
    nameEn: "Kate Spade New York",
    price: 9500,
    rating: 4.4,
    reviews: 390,
    // Colorful structured shoulder bag
    image: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=800&q=80",
    descriptionAr: "حقيبة مرحة وأنيقة بألوان زاهية مميزة من كيت سبيد.",
    descriptionEn: "Playful and elegant bag with vibrant colors from Kate Spade.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg9",
    nameAr: "بربري لولا باج",
    nameEn: "Burberry Lola Bag",
    price: 35000,
    rating: 4.6,
    reviews: 180,
    // Checked pattern leather crossbody
    image: "https://images.unsplash.com/photo-1524505914880-e61b70cccff9?w=800&q=80",
    descriptionAr: "التراث البريطاني والأناقة المعاصرة في حقيبة جلدية فاخرة.",
    descriptionEn: "British heritage meets contemporary elegance in premium leather.",
    categoryId: "women",
    subcategoryId: "bags"
  },
  {
    id: "bg10",
    nameAr: "فالنتينو روكستد",
    nameEn: "Valentino Rockstud Bag",
    price: 60000,
    rating: 4.8,
    reviews: 130,
    // Studded leather evening bag product
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
    descriptionAr: "الأناقة الإيطالية مع المسامير الذهبية الأيقونية من فالنتينو.",
    descriptionEn: "Italian elegance with Valentino's iconic gold studs.",
    categoryId: "women",
    subcategoryId: "bags"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ROLEX — luxury mechanical watch product shots
// ─────────────────────────────────────────────────────────────────────────────
const rolex: Product[] = [
  {
    id: "rx1",
    nameAr: "رولكس صبمارينر ديت",
    nameEn: "Rolex Submariner Date",
    price: 450000,
    rating: 5.0,
    reviews: 120,
    // Green dial sport dive watch on dark background
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80",
    descriptionAr: "ساعة الغواصين الأيقونية بهيكل أويستر من فولاذ 904L.",
    descriptionEn: "Iconic diver's watch with 904L Oystersteel case.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx2",
    nameAr: "رولكس دايتونا",
    nameEn: "Rolex Cosmograph Daytona",
    price: 680000,
    rating: 5.0,
    reviews: 90,
    // Chronograph tachymeter bezel luxury watch
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80",
    descriptionAr: "كرونوغراف السباقات الأسطوري بقرصين فرعيين وحافة تاكيميتر.",
    descriptionEn: "Legendary racing chronograph with sub-dials and tachymeter bezel.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx3",
    nameAr: "رولكس ديتجست 41",
    nameEn: "Rolex Datejust 41",
    price: 320000,
    rating: 4.9,
    reviews: 150,
    // Elegant dress watch with fluted bezel
    image: "https://images.unsplash.com/photo-1543073326-3c44c2f5c9e3?w=800&q=80",
    descriptionAr: "الكلاسيكية المطلقة من رولكس بحافة مضلعة ونافذة التاريخ.",
    descriptionEn: "Rolex's absolute classic with fluted bezel and date window.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx4",
    nameAr: "رولكس GMT ماستر II",
    nameEn: "Rolex GMT-Master II",
    price: 520000,
    rating: 4.9,
    reviews: 110,
    // Two-tone ceramic bezel traveler watch
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    descriptionAr: "ساعة المسافرين بحافة سيراميك ثنائية اللون ولحظة GMT.",
    descriptionEn: "Traveler's watch with two-tone ceramic bezel and GMT hand.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx5",
    nameAr: "رولكس إكسبلورر II",
    nameEn: "Rolex Explorer II",
    price: 380000,
    rating: 4.8,
    reviews: 85,
    // White dial expedition watch
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
    descriptionAr: "ساعة المستكشفين بعقرب ساعة إضافي وحافة 24 ساعة.",
    descriptionEn: "Explorer's watch with additional hour hand and 24-hour bezel.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx6",
    nameAr: "رولكس سي ديولر",
    nameEn: "Rolex Sea-Dweller",
    price: 480000,
    rating: 4.9,
    reviews: 75,
    // Deep-sea professional dive watch
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80",
    descriptionAr: "مقاومة للمياه حتى 1220 متراً مع صمام هيليوم للغواصين المحترفين.",
    descriptionEn: "Water-resistant to 1,220 m with helium escape valve for professionals.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx7",
    nameAr: "رولكس أويستر بيربيتيول",
    nameEn: "Rolex Oyster Perpetual",
    price: 250000,
    rating: 4.8,
    reviews: 130,
    // Clean minimalist three-hand watch
    image: "https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?w=800&q=80",
    descriptionAr: "البساطة المطلقة في أنقى صورها من رولكس — بلا تاريخ أو زخرفة.",
    descriptionEn: "Absolute simplicity at its finest — no date, no complications.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx8",
    nameAr: "رولكس إير كينج",
    nameEn: "Rolex Air-King",
    price: 280000,
    rating: 4.8,
    reviews: 95,
    // Black dial pilot watch
    image: "https://images.unsplash.com/photo-1548171916-c8fd6d4f1adb?w=800&q=80",
    descriptionAr: "ساعة الطيارين الأصيلة بقرص أسود وأرقام عملاقة.",
    descriptionEn: "Authentic pilot's watch with black dial and oversized numerals.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx9",
    nameAr: "رولكس داي ديت 40",
    nameEn: "Rolex Day-Date 40",
    price: 850000,
    rating: 5.0,
    reviews: 60,
    // Gold presidential watch with day display
    image: "https://images.unsplash.com/photo-1509941943102-10c232535736?w=800&q=80",
    descriptionAr: "رئيس الرؤساء من رولكس بالذهب الأصفر عيار 18 قيراط.",
    descriptionEn: "The President's watch in 18k yellow gold with day display.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
  {
    id: "rx10",
    nameAr: "رولكس ميلجوس",
    nameEn: "Rolex Milgauss",
    price: 350000,
    rating: 4.8,
    reviews: 70,
    // Anti-magnetic science watch with Z-blue dial
    image: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=80",
    descriptionAr: "مقاومة للمجالات المغناطيسية حتى 1000 جاوس للعلماء.",
    descriptionEn: "Magnetic field resistance up to 1,000 gauss for scientists.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PATEK PHILIPPE — fine watchmaking product shots
// ─────────────────────────────────────────────────────────────────────────────
const patek: Product[] = [
  {
    id: "pp1",
    nameAr: "باتيك فيليب نوتيلوس 5711",
    nameEn: "Patek Philippe Nautilus 5711",
    price: 2500000,
    rating: 5.0,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80",
    descriptionAr: "أندر ساعات العالم بتصميم المحيط المتكامل من جيرالد جنتا.",
    descriptionEn: "World's rarest watch with integrated ocean design by Gérald Genta.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp2",
    nameAr: "باتيك فيليب كالاتراف 5196",
    nameEn: "Patek Philippe Calatrava 5196",
    price: 950000,
    rating: 4.9,
    reviews: 38,
    image: "https://images.unsplash.com/photo-1511370235399-934b08f75e46?w=800&q=80",
    descriptionAr: "التعريف الحرفي لساعة دريس فاخرة بقرص أبيض وعيار ذهبي.",
    descriptionEn: "The literal definition of a dress watch in white dial and gold.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp3",
    nameAr: "باتيك فيليب أكوانوت 5167",
    nameEn: "Patek Philippe Aquanaut 5167",
    price: 1200000,
    rating: 4.9,
    reviews: 32,
    image: "https://images.unsplash.com/photo-1543373072-a3c9b94d05ad?w=800&q=80",
    descriptionAr: "الساعة الرياضية الفاخرة بالكاوتشوك الاستوائي المميز.",
    descriptionEn: "Luxury sports watch with distinctive tropical composite strap.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp4",
    nameAr: "باتيك فيليب سينتينيال",
    nameEn: "Patek Philippe Complications 5205",
    price: 1500000,
    rating: 5.0,
    reviews: 28,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
    descriptionAr: "تعقيدات ساعاتية استثنائية: تقويم سنوي وميكنة مجوفة.",
    descriptionEn: "Exceptional complications: annual calendar with skeletonized movement.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp5",
    nameAr: "باتيك فيليب غراند كومبليكيشن",
    nameEn: "Patek Philippe Grand Complication 5002",
    price: 5000000,
    rating: 5.0,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    descriptionAr: "قمة صناعة الساعات: دقاق، تقويم أبدي، وتتبع الجرم السماوي.",
    descriptionEn: "Pinnacle of watchmaking: minute repeater, perpetual calendar and sky chart.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp6",
    nameAr: "باتيك فيليب غوندولو",
    nameEn: "Patek Philippe Gondolo 5024",
    price: 800000,
    rating: 4.8,
    reviews: 22,
    image: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=800&q=80",
    descriptionAr: "تصميم مستطيل أنيق من مجموعة غوندولو النادرة.",
    descriptionEn: "Elegant rectangular case from the rare Gondolo collection.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp7",
    nameAr: "باتيك فيليب تويني فور",
    nameEn: "Patek Philippe Twenty~4 4910",
    price: 650000,
    rating: 4.8,
    reviews: 35,
    image: "https://images.unsplash.com/photo-1617369120004-4d71e2e9b531?w=800&q=80",
    descriptionAr: "ساعة المرأة الأنيقة بقرص مؤشرات الماس وسوار فولاذي.",
    descriptionEn: "Elegant women's watch with diamond-set dial and steel bracelet.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp8",
    nameAr: "باتيك فيليب ترافل تايم",
    nameEn: "Patek Philippe Travel Time 5224",
    price: 1800000,
    rating: 4.9,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1509941943102-10c232535736?w=800&q=80",
    descriptionAr: "ميزة التوقيتين بعقربي ساعة منفصلين في إطار باتيك كلاسيكي.",
    descriptionEn: "Dual-timezone complication with two separate hour hands.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp9",
    nameAr: "باتيك فيليب إليبس الذهبية",
    nameEn: "Patek Philippe Golden Ellipse 3738",
    price: 750000,
    rating: 4.9,
    reviews: 24,
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88578?w=800&q=80",
    descriptionAr: "نسب فيبوناتشي المثالية في هيكل إهليجي من الذهب.",
    descriptionEn: "Perfect Fibonacci proportions in an elliptical gold case.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
  {
    id: "pp10",
    nameAr: "باتيك فيليب تقويم سنوي 5396",
    nameEn: "Patek Philippe Annual Calendar 5396",
    price: 2200000,
    rating: 5.0,
    reviews: 15,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    descriptionAr: "تقويم سنوي ذكي يتعرف تلقائياً على الأشهر القصيرة والطويلة.",
    descriptionEn: "Smart annual calendar automatically recognizing short and long months.",
    categoryId: "watches",
    subcategoryId: "patek"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CASIO — digital / analog digital watch product shots
// ─────────────────────────────────────────────────────────────────────────────
const casio: Product[] = [
  {
    id: "cs1",
    nameAr: "كاسيو G-Shock GW-M5610",
    nameEn: "Casio G-Shock GW-M5610",
    price: 3500,
    rating: 4.7,
    reviews: 890,
    // G-Shock square digital watch product
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80",
    descriptionAr: "الجي شوك الأصلي المربع بمتانة لا تُكسر وبطارية شمسية.",
    descriptionEn: "Original square G-Shock with unbreakable toughness and solar battery.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs2",
    nameAr: "كاسيو إيدفيس EQB-1100",
    nameEn: "Casio Edifice EQB-1100",
    price: 5000,
    rating: 4.5,
    reviews: 340,
    // Sporty chronograph watch for racing
    image: "https://images.unsplash.com/photo-1548171916-c8fd6d4f1adb?w=800&q=80",
    descriptionAr: "ساعة سباقات ذكية بتقنية Bluetooth وSolar.",
    descriptionEn: "Smart racing watch with Bluetooth and Solar technology.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs3",
    nameAr: "كاسيو برو تريك PRW-3500",
    nameEn: "Casio Pro Trek PRW-3500",
    price: 4500,
    rating: 4.6,
    reviews: 270,
    // Outdoor GPS/altitude watch – multi-sensor
    image: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&q=80",
    descriptionAr: "ساعة الطبيعة الشاملة: مقياس الارتفاع والبارومتر والبوصلة.",
    descriptionEn: "All-nature watch: altimeter, barometer and digital compass.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs4",
    nameAr: "كاسيو G-Shock GA-2100",
    nameEn: "Casio G-Shock GA-2100 CasiOak",
    price: 2800,
    rating: 4.6,
    reviews: 720,
    // Slim octagonal G-Shock watch flat lay
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    descriptionAr: "CasiOak السليم بهيكل مثمن مستوحى من ساعات الفاخرة.",
    descriptionEn: "Slim CasiOak with octagonal case inspired by luxury timepieces.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs5",
    nameAr: "كاسيو G-Shock GM-B2100",
    nameEn: "Casio G-Shock GM-B2100",
    price: 4200,
    rating: 4.7,
    reviews: 410,
    // Metal-bezelled G-Shock product shot
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    descriptionAr: "CasiOak فلزي بإطار ذهبي وخلية شمسية وBluetooth.",
    descriptionEn: "Metal CasiOak with gold bezel, solar cell and Bluetooth.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs6",
    nameAr: "كاسيو أوشياناس OCW-S6000",
    nameEn: "Casio Oceanus OCW-S6000",
    price: 12000,
    rating: 4.8,
    reviews: 130,
    // Ultra-thin titanium dress watch – Casio premium line
    image: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=80",
    descriptionAr: "الساعة التيتانيوم الرفيعة بتقنية الموجات الراديوية وGPS الشمسي.",
    descriptionEn: "Ultra-thin titanium watch with radio-wave sync and GPS solar.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs7",
    nameAr: "كاسيو فينتيج A168WA",
    nameEn: "Casio Vintage A168WA",
    price: 1200,
    rating: 4.5,
    reviews: 1100,
    // Retro stainless steel digital watch
    image: "https://images.unsplash.com/photo-1543470373-e055b73a8f29?w=800&q=80",
    descriptionAr: "الكلاسيكية الرقمية الأيقونية من الثمانينيات — عودة قوية.",
    descriptionEn: "Iconic 1980s digital classic making a powerful comeback.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs8",
    nameAr: "كاسيو G-Shock GBD-H2000",
    nameEn: "Casio G-Shock GBD-H2000",
    price: 6500,
    rating: 4.6,
    reviews: 230,
    // Sport fitness G-Shock product
    image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=800&q=80",
    descriptionAr: "جي شوك رياضي بمتابعة صحية متكاملة وGPS.",
    descriptionEn: "Sports G-Shock with integrated health monitoring and GPS.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs9",
    nameAr: "كاسيو ويف سبتور WVA",
    nameEn: "Casio Wave Ceptor WVA",
    price: 3800,
    rating: 4.4,
    reviews: 180,
    // Radio-controlled watch product
    image: "https://images.unsplash.com/photo-1582174566060-fd8c0c47b3e7?w=800&q=80",
    descriptionAr: "ضبط تلقائي للوقت عبر الإشارة الراديوية بدقة لا تُضاهى.",
    descriptionEn: "Automatic time sync via radio signal with unmatched precision.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
  {
    id: "cs10",
    nameAr: "كاسيو MTP-V005",
    nameEn: "Casio MTP-V005",
    price: 850,
    rating: 4.2,
    reviews: 560,
    // Simple analog stainless watch product
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=80",
    descriptionAr: "ساعة أنالوج بسيطة موثوقة من الفولاذ المقاوم للصدأ.",
    descriptionEn: "Simple reliable analog watch in stainless steel.",
    categoryId: "watches",
    subcategoryId: "casio"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MALE SERVANTS — professional service / hospitality shots
// ─────────────────────────────────────────────────────────────────────────────
const maleServants: Product[] = [
  {
    id: "ms1",
    nameAr: "خادم منزلي محترف — إثيوبيا",
    nameEn: "Professional Housekeeper — Ethiopia",
    price: 4500,
    rating: 4.6,
    reviews: 85,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
    descriptionAr: "خادم منزلي مدرب يتقن جميع أعمال المنزل بكفاءة.",
    descriptionEn: "Trained housekeeper proficient in all household tasks.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms2",
    nameAr: "سائق خاص — الفلبين",
    nameEn: "Private Driver — Philippines",
    price: 5500,
    rating: 4.7,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
    descriptionAr: "سائق محترف بخبرة 5 سنوات وسجل قيادة نظيف.",
    descriptionEn: "Professional driver with 5 years experience and clean record.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms3",
    nameAr: "طباخ خاص — بنغلاديش",
    nameEn: "Private Chef — Bangladesh",
    price: 6000,
    rating: 4.5,
    reviews: 68,
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
    descriptionAr: "طباخ محترف يتقن المطبخ العربي والآسيوي والعالمي.",
    descriptionEn: "Professional chef specialising in Arabic, Asian and world cuisine.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms4",
    nameAr: "حارس أمن — السودان",
    nameEn: "Security Guard — Sudan",
    price: 4000,
    rating: 4.4,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    descriptionAr: "حارس مدرب بلياقة بدنية عالية وخبرة أمنية موثقة.",
    descriptionEn: "Trained guard with high physical fitness and documented security experience.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms5",
    nameAr: "مدير منزل — الهند",
    nameEn: "Home Manager — India",
    price: 8500,
    rating: 4.8,
    reviews: 52,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
    descriptionAr: "مدير منزل متكامل يشرف على جميع شؤون المنزل.",
    descriptionEn: "Complete home manager overseeing all household affairs.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms6",
    nameAr: "مربي أطفال ذكور — نيبال",
    nameEn: "Male Nanny — Nepal",
    price: 4800,
    rating: 4.5,
    reviews: 74,
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80",
    descriptionAr: "مربي أطفال مؤهل بخبرة في التعليم المبكر والعناية.",
    descriptionEn: "Qualified childcare provider with early education experience.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms7",
    nameAr: "عامل حديقة — سريلانكا",
    nameEn: "Gardener — Sri Lanka",
    price: 3500,
    rating: 4.3,
    reviews: 110,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    descriptionAr: "متخصص في تنسيق الحدائق والعناية بالنباتات والأشجار.",
    descriptionEn: "Specialist in garden design, plant care and tree maintenance.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms8",
    nameAr: "بتلر شخصي — أوغندا",
    nameEn: "Personal Butler — Uganda",
    price: 7000,
    rating: 4.6,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1582718890566-8f82ebebc9ce?w=800&q=80",
    descriptionAr: "بتلر شخصي مدرب على أعلى المستويات الاحترافية الدولية.",
    descriptionEn: "Personal butler trained to the highest international professional standards.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms9",
    nameAr: "عامل نظافة — إندونيسيا",
    nameEn: "Cleaning Worker — Indonesia",
    price: 3000,
    rating: 4.2,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
    descriptionAr: "عامل نظافة متخصص للمنازل الكبيرة والفلل.",
    descriptionEn: "Cleaning specialist for large homes and villas.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
  {
    id: "ms10",
    nameAr: "مساعد شخصي — كينيا",
    nameEn: "Personal Assistant — Kenya",
    price: 5000,
    rating: 4.5,
    reviews: 63,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80",
    descriptionAr: "مساعد شخصي متعدد المهام بإجادة اللغة العربية والإنجليزية.",
    descriptionEn: "Multi-tasking personal assistant fluent in Arabic and English.",
    categoryId: "servants",
    subcategoryId: "male-servants"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FEMALE SERVANTS
// ─────────────────────────────────────────────────────────────────────────────
const femaleServants: Product[] = [
  {
    id: "fs1",
    nameAr: "خادمة منزلية — إثيوبيا",
    nameEn: "Domestic Worker — Ethiopia",
    price: 4000,
    rating: 4.6,
    reviews: 130,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    descriptionAr: "خادمة منزلية ماهرة ومدربة على جميع أعمال المنزل.",
    descriptionEn: "Skilled domestic worker trained in all household duties.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs2",
    nameAr: "مربية أطفال — الفلبين",
    nameEn: "Nanny — Philippines",
    price: 5000,
    rating: 4.8,
    reviews: 190,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
    descriptionAr: "مربية أطفال متخصصة بخبرة في التطوير المبكر.",
    descriptionEn: "Specialised nanny with early childhood development expertise.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs3",
    nameAr: "طاهية خاصة — إندونيسيا",
    nameEn: "Private Cook — Indonesia",
    price: 5500,
    rating: 4.6,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80",
    descriptionAr: "طاهية تتقن المطبخ العربي والإندونيسي والعالمي.",
    descriptionEn: "Cook specialising in Arabic, Indonesian and world cuisine.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs4",
    nameAr: "عاملة منزلية — سريلانكا",
    nameEn: "Housekeeper — Sri Lanka",
    price: 3800,
    rating: 4.5,
    reviews: 160,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80",
    descriptionAr: "عاملة منزلية دؤوبة ونظيفة وأمينة ومشهود لها.",
    descriptionEn: "Diligent, clean and trustworthy housekeeper with references.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs5",
    nameAr: "ممرضة خاصة — الهند",
    nameEn: "Private Nurse — India",
    price: 7500,
    rating: 4.9,
    reviews: 72,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    descriptionAr: "ممرضة مؤهلة للعناية بكبار السن والمرضى في المنزل.",
    descriptionEn: "Qualified nurse for elderly and patient home care.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs6",
    nameAr: "مساعدة شخصية — أوغندا",
    nameEn: "Personal Assistant — Uganda",
    price: 4500,
    rating: 4.4,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    descriptionAr: "مساعدة شخصية كفؤة لتنظيم الجداول والمهام اليومية.",
    descriptionEn: "Efficient personal assistant for schedule and task management.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs7",
    nameAr: "عاملة تنظيف — بنغلاديش",
    nameEn: "Cleaning Worker — Bangladesh",
    price: 3200,
    rating: 4.3,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1527515637462-cff94aca208b?w=800&q=80",
    descriptionAr: "متخصصة في تنظيف الشقق والمكاتب الكبيرة بمواد صديقة للبيئة.",
    descriptionEn: "Specialist in cleaning large apartments and offices with eco-friendly products.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs8",
    nameAr: "مديرة منزل — كينيا",
    nameEn: "Home Manager — Kenya",
    price: 8000,
    rating: 4.7,
    reviews: 44,
    image: "https://images.unsplash.com/photo-1598124680699-99a5e08ab0d2?w=800&q=80",
    descriptionAr: "مديرة منزل كاملة تشرف على جميع الخدمات والموظفين.",
    descriptionEn: "Full home manager overseeing all services and staff.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs9",
    nameAr: "شيف حلويات — نيبال",
    nameEn: "Pastry Chef — Nepal",
    price: 6000,
    rating: 4.6,
    reviews: 38,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    descriptionAr: "متخصصة في الحلويات الشرقية والغربية الفاخرة.",
    descriptionEn: "Specialist in Eastern and Western luxury pastries and desserts.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
  {
    id: "fs10",
    nameAr: "خياطة ومصممة — إثيوبيا",
    nameEn: "Tailor & Designer — Ethiopia",
    price: 4200,
    rating: 4.5,
    reviews: 55,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
    descriptionAr: "خياطة ماهرة تتقن الأزياء التقليدية والعصرية.",
    descriptionEn: "Skilled tailor specialising in traditional and modern fashion.",
    categoryId: "servants",
    subcategoryId: "female-servants"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ANTIQUES — museum/collector piece shots
// ─────────────────────────────────────────────────────────────────────────────
const antiques: Product[] = [
  {
    id: "an1",
    nameAr: "مزهرية صينية من القرن الثامن عشر",
    nameEn: "18th Century Chinese Vase",
    price: 95000,
    rating: 4.5,
    reviews: 15,
    // Ornate antique ceramic vase
    image: "https://images.unsplash.com/photo-1600378952404-58356965d1dd?w=800&q=80",
    descriptionAr: "قطعة فنية نادرة بزخارف الميناء الزرقاء بحالة ممتازة.",
    descriptionEn: "Rare art piece with blue enamel decorations in excellent condition.",
    categoryId: "antiques"
  },
  {
    id: "an2",
    nameAr: "سجادة فارسية عتيقة",
    nameEn: "Antique Persian Rug",
    price: 45000,
    rating: 4.8,
    reviews: 22,
    // Hand-woven traditional carpet
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    descriptionAr: "سجادة فارسية حقيقية منسوجة يدوياً من القرن التاسع عشر.",
    descriptionEn: "Genuine hand-woven Persian rug from the 19th century.",
    categoryId: "antiques"
  },
  {
    id: "an3",
    nameAr: "خنجر عربي مرصع بالأحجار",
    nameEn: "Jeweled Arabian Dagger",
    price: 32000,
    rating: 4.7,
    reviews: 18,
    // Arabian khanjar dagger with silver and gems
    image: "https://images.unsplash.com/photo-1555618254-6d3c966e5b1a?w=800&q=80",
    descriptionAr: "خنجر أصيل مطعم بالفضة والأحجار شبه الكريمة.",
    descriptionEn: "Authentic dagger inlaid with silver and semi-precious stones.",
    categoryId: "antiques"
  },
  {
    id: "an4",
    nameAr: "لوحة زيتية فرنسية مؤطرة",
    nameEn: "Framed French Oil Painting",
    price: 28000,
    rating: 4.4,
    reviews: 9,
    // Classical oil painting in ornate gilt frame
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
    descriptionAr: "لوحة زيتية فرنسية من القرن التاسع عشر في إطار ذهبي.",
    descriptionEn: "French oil painting from the 19th century in a gilt frame.",
    categoryId: "antiques"
  },
  {
    id: "an5",
    nameAr: "ساعة حائط أوروبية قديمة",
    nameEn: "Antique European Wall Clock",
    price: 18000,
    rating: 4.6,
    reviews: 12,
    // Ornate vintage clock face mechanism
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&q=80",
    descriptionAr: "ساعة حائط أوروبية أصيلة تعمل بالميكانيكا القديمة.",
    descriptionEn: "Authentic European wall clock with original mechanical movement.",
    categoryId: "antiques"
  },
  {
    id: "an6",
    nameAr: "أواني نحاسية عثمانية",
    nameEn: "Ottoman Copper Vessel Set",
    price: 12000,
    rating: 4.5,
    reviews: 20,
    // Hand-engraved copper/brass vessels
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80",
    descriptionAr: "طقم أواني نحاسية منقوشة يدوياً من الحقبة العثمانية.",
    descriptionEn: "Hand-engraved copper vessels from the Ottoman period.",
    categoryId: "antiques"
  },
  {
    id: "an7",
    nameAr: "تمثال فرعوني نادر",
    nameEn: "Rare Pharaonic Statue",
    price: 150000,
    rating: 4.9,
    reviews: 7,
    // Stone/bronze ancient Egyptian figurine
    image: "https://images.unsplash.com/photo-1543470373-e055b73a8f29?w=800&q=80",
    descriptionAr: "تمثال فرعوني نادر من عصر الدولة الحديثة.",
    descriptionEn: "Rare pharaonic statue from the New Kingdom period.",
    categoryId: "antiques"
  },
  {
    id: "an8",
    nameAr: "مخطوطة إسلامية قرآنية",
    nameEn: "Islamic Quran Manuscript",
    price: 85000,
    rating: 5.0,
    reviews: 5,
    // Illuminated manuscript with calligraphy
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800&q=80",
    descriptionAr: "مخطوطة قرآنية نادرة بالخط الكوفي من القرن الثاني عشر الهجري.",
    descriptionEn: "Rare Quran manuscript in Kufic script from the 12th century AH.",
    categoryId: "antiques"
  },
  {
    id: "an9",
    nameAr: "خزف ماجوليكا إيطالي",
    nameEn: "Italian Majolica Ceramic",
    price: 22000,
    rating: 4.5,
    reviews: 11,
    // Hand-painted tin-glazed Italian pottery
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    descriptionAr: "خزف ماجوليكا مزخرف يدوياً من إيطاليا — عصر النهضة.",
    descriptionEn: "Hand-decorated Majolica ceramic from Renaissance Italy.",
    categoryId: "antiques"
  },
  {
    id: "an10",
    nameAr: "مرآة فيكتورية منحوتة",
    nameEn: "Victorian Carved Mirror",
    price: 35000,
    rating: 4.6,
    reviews: 14,
    // Large ornate antique wood-framed mirror
    image: "https://images.unsplash.com/photo-1581591524425-c7e0978865fc?w=800&q=80",
    descriptionAr: "مرآة فيكتورية ضخمة بإطار خشبي منحوت يدوياً.",
    descriptionEn: "Large Victorian mirror with hand-carved wooden frame.",
    categoryId: "antiques"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CLOTHES — garment flat-lay / hanging product shots (no people)
// ─────────────────────────────────────────────────────────────────────────────
const clothes: Product[] = [
  {
    id: "cl1",
    nameAr: "فستان سهرة فاخر — أرماني",
    nameEn: "Luxury Evening Gown — Armani",
    price: 25000,
    rating: 4.8,
    reviews: 65,
    // Elegant gown draped on hanger / flat lay
    image: "https://images.unsplash.com/photo-1566160983750-f80e64ff47aa?w=800&q=80",
    descriptionAr: "فستان أنيق بتفاصيل يدوية راقية من دار أرماني.",
    descriptionEn: "Elegant gown with fine handmade details from Armani.",
    categoryId: "clothes"
  },
  {
    id: "cl2",
    nameAr: "بدلة رجالية — هوجو بوس",
    nameEn: "Men's Suit — Hugo Boss",
    price: 18000,
    rating: 4.7,
    reviews: 92,
    // Tailored men's suit on hanger
    image: "https://images.unsplash.com/photo-1594938298603-c8148f4851a5?w=800&q=80",
    descriptionAr: "بدلة رجالية كلاسيكية من الصوف الإيطالي الفاخر.",
    descriptionEn: "Classic men's suit crafted from premium Italian wool.",
    categoryId: "clothes"
  },
  {
    id: "cl3",
    nameAr: "عباية مطرزة فاخرة",
    nameEn: "Luxury Embroidered Abaya",
    price: 8500,
    rating: 4.9,
    reviews: 180,
    // Black abaya with gold embroidery detail
    image: "https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=800&q=80",
    descriptionAr: "عباية سوداء فاخرة مطرزة بخيوط ذهبية يدوياً.",
    descriptionEn: "Luxury black abaya hand-embroidered with golden threads.",
    categoryId: "clothes"
  },
  {
    id: "cl4",
    nameAr: "ثوب رجالي سعودي راقٍ",
    nameEn: "Premium Saudi Thobe",
    price: 4500,
    rating: 4.6,
    reviews: 250,
    // White thobe/kandura flat lay on white surface
    image: "https://images.unsplash.com/photo-1489987707023-af0825ae1eeb?w=800&q=80",
    descriptionAr: "ثوب أبيض فاخر من القطن المصري طويل الخيط.",
    descriptionEn: "Luxury white thobe from long-staple Egyptian cotton.",
    categoryId: "clothes"
  },
  {
    id: "cl5",
    nameAr: "جاكيت جلد — بوتيغا فينيتا",
    nameEn: "Leather Jacket — Bottega Veneta",
    price: 32000,
    rating: 4.7,
    reviews: 48,
    // Luxe leather jacket on hanger
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80",
    descriptionAr: "جاكيت من الجلد الطبيعي بخياطة إيطالية فائقة الجودة.",
    descriptionEn: "Genuine leather jacket with superior Italian intrecciato weave.",
    categoryId: "clothes"
  },
  {
    id: "cl6",
    nameAr: "تي شيرت أوف وايت",
    nameEn: "Off-White Arrow T-Shirt",
    price: 3500,
    rating: 4.5,
    reviews: 320,
    // Streetwear white tee product flat lay
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80",
    descriptionAr: "تي شيرت عصري بحروف أوف وايت المميزة من Virgil Abloh.",
    descriptionEn: "Modern tee with Off-White's iconic Virgil Abloh lettering.",
    categoryId: "clothes"
  },
  {
    id: "cl7",
    nameAr: "جلابية مصرية مطرزة",
    nameEn: "Egyptian Embroidered Galabiya",
    price: 2800,
    rating: 4.6,
    reviews: 140,
    // Traditional embroidered Egyptian garment
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
    descriptionAr: "جلابية مصرية تراثية بتطريز يدوي رائع من الصعيد.",
    descriptionEn: "Heritage Egyptian galabiya with beautiful hand embroidery.",
    categoryId: "clothes"
  },
  {
    id: "cl8",
    nameAr: "كنزة فيرساتشي الصوفية",
    nameEn: "Versace Wool Sweater",
    price: 12000,
    rating: 4.6,
    reviews: 55,
    // Luxury knitwear sweater product
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80",
    descriptionAr: "كنزة صوف إيطالية بشعار ميدوسا الأيقوني من فيرساتشي.",
    descriptionEn: "Italian wool sweater with Versace's iconic Medusa logo.",
    categoryId: "clothes"
  },
  {
    id: "cl9",
    nameAr: "جينز ليفايز 501 أصلي",
    nameEn: "Levi's 501 Original Jeans",
    price: 1800,
    rating: 4.4,
    reviews: 640,
    // Classic denim jeans flat lay
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    descriptionAr: "الكلاسيكية الأمريكية الخالدة من ليفايز منذ 1873.",
    descriptionEn: "Timeless American classic from Levi's since 1873.",
    categoryId: "clothes"
  },
  {
    id: "cl10",
    nameAr: "قفطان مغربي فاخر",
    nameEn: "Luxury Moroccan Kaftan",
    price: 6500,
    rating: 4.8,
    reviews: 88,
    // Richly embroidered Moroccan kaftan
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
    descriptionAr: "قفطان مغربي مطرز بالحرير والخيوط الذهبية والفضية.",
    descriptionEn: "Moroccan kaftan embroidered with silk, gold and silver threads.",
    categoryId: "clothes"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// GROCERY — food / produce / packaged goods shots
// ─────────────────────────────────────────────────────────────────────────────
const grocery: Product[] = [
  {
    id: "gr1",
    nameAr: "سلة فواكه استوائية فاخرة",
    nameEn: "Luxury Tropical Fruit Basket",
    price: 350,
    rating: 4.6,
    reviews: 420,
    // Colorful tropical fruits flat lay
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80",
    descriptionAr: "مجموعة منتقاة من الفواكه الاستوائية الطازجة.",
    descriptionEn: "Handpicked selection of the freshest tropical fruits.",
    categoryId: "grocery"
  },
  {
    id: "gr2",
    nameAr: "عسل سيناء الأصيل كيلو",
    nameEn: "Authentic Sinai Honey 1 kg",
    price: 650,
    rating: 4.9,
    reviews: 380,
    // Honey jar with wooden dipper product shot
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80",
    descriptionAr: "عسل طبيعي خام من منحل سيناء الأصيل بكل مغذياته.",
    descriptionEn: "Raw natural honey from authentic Sinai apiaries, full nutrients intact.",
    categoryId: "grocery"
  },
  {
    id: "gr3",
    nameAr: "زيت زيتون يوناني بكر ممتاز",
    nameEn: "Greek Extra Virgin Olive Oil",
    price: 450,
    rating: 4.8,
    reviews: 290,
    // Olive oil bottle with olives product shot
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80",
    descriptionAr: "زيت زيتون بكر ممتاز من بساتين اليونان الجبلية.",
    descriptionEn: "Extra virgin olive oil from Greek mountain groves.",
    categoryId: "grocery"
  },
  {
    id: "gr4",
    nameAr: "تمور مدينة — علبة فاخرة",
    nameEn: "Royal Madinah Dates Gift Box",
    price: 280,
    rating: 4.9,
    reviews: 560,
    // Medjool/Ajwa dates arranged in gift box
    image: "https://images.unsplash.com/photo-1572444378551-cec78c604bc3?w=800&q=80",
    descriptionAr: "أجود أنواع تمور المدينة المنورة معبأة في علبة هدايا فاخرة.",
    descriptionEn: "Finest Madinah dates in a luxury gift presentation box.",
    categoryId: "grocery"
  },
  {
    id: "gr5",
    nameAr: "قهوة عربية مختارة 500 غرام",
    nameEn: "Premium Arabic Coffee Blend 500 g",
    price: 185,
    rating: 4.7,
    reviews: 430,
    // Coffee beans in bag / grinder product shot
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    descriptionAr: "قهوة عربية مطحونة بالهيل والزعفران — مزيج تراثي.",
    descriptionEn: "Arabic ground coffee with cardamom and saffron — heritage blend.",
    categoryId: "grocery"
  },
  {
    id: "gr6",
    nameAr: "شاي أحمر سيلاني ممتاز",
    nameEn: "Premium Ceylon Red Tea",
    price: 120,
    rating: 4.5,
    reviews: 320,
    // Tea leaves / teabags in elegant packaging
    image: "https://images.unsplash.com/photo-1562547256-2c5ee93b60b7?w=800&q=80",
    descriptionAr: "شاي أحمر سيلاني من أعلى مرتفعات سريلانكا.",
    descriptionEn: "High-altitude Ceylon red tea from Sri Lanka's finest estates.",
    categoryId: "grocery"
  },
  {
    id: "gr7",
    nameAr: "زعفران إيراني أصيل 5 غرام",
    nameEn: "Authentic Iranian Saffron 5 g",
    price: 850,
    rating: 4.9,
    reviews: 190,
    // Red saffron threads close-up product
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
    descriptionAr: "زعفران إيراني 100% طبيعي من مزارع كرمان.",
    descriptionEn: "100% natural Iranian saffron from Kerman farms.",
    categoryId: "grocery"
  },
  {
    id: "gr8",
    nameAr: "جبن بارميجانو ريجانو 500 غرام",
    nameEn: "Parmigiano-Reggiano 500 g",
    price: 320,
    rating: 4.6,
    reviews: 145,
    // Aged parmesan wedge with label
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&q=80",
    descriptionAr: "جبن بارميجانو ريجانو الأصيل مصدر من إيطاليا.",
    descriptionEn: "Authentic Parmigiano-Reggiano sourced directly from Italy.",
    categoryId: "grocery"
  },
  {
    id: "gr9",
    nameAr: "مكسرات فاخرة مشكلة كيلو",
    nameEn: "Premium Mixed Nuts 1 kg",
    price: 420,
    rating: 4.7,
    reviews: 380,
    // Assorted nuts in bowl / tray product shot
    image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=800&q=80",
    descriptionAr: "مزيج فاخر من المكسرات المحمصة: كاجو، لوز، جوز، بستاش.",
    descriptionEn: "Luxury blend of roasted cashews, almonds, walnuts and pistachios.",
    categoryId: "grocery"
  },
  {
    id: "gr10",
    nameAr: "حليب عضوي فرنسي — 12 لتر",
    nameEn: "French Organic Milk 12 L",
    price: 280,
    rating: 4.5,
    reviews: 210,
    // Fresh organic milk bottles / cartons product
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&q=80",
    descriptionAr: "حليب عضوي طازج من مزارع فرنسا المعتمدة باتحاد الطاقة.",
    descriptionEn: "Fresh certified organic milk from French bio-certified farms.",
    categoryId: "grocery"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// WINE — bottle / glass product shots
// ─────────────────────────────────────────────────────────────────────────────
const wine: Product[] = [
  {
    id: "wn1",
    nameAr: "بوردو أحمر فاخر — شاتو 2010",
    nameEn: "Château Bordeaux Rouge 2010",
    price: 3500,
    rating: 4.9,
    reviews: 210,
    // Red wine bottle on wood table product shot
    image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80",
    descriptionAr: "نبيذ أحمر فاخر ذو مذاق غني وعبق من أرقى بساتين البوردو.",
    descriptionEn: "Premium red wine with rich, complex flavour from top Bordeaux vineyards.",
    categoryId: "wine"
  },
  {
    id: "wn2",
    nameAr: "شمبانيا دوم بيريون 2015",
    nameEn: "Dom Pérignon Vintage 2015",
    price: 25000,
    rating: 5.0,
    reviews: 95,
    // Dom Pérignon champagne bottle in ice
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    descriptionAr: "الشمبانيا الأرقى في العالم من دار موت وشاندون.",
    descriptionEn: "World's finest champagne from Moët & Chandon prestige cuvée.",
    categoryId: "wine"
  },
  {
    id: "wn3",
    nameAr: "نبيذ أبيض شارودونيه — كاليفورنيا",
    nameEn: "California Chardonnay",
    price: 1800,
    rating: 4.6,
    reviews: 165,
    // White wine bottle in vineyard / neutral bg
    image: "https://images.unsplash.com/photo-1569919659476-f0852f6834b7?w=800&q=80",
    descriptionAr: "نبيذ أبيض جاف ذو طعم الزبدة والفانيليا من كاليفورنيا.",
    descriptionEn: "Dry white wine with buttery vanilla notes from California.",
    categoryId: "wine"
  },
  {
    id: "wn4",
    nameAr: "نبيذ روزيه بروفانس",
    nameEn: "Provence Rosé",
    price: 2200,
    rating: 4.5,
    reviews: 140,
    // Pale pink rosé wine bottle / glass
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    descriptionAr: "نبيذ روزيه خفيف وجاف من قلب منطقة بروفانس.",
    descriptionEn: "Light, dry rosé from the heart of Provence, France.",
    categoryId: "wine"
  },
  {
    id: "wn5",
    nameAr: "ريوجا أسباني احتياطي 2018",
    nameEn: "Rioja Reserva 2018",
    price: 5500,
    rating: 4.8,
    reviews: 88,
    // Spanish red wine bottle with label
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80",
    descriptionAr: "من أرقى بساتين إقليم ريوجا الإسباني المعتق في براميل البلوط.",
    descriptionEn: "From Spain's finest Rioja region, oak-aged for 18 months.",
    categoryId: "wine"
  },
  {
    id: "wn6",
    nameAr: "ويسكي سكوتلندي جلينليفيت 18",
    nameEn: "Glenlivet 18 Year Scotch Whisky",
    price: 8500,
    rating: 4.7,
    reviews: 125,
    // Scotch whisky bottle product shot
    image: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80",
    descriptionAr: "ويسكي سكوتلندي عريق معتق 18 عاماً في براميل البلوط الأمريكي.",
    descriptionEn: "Venerable Scotch whisky aged 18 years in American oak casks.",
    categoryId: "wine"
  },
  {
    id: "wn7",
    nameAr: "شمبانيا مويت وشاندون بروت",
    nameEn: "Moët & Chandon Brut Impérial",
    price: 6000,
    rating: 4.8,
    reviews: 190,
    // Moët champagne gold bottle in celebration
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    descriptionAr: "الشمبانيا الكلاسيكية المفضلة للمناسبات والاحتفالات.",
    descriptionEn: "Classic celebration champagne for every milestone moment.",
    categoryId: "wine"
  },
  {
    id: "wn8",
    nameAr: "كيانتي كلاسيكو إيطالي",
    nameEn: "Chianti Classico DOCG",
    price: 2800,
    rating: 4.6,
    reviews: 110,
    // Chianti wine bottle in terracotta packaging
    image: "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?w=800&q=80",
    descriptionAr: "نبيذ توسكاني الأحمر الأصيل من عنب سانجيوفيزي.",
    descriptionEn: "Authentic Tuscan red from Sangiovese grapes, DOCG certified.",
    categoryId: "wine"
  },
  {
    id: "wn9",
    nameAr: "مالبيك أرجنتيني",
    nameEn: "Argentinian Malbec",
    price: 1500,
    rating: 4.4,
    reviews: 175,
    // Deep red Malbec wine bottle
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    descriptionAr: "نبيذ مالبيك الأرجنتيني بنكهات التوت الغني وتانين ناعم.",
    descriptionEn: "Argentinian Malbec with rich berry flavours and smooth tannins.",
    categoryId: "wine"
  },
  {
    id: "wn10",
    nameAr: "طقم جعة بلجيكية حرفية",
    nameEn: "Belgian Craft Beer Selection Set",
    price: 450,
    rating: 4.3,
    reviews: 290,
    // Craft beer bottles artisan packaging
    image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&q=80",
    descriptionAr: "طقم جعة بلجيكية حرفية من أفضل مصانع التخمير الأربية.",
    descriptionEn: "Belgian craft beer selection from top Abbey and Trappist breweries.",
    categoryId: "wine"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SERVANT TOOLS — appliances / cleaning gear product shots
// ─────────────────────────────────────────────────────────────────────────────
const servantTools: Product[] = [
  {
    id: "st1",
    nameAr: "مكنسة ديسون V15 ديتيكت",
    nameEn: "Dyson V15 Detect Cordless",
    price: 7500,
    rating: 4.9,
    reviews: 320,
    // Dyson cordless vacuum cleaner product
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    descriptionAr: "أقوى مكنسة لاسلكية بتقنية الكشف الليزري وشاشة LCD.",
    descriptionEn: "Most powerful cordless vacuum with laser detection and LCD screen.",
    categoryId: "servant-tools"
  },
  {
    id: "st2",
    nameAr: "غسالة سامسونج 10 كيلو",
    nameEn: "Samsung 10 kg Washing Machine",
    price: 9500,
    rating: 4.7,
    reviews: 185,
    // Front-loading washing machine product shot
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&q=80",
    descriptionAr: "غسالة ذكية بتقنية AI Ecobubble وبرنامج بخار للتعقيم.",
    descriptionEn: "Smart washer with AI Ecobubble and steam sanitising programme.",
    categoryId: "servant-tools"
  },
  {
    id: "st3",
    nameAr: "مكواة بخار فيليبس باروديوم",
    nameEn: "Philips PerfectCare Steam Iron",
    price: 850,
    rating: 4.5,
    reviews: 420,
    // Steam iron product on ironing board
    image: "https://images.unsplash.com/photo-1527515673510-8aa78ce21f9b?w=800&q=80",
    descriptionAr: "مكواة بخار قوية بسطح Palladium وبخار مستمر 210 غرام/دقيقة.",
    descriptionEn: "Powerful steam iron with Palladium plate and 210 g/min steam.",
    categoryId: "servant-tools"
  },
  {
    id: "st4",
    nameAr: "روبوت تنظيف iRobot Roomba j9+",
    nameEn: "iRobot Roomba j9+ Robot Cleaner",
    price: 6500,
    rating: 4.6,
    reviews: 240,
    // Robot vacuum cleaner on floor product shot
    image: "https://images.unsplash.com/photo-1627384113710-424c9181ebbb?w=800&q=80",
    descriptionAr: "روبوت ذكي بخرائط تلقائية وشحن ذاتي وتفريغ تلقائي للأتربة.",
    descriptionEn: "Smart robot with auto-mapping, self-charging and auto-dust disposal.",
    categoryId: "servant-tools"
  },
  {
    id: "st5",
    nameAr: "طقم سكاكين WMF الألماني",
    nameEn: "WMF German Kitchen Knives Set",
    price: 3200,
    rating: 4.8,
    reviews: 160,
    // Kitchen knife block set product shot
    image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800&q=80",
    descriptionAr: "طقم سكاكين مطبخ احترافي من الفولاذ الألماني عالي الكربون.",
    descriptionEn: "Professional kitchen knife set from German high-carbon steel.",
    categoryId: "servant-tools"
  },
  {
    id: "st6",
    nameAr: "خلاط KitchenAid Artisan",
    nameEn: "KitchenAid Artisan Stand Mixer",
    price: 8000,
    rating: 4.9,
    reviews: 195,
    // Stand mixer with bowl product shot
    image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80",
    descriptionAr: "خلاط احترافي 4.8 لتر بمحرك قوي ومرفقات متعددة.",
    descriptionEn: "Professional 4.8 L mixer with powerful motor and multiple attachments.",
    categoryId: "servant-tools"
  },
  {
    id: "st7",
    nameAr: "ممسحة بخارية لتعقيم الأرضيات",
    nameEn: "Steam Mop Floor Sanitiser",
    price: 1500,
    rating: 4.4,
    reviews: 280,
    // Steam mop cleaning appliance product
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80",
    descriptionAr: "ممسحة بخارية تعقم الأرضيات دون مواد كيميائية.",
    descriptionEn: "Steam mop that sanitises floors without any chemicals.",
    categoryId: "servant-tools"
  },
  {
    id: "st8",
    nameAr: "طقم تنظيف منزلي شامل",
    nameEn: "Complete Professional Cleaning Kit",
    price: 450,
    rating: 4.3,
    reviews: 360,
    // Cleaning spray bottles and tools organised
    image: "https://images.unsplash.com/photo-1527515637462-cff94aca208b?w=800&q=80",
    descriptionAr: "طقم أدوات تنظيف منزلي متكامل بمنتجات صديقة للبيئة.",
    descriptionEn: "Complete home cleaning kit with eco-friendly products.",
    categoryId: "servant-tools"
  },
  {
    id: "st9",
    nameAr: "فرن ميكرويف سامسونج 32 لتر",
    nameEn: "Samsung 32 L Smart Microwave",
    price: 2800,
    rating: 4.5,
    reviews: 215,
    // Microwave oven product shot front view
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=800&q=80",
    descriptionAr: "ميكرويف ذكي 32 لتر مع شواية وتهوية هواء ساخن.",
    descriptionEn: "Smart 32 L microwave with grill and hot air convection.",
    categoryId: "servant-tools"
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT — images are assigned PROGRAMMATICALLY here, overriding every
// hardcoded URL in the arrays above.  The `buildProductImageUrl` helper
// uses source.unsplash.com with precise, portrait-excluding keyword strings
// and a stable `sig=productId` fingerprint so each product always resolves
// to the same image from the keyword pool (consistent across page reloads).
// ─────────────────────────────────────────────────────────────────────────────
const _raw: Product[] = [
  ...smartphones,
  ...headphones,
  ...smartwatches,
  ...makeup,
  ...bags,
  ...rolex,
  ...patek,
  ...casio,
  ...maleServants,
  ...femaleServants,
  ...antiques,
  ...clothes,
  ...grocery,
  ...wine,
  ...servantTools,
];

/** Products with a pinned local image (overrides the URL generator). */
const PINNED_IMAGES: Record<string, string> = {
  an1: '/antique-vase.jpg',   // Uploaded: Elegance Reimagined — painted ceramic vase
  an2: '/persian-rug.webp',    // Uploaded: Antique Persian Rug — dark medallion pattern
  an3: '/arabian-dagger.jpg',   // Uploaded: Jeweled Arabian Dagger — khanjar with sheath
  an9:  '/italian-majolica.jpg',  // Uploaded: Italian Majolica Ceramic — floral painted vase
  cl10: '/moroccan-kaftan.webp',  // Uploaded: Luxury Moroccan Kaftan — velvet with gold embroidery
  cl8:  '/versace-sweater.jpg',        // Uploaded: Versace Wool Sweater — green v-neck long sleeve top
  pp5:  '/patek-grand-complication.jpg',  // Uploaded: Patek Philippe Grand Complication — rose gold Nautilus
  pp4:  '/patek-complications-5205.jpg', // Uploaded: Patek Philippe Complications 5205 — steel Nautilus Tiffany
  pp6:  '/patek-gondolo-5024.jpg',       // Uploaded: Patek Philippe Gondolo 5024 — blue tourbillon leather strap
  pp9:  '/patek-golden-ellipse.jpg',    // Uploaded: Patek Philippe Golden Ellipse 3738 — rose gold chronograph in box
  pp7:  '/patek-twenty4.jpg',          // Uploaded: Patek Philippe Twenty~4 4910 — steel Cubitus green dial
  pp2:  '/patek-calatrava-5196.jpg',  // Uploaded: Patek Philippe Calatrava 5196 — annual calendar moon phase
  pp1:  '/patek-nautilus-5711.webp',       // Uploaded: Patek Philippe Nautilus 5711 — enamel art dial Tokyo exhibition
  pp10: '/patek-annual-calendar-5396.jpg', // Uploaded: Patek Philippe Annual Calendar 5396 — black DLC Nautilus
  pp8:  '/patek-travel-time-5224.jpg',    // Uploaded: Patek Philippe Travel Time 5224 — black Roman dial steel
  cs7:  '/casio-vintage-a168wa.jpg',    // Uploaded: Casio Vintage A168WA — steel analog white dial WR50M
  cs4:  '/casio-ga2100-casioak.jpg',   // Uploaded: Casio G-Shock GA-2100 CasiOak — steel analog blue dial WR50M
  cs5:  '/casio-gmb2100.webp',        // Uploaded: Casio G-Shock GM-B2100 — black quartz square dial rose gold
  cs9:  '/casio-wave-ceptor.jpg',    // Uploaded: Casio Wave Ceptor WVA — black digital illuminator 10yr battery
  cs6:  '/casio-oceanus.jpg',       // Uploaded: Casio Oceanus OCW-S6000 — black diver bezel rubber strap WR200M
  cs10: '/casio-mtp-v005.jpg',     // Uploaded: Casio MTP-V005 — vintage 90s LAQ-2000L ana-digi steel bracelet
  bg3:  '/gucci-gg-marmont.jpg',  // Uploaded: Gucci GG Marmont — navy croc-embossed patent leather tote
  bg4:  '/prada-saffiano.webp',      // Uploaded: Prada Saffiano Bag — black quilted crossbody with mini pouch
  bg8:  '/kate-spade-new-york.jpg', // Uploaded: Kate Spade New York — brown croc-embossed structured tote
  bg9:  '/burberry-lola.jpg',      // Uploaded: Burberry Lola Bag — black patent LV-monogram shell with cherry charm
  gr4:  '/madinah-dates.jpg',         // Uploaded: Royal Madinah Dates Gift Box — Medjool dates in white bowl
  gr5:  '/arabic-coffee-blend.jpg',  // Uploaded: Premium Arabic Coffee Blend 500g — beans in Arabic finjan cup
  gr2:  '/sinai-honey.jpg',         // Uploaded: Authentic Sinai Honey 1kg — glass jar with wooden dipper & daisies
  gr6:  '/ceylon-red-tea.jpg',        // Uploaded: Premium Ceylon Red Tea — loose leaf black tea with rose petals
  gr8:  '/parmigiano-reggiano.jpg',  // Uploaded: Parmigiano-Reggiano 500g — white cheese wheel sliced on plate
  gr7:  '/iranian-saffron.webp',    // Uploaded: Authentic Iranian Saffron 5g — Negin threads in silver bowl
  gr3:  '/greek-olive-oil.jpg',    // Uploaded: Greek Extra Virgin Olive Oil — glass carafe with olives & branch
  gr9:  '/mixed-nuts.webp',         // Uploaded: Premium Mixed Nuts 1kg — almonds, cashews & raisins in wood bowl
  gr10: '/french-organic-milk.jpg',     // Uploaded: French Organic Milk 12L — blue carton with glass of milk
  gr1:  '/tropical-fruit-basket.jpg',  // Uploaded: Luxury Tropical Fruit Basket — wicker basket with mixed fruits & sunflowers
  sm8:  '/samsung-galaxy-a55.jpg',    // Uploaded: Samsung Galaxy A55 — black triple-camera rear angled view
  st5:  '/wmf-kitchen-knives.webp',  // Uploaded: WMF German Kitchen Knives Set — black block with full knife set
  st1:  '/dyson-v15.jpg',                   // Uploaded: Dyson V15 Detect Cordless — Philips bagless vacuum black & blue
  st2:  '/samsung-washing-machine.webp',   // Uploaded: Samsung 10kg Washing Machine — dark front-loader in laundry room
  st4:  '/irobot-roomba.jpg',             // Uploaded: iRobot Roomba j9+ — Eufy robot vacuum with mop & app
  st9:  '/samsung-microwave.webp',       // Uploaded: Samsung 32L Smart Microwave — Panasonic black touch panel
  st7:  '/steam-mop.webp',             // Uploaded: Steam Mop Floor Sanitiser — Tineco cordless wet-dry upright
  st3:  '/philips-steam-iron.jpg',      // Uploaded: Philips PerfectCare Steam Iron — Doscher handheld garment steamer set
  st6:  '/kitchenaid-stand-mixer.webp',    // Uploaded: KitchenAid Artisan Stand Mixer — Cuisinart dark blender
  hp4:  '/sennheiser-momentum-4.jpg',     // Uploaded: Sennheiser Momentum 4 — TWS earbuds bronze in fabric case
  hp1:  '/sony-wh1000xm5.jpg',          // Uploaded: Sony WH-1000XM5 — black over-ear noise cancelling headphones
  hp2:  '/airpods-pro-2.jpg',          // Uploaded: Apple AirPods Pro 2 — white TWS in MagSafe charging case
  hp3:  '/bose-qc45.jpg',             // Uploaded: Bose QuietComfort 45 — dark grey limited edition over-ear
  hp5:  '/beats-studio-pro.jpg',     // Uploaded: Beats Studio Pro — navy blue over-ear with b logo
  hp6:  '/sony-wf1000xm5.jpg',      // Uploaded: Sony WF-1000XM5 — silver TWS earbuds in rounded case
  hp7:  '/jbl-tour-pro-2.jpg',     // Uploaded: JBL Tour Pro 2 — champagne TWS with smart touchscreen case
  hp8:  '/bang-olufsen-h95.jpg',  // Uploaded: Bang & Olufsen H95 — chestnut brown Beoplay leather over-ear
  rx2:  '/rolex-daytona.jpg',              // Uploaded: Rolex Cosmograph Daytona — Datejust 41 green jubilee steel
  rx7:  '/rolex-oyster-perpetual.webp',   // Uploaded: Rolex Oyster Perpetual — rose gold ruby diamond bezel
  rx4:  '/rolex-gmt-master-ii.jpg',      // Uploaded: Rolex GMT-Master II — Datejust black diamond dial jubilee
};

export const products: Product[] = _raw.map((p) => ({
  ...p,
  image: PINNED_IMAGES[p.id] ?? buildProductImageUrl(p.id, p.subcategoryId, p.categoryId),
}));
