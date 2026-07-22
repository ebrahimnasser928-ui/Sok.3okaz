import { useRoute, Link } from 'wouter';
import { categories, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'framer-motion';

export function SubcategoryPage() {
  const [match, params] = useRoute('/category/:slug/:sub');
  
  if (!match || !params) return null;

  const category = categories.find(c => c.slug === params.slug);
  const subcategory = category?.subcategories?.find(s => s.slug === params.sub);

  if (!category || !subcategory) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center text-center">
        <h1 className="font-cairo text-3xl font-bold">القسم غير موجود</h1>
        <p className="font-outfit mt-2">Subcategory not found</p>
        <Link href="/" className="mt-6 text-primary font-bold">العودة للرئيسية / Go Home</Link>
      </div>
    );
  }

  const subProducts = products.filter(
    p => p.categoryId === category.id && p.subcategoryId === subcategory.id
  );

  return (
    <div className="min-h-screen bg-background pt-20 pb-24">
      {/* Header */}
      <div className="relative h-48 md:h-64 overflow-hidden flex items-center justify-center">
        <img 
          src={subcategory.image} 
          alt={subcategory.nameEn}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
        
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-cairo text-foreground mb-2 drop-shadow-sm"
          >
            {subcategory.nameAr}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg font-outfit text-foreground/80 uppercase tracking-widest font-bold"
          >
            {subcategory.nameEn}
          </motion.p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {subProducts.length > 0 ? (
            subProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-muted-foreground">
              <p className="font-cairo text-xl mb-2">لا توجد منتجات حالياً</p>
              <p className="font-outfit">No products available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
