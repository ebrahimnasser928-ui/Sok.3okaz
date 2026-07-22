import { useRoute, Link } from 'wouter';
import { categories, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'framer-motion';

export function CategoryPage() {
  const [match, params] = useRoute('/category/:slug');
  
  if (!match || !params) return null;

  const category = categories.find(c => c.slug === params.slug);

  if (!category) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center text-center">
        <h1 className="font-cairo text-3xl font-bold">القسم غير موجود</h1>
        <p className="font-outfit mt-2">Category not found</p>
        <Link href="/" className="mt-6 text-primary font-bold">العودة للرئيسية / Go Home</Link>
      </div>
    );
  }

  const hasSubcategories = category.subcategories && category.subcategories.length > 0;

  // If no subcategories, show products directly
  const categoryProducts = products.filter(p => p.categoryId === category.id);

  return (
    <div className="min-h-screen bg-background pt-20 pb-24">
      {/* Category Header */}
      <div className="bg-primary/5 py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold font-cairo text-foreground mb-2"
          >
            {category.nameAr}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg font-outfit text-muted-foreground uppercase tracking-widest"
          >
            {category.nameEn}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        {hasSubcategories ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" dir="rtl">
            {category.subcategories!.map((sub, i) => (
              <Link key={sub.id} href={`/category/${category.slug}/${sub.slug}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-lg"
                >
                  <img 
                    src={sub.image} 
                    alt={sub.nameEn}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-right">
                    <h3 className="font-cairo font-bold text-3xl mb-1">{sub.nameAr}</h3>
                    <p className="font-outfit font-light tracking-wider text-white/80" dir="ltr">{sub.nameEn}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.length > 0 ? (
              categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-muted-foreground">
                <p className="font-cairo text-xl mb-2">لا توجد منتجات حالياً</p>
                <p className="font-outfit">No products available</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
