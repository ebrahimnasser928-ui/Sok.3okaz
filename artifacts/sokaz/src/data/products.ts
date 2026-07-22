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
      { id: "smartwatches", slug: "smartwatches", nameAr: "ساعات ذكية", nameEn: "Smartwatches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80" }
    ]
  },
  {
    id: "women",
    slug: "women-arena",
    nameAr: "عالم المرأة",
    nameEn: "Women Arena",
    subcategories: [
      { id: "makeup", slug: "makeup", nameAr: "مكياج", nameEn: "Makeup", image: "https://images.unsplash.com/photo-1522335155562-b9e38e6d1945?w=800&q=80" },
      { id: "bags", slug: "bags", nameAr: "حقائب", nameEn: "Bags", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80" }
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
      { id: "male", slug: "male-servants", nameAr: "خدم ذكور", nameEn: "Male Servants", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80" },
      { id: "female", slug: "female-servants", nameAr: "خادمات إناث", nameEn: "Female Servants", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80" }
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
    image: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&q=80"
  }
];

export const products: Product[] = [
  // Tech - Smartphones
  {
    id: "p1",
    nameAr: "آيفون 15 برو ماكس",
    nameEn: "iPhone 15 Pro Max",
    price: 5200,
    rating: 4.9,
    reviews: 1240,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800&q=80",
    descriptionAr: "أحدث هواتف أبل مع معالج جبار وكاميرا استثنائية وإطار من التيتانيوم.",
    descriptionEn: "The latest Apple smartphone with a powerful processor, exceptional camera, and titanium frame.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  {
    id: "p2",
    nameAr: "سامسونج جالكسي S24 ألترا",
    nameEn: "Samsung Galaxy S24 Ultra",
    price: 4800,
    rating: 4.8,
    reviews: 950,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80",
    descriptionAr: "شاشة مذهلة وقلم S Pen مدمج وكاميرا بدقة 200 ميجابكسل.",
    descriptionEn: "Stunning display, built-in S Pen, and a 200MP camera.",
    categoryId: "tech",
    subcategoryId: "smartphones"
  },
  
  // Tech - Headphones
  {
    id: "p3",
    nameAr: "سوني WH-1000XM5",
    nameEn: "Sony WH-1000XM5",
    price: 1400,
    rating: 4.7,
    reviews: 820,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    descriptionAr: "أفضل سماعات عزل ضوضاء في السوق مع جودة صوت استثنائية.",
    descriptionEn: "Best noise-canceling headphones in the market with exceptional sound quality.",
    categoryId: "tech",
    subcategoryId: "headphones"
  },

  // Women - Makeup
  {
    id: "p4",
    nameAr: "مجموعة مكياج شانيل",
    nameEn: "Chanel Makeup Set",
    price: 850,
    rating: 4.9,
    reviews: 310,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    descriptionAr: "مجموعة فاخرة تحتوي على أحمر شفاه، ماسكارا وبودرة أساس.",
    descriptionEn: "Luxury set containing lipstick, mascara, and foundation powder.",
    categoryId: "women",
    subcategoryId: "makeup"
  },
  
  // Watches - Rolex
  {
    id: "p5",
    nameAr: "رولكس صبمارينر ديت",
    nameEn: "Rolex Submariner Date",
    price: 45000,
    rating: 5.0,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80",
    descriptionAr: "الساعة الأيقونية للغواصين بهيكل من الفولاذ المقاوم للصدأ.",
    descriptionEn: "The iconic diver's watch with a stainless steel case.",
    categoryId: "watches",
    subcategoryId: "rolex"
  },

  // Antiques
  {
    id: "p6",
    nameAr: "مزهرية عتيقة من القرن الثامن عشر",
    nameEn: "18th Century Antique Vase",
    price: 12500,
    rating: 4.5,
    reviews: 15,
    image: "https://images.unsplash.com/photo-1600378952404-58356965d1dd?w=800&q=80",
    descriptionAr: "قطعة فنية نادرة بحالة ممتازة تناسب القصور.",
    descriptionEn: "A rare artistic piece in excellent condition suitable for palaces.",
    categoryId: "antiques"
  },
  
  // Clothes
  {
    id: "p7",
    nameAr: "فستان سهرة فاخر",
    nameEn: "Luxury Evening Gown",
    price: 3200,
    rating: 4.8,
    reviews: 65,
    image: "https://images.unsplash.com/photo-1566160983750-f80e64ff47aa?w=800&q=80",
    descriptionAr: "فستان أنيق بتفاصيل يدوية راقية.",
    descriptionEn: "Elegant gown with fine handmade details.",
    categoryId: "clothes"
  },
  
  // Grocery
  {
    id: "p8",
    nameAr: "سلة فواكه استوائية",
    nameEn: "Tropical Fruit Basket",
    price: 150,
    rating: 4.6,
    reviews: 420,
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80",
    descriptionAr: "مجموعة منتقاة من الفواكه الاستوائية الطازجة.",
    descriptionEn: "A handpicked selection of fresh tropical fruits.",
    categoryId: "grocery"
  },
  
  // Wine
  {
    id: "p9",
    nameAr: "نبيذ أحمر معتق شاتو 2010",
    nameEn: "Vintage Red Wine Chateau 2010",
    price: 450,
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80",
    descriptionAr: "نبيذ أحمر فاخر ذو مذاق غني.",
    descriptionEn: "Luxury red wine with a rich taste.",
    categoryId: "wine"
  }
];
