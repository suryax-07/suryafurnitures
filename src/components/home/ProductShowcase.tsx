import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories, getProductsByCategory } from '@/data/productData';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import DynamicIcon from '@/components/DynamicIcon';

export default function ProductShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-navy-50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Product Range"
          title="Complete Industrial Product Catalogue"
          subtitle="From industrial lockers to stainless steel products — explore our full range of manufactured steel furniture and storage systems."
        />

        <div className="space-y-16">
          {categories.map((category, catIdx) => {
            const catProducts = getProductsByCategory(category.id);
            return (
              <div key={category.id} className="reveal">
                {/* Category header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-navy-800 text-accent-400">
                      <DynamicIcon name={category.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl lg:text-2xl font-bold text-navy-800">{category.name}</h3>
                      <p className="text-sm text-gray-500">{category.description}</p>
                    </div>
                  </div>
                  <Link
                    to={`/products?category=${category.id}`}
                    className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800 transition-colors shrink-0 ml-4"
                  >
                    View All
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Products grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  {catProducts.slice(0, 4).map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>

                {/* Mobile View All */}
                <Link
                  to={`/products?category=${category.id}`}
                  className="sm:hidden mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
                >
                  View All {category.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {catIdx < categories.length - 1 && (
                  <div className="mt-16 h-px bg-navy-100" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
