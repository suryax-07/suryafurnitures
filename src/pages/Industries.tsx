import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import DynamicIcon from '@/components/DynamicIcon';
import ProductCard from '@/components/ProductCard';
import { industries } from '@/data/siteData';
import { getProductBySlug } from '@/data/productData';

export default function Industries() {
  useScrollReveal();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState<string | null>(searchParams.get('industry'));

  useEffect(() => {
    setSelected(searchParams.get('industry'));
  }, [searchParams]);

  const selectedIndustry = useMemo(
    () => industries.find((i) => i.name === selected),
    [selected]
  );

  const selectIndustry = (name: string) => {
    setSearchParams({ industry: name });
    setSelected(name);
  };

  const clearSelection = () => {
    setSearchParams({});
    setSelected(null);
  };

  const selectedProducts = useMemo(() => {
    if (!selectedIndustry) return [];
    return selectedIndustry.products
      .map((slug) => getProductBySlug(slug))
      .filter((p): p is NonNullable<typeof p> => p !== undefined);
  }, [selectedIndustry]);

  return (
    <>
      <SEO
        title="Industries Served | Surya Furnitures"
        description="We serve manufacturing industries, warehouses, schools, colleges, hospitals, hostels, government organizations, IT companies, laboratories and commercial buildings."
        path="/industries"
      />
      <section className="pt-16 lg:pt-20 bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
        <div className="container-page relative py-12 lg:py-16">
          <div className="eyebrow mb-4 text-accent-400">
            <span className="w-8 h-px bg-accent-400" />
            Industry Solutions
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Industries We Serve
          </h1>
          <p className="text-base text-navy-200 max-w-2xl">
            Specialized industrial furniture and storage solutions tailored to the unique requirements of each industry we serve.
          </p>
        </div>
      </section>

      {/* Industry cards */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {industries.map((industry, i) => {
              const isActive = selected === industry.name;
              return (
                <button
                  key={industry.name}
                  onClick={() => (isActive ? clearSelection() : selectIndustry(industry.name))}
                  className={`card group p-6 text-left reveal flex flex-col transition-all ${
                    isActive ? 'border-accent-400 ring-2 ring-accent-200' : ''
                  }`}
                  style={{ transitionDelay: `${(i % 3) * 80}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-300 ${
                      isActive ? 'bg-accent-500 text-white' : 'bg-navy-50 text-navy-700 group-hover:bg-accent-500 group-hover:text-white'
                    }`}>
                      <DynamicIcon name={industry.icon} className="w-6 h-6" />
                    </div>
                    <ChevronDown className={`w-5 h-5 text-navy-300 transition-transform ${isActive ? 'rotate-180' : ''}`} />
                  </div>
                  <h3 className="text-lg font-bold text-navy-800 mb-2">{industry.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{industry.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected industry products */}
      {selectedIndustry && selectedProducts.length > 0 && (
        <section className="py-12 lg:py-16 bg-navy-50">
          <div className="container-page">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-600">Recommended for</span>
                <h2 className="text-xl lg:text-2xl font-bold text-navy-800">{selectedIndustry.name}</h2>
              </div>
              <button onClick={clearSelection} className="text-sm text-gray-500 hover:text-navy-700">
                Clear
              </button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {selectedProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
