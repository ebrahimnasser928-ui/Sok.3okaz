import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export function Home() {
  // Select some featured products
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="min-h-screen bg-background pt-20 pb-24">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] md:h-[60vh] bg-muted overflow-hidden flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold font-cairo text-foreground"
          >
            تسوق بكل رفاهية
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl font-outfit text-muted-foreground uppercase tracking-widest"
          >
            Experience Premium Shopping
          </motion.p>
        </div>
      </section>

      {/* Featured Categories Quick Links */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.slice(0,4).map((cat, i) => (
            <Link key={cat.id} href={`/category/${cat.slug}`}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="bg-card border border-border p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group text-center"
              >
                <h3 className="font-cairo font-bold text-xl mb-1 group-hover:text-primary transition-colors">{cat.nameAr}</h3>
                <p className="font-outfit text-xs text-muted-foreground">{cat.nameEn}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 mt-24">
        <div className="flex items-end justify-between mb-8" dir="rtl">
          <div>
            <h2 className="font-cairo font-bold text-3xl text-foreground">منتجات مختارة</h2>
            <p className="font-outfit text-muted-foreground mt-1" dir="ltr">Featured Products</p>
          </div>
          <button className="flex items-center gap-2 text-primary hover:text-primary/80 font-cairo font-semibold transition-colors">
            عرض الكل <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
