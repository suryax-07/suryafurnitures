import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ShoppingCart } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import ProductCard from '@/components/ProductCard';
import { products, categories, type CategoryId } from '@/data/productData';

export default function Products() {
  useScrollReveal();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>(
    (searchParams.get('category') as CategoryId) || 'all'
  );

  useEffect(() => {
    const cat = searchParams.get('category') as CategoryId | null;
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.applications.some((a) => a.toLowerCase().includes(q)) ||
          p.industries.some((i) => i.toLowerCase().includes(q)) ||
          p.material.toLowerCase().includes(q)
      );
    }
    return result;
  }, [query, activeCategory]);

  const setCategory = (cat: CategoryId | 'all') => {
    setActiveCategory(cat);
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <>
      <SEO
        title="Products | Industrial Lockers, Cabinets, Racks & Steel Furniture"
        description="Browse our complete range of industrial lockers, filing cabinets, storage racks, stainless steel products and industrial furniture. Request a quote via WhatsApp."
        path="/products"
      />
      {/* Header */}
      <section className="pt-16 lg:pt-20 bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
        <div className="container-page relative py-12 lg:py-16">
          <div className="eyebrow mb-4 text-accent-400">
            <span className="w-8 h-px bg-accent-400" />
            Product Catalogue
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Our Products
          </h1>
          <p className="text-base text-navy-200 max-w-2xl">
            {products.length} products across {categories.length} categories — industrial lockers, filing cabinets, storage racks, stainless steel products and industrial furniture.
          </p>
        </div>
      </section>

      {/* Search + Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white border-b border-navy-100 shadow-sm">
        <div className="container-page py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-300" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product name, category, industry or application..."
                className="w-full pl-12 pr-10 py-3 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            {/* Category filter - desktop */}
            <div className="hidden lg:flex items-center gap-2 overflow-x-auto no-scrollbar">
              <SlidersHorizontal className="w-4 h-4 text-navy-400 shrink-0" />
              <button
                onClick={() => setCategory('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === 'all' ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                }`}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat.id ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>
          </div>
          {/* Category filter - mobile */}
          <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar mt-3">
            <button
              onClick={() => setCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === 'all' ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-600'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.id ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-600'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-12 lg:py-16 bg-navy-50">
        <div className="container-page">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              Showing <span className="font-semibold text-navy-700">{filtered.length}</span> product{filtered.length !== 1 ? 's' : ''}
            </p>
            <Link to="/quote" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-700 hover:text-accent-800">
              <ShoppingCart className="w-4 h-4" />
              Build a Quote
            </Link>
          </div>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 mb-4">No products found matching your search.</p>
              <button
                onClick={() => { setQuery(''); setCategory('all'); }}
                className="btn-outline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
