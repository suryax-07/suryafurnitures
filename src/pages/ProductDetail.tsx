import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MessageCircle,
  Download,
  CheckCircle2,
  Phone,
  Mail,
  ChevronRight,
  Layers,
  Ruler,
  Palette,
  Paintbrush,
  Tag,
  Factory,
  Clock,
  ShoppingCart,
} from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import { getProductBySlug, getCategoryById, getRelatedProducts, type Product } from '@/data/productData';
import { COMPANY, buildWhatsAppUrl, buildTelUrl, buildMailtoUrl, downloadDatasheet } from '@/lib/whatsapp';
import ProductCard from '@/components/ProductCard';

const RECENTLY_VIEWED_KEY = 'surya-recently-viewed';

function getRecentlyViewed(currentSlug: string): Product[] {
  try {
    const stored = localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (!stored) return [];
    const slugs: string[] = JSON.parse(stored);
    return slugs
      .filter((s) => s !== currentSlug)
      .map((s) => getProductBySlug(s))
      .filter((p): p is Product => p !== undefined)
      .slice(0, 4);
  } catch {
    return [];
  }
}

function addToRecentlyViewed(slug: string) {
  try {
    const stored = localStorage.getItem(RECENTLY_VIEWED_KEY);
    const slugs: string[] = stored ? JSON.parse(stored) : [];
    const filtered = slugs.filter((s) => s !== slug);
    filtered.unshift(slug);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(filtered.slice(0, 8)));
  } catch {
    // ignore
  }
}

export default function ProductDetail() {
  useScrollReveal();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  const product = slug ? getProductBySlug(slug) : undefined;

  useEffect(() => {
    if (slug) {
      addToRecentlyViewed(slug);
      setRecentlyViewed(getRecentlyViewed(slug));
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-navy-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-800 mb-4">Product Not Found</h1>
          <Link to="/products" className="btn-primary">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  const category = getCategoryById(product.category);
  const related = getRelatedProducts(product, 4);

  const specs = [
    { icon: 'Layers', label: 'Material', value: product.material },
    { icon: 'Ruler', label: 'Size', value: product.size },
    ...(product.color ? [{ icon: 'Palette', label: 'Color', value: product.color }] : []),
    ...(product.finish ? [{ icon: 'Paintbrush', label: 'Finish', value: product.finish }] : []),
    { icon: 'Tag', label: 'Price', value: product.price },
    ...(product.capacity ? [{ icon: 'Factory', label: 'Capacity', value: product.capacity }] : []),
  ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: category?.name,
    brand: { '@type': 'Brand', name: 'Surya Furnitures' },
    manufacturer: { '@type': 'Organization', name: 'Surya Furnitures' },
    material: product.material,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Surya Furnitures' },
    },
  };

  return (
    <>
      <SEO
        title={`${product.name} | ${category?.name} | Surya Furnitures`}
        description={product.description}
        path={`/products/${product.slug}`}
        type="product"
        structuredData={structuredData}
      />

      {/* Breadcrumb */}
      <div className="pt-20 bg-navy-50 border-b border-navy-100">
        <div className="container-page py-4">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 flex-wrap">
            <Link to="/" className="hover:text-brand-700">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/products" className="hover:text-brand-700">Products</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to={`/products?category=${product.category}`} className="hover:text-brand-700">
              {category?.name}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-navy-700 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product main */}
      <section className="py-8 lg:py-12 bg-white">
        <div className="container-page">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image */}
            <div className="reveal">
              <div className="aspect-square bg-navy-50 rounded-2xl border border-navy-100 flex items-center justify-center p-8 lg:p-12 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML +=
                      '<div class="text-center text-navy-300"><Factory class="w-16 h-16 mx-auto mb-3 opacity-50" /><p class="text-sm">Product image </p></div>';
                  }}
                />
              </div>
            </div>

            {/* Info */}
            <div className="reveal">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2 block">
                {category?.name}
              </span>
              <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-navy-800 leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

              {/* Quick specs */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex items-center gap-3 p-3 rounded-lg bg-navy-50 border border-navy-100">
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white text-navy-600 shrink-0">
                      {spec.icon === 'Layers' && <Layers className="w-4 h-4" />}
                      {spec.icon === 'Ruler' && <Ruler className="w-4 h-4" />}
                      {spec.icon === 'Palette' && <Palette className="w-4 h-4" />}
                      {spec.icon === 'Paintbrush' && <Paintbrush className="w-4 h-4" />}
                      {spec.icon === 'Tag' && <Tag className="w-4 h-4" />}
                      {spec.icon === 'Factory' && <Factory className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{spec.label}</div>
                      <div className="text-sm font-medium text-navy-700 truncate">{spec.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-6">
                <a
                  href={buildWhatsAppUrl(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 sm:flex-none"
                >
                  <MessageCircle className="w-4 h-4" fill="currentColor" stroke="none" />
                  Request Quote for This Product
                </a>
                <Link to={`/quote?product=${product.slug}`} className="btn-outline flex-1 sm:flex-none">
                  <ShoppingCart className="w-4 h-4" />
                  Add to Quote Builder
                </Link>
                <button onClick={() => downloadDatasheet(product)} className="btn-outline">
                  <Download className="w-4 h-4" />
                  Datasheet
                </button>
              </div>

              {/* Contact options */}
              <div className="flex flex-wrap gap-4 pt-6 border-t border-navy-100">
                <a href={buildTelUrl()} className="flex items-center gap-2 text-sm text-navy-600 hover:text-brand-700 transition-colors">
                  <Phone className="w-4 h-4 text-accent-500" />
                  {COMPANY.phone}
                </a>
                <a href={buildMailtoUrl(`Inquiry: ${product.name}`)} className="flex items-center gap-2 text-sm text-navy-600 hover:text-brand-700 transition-colors">
                  <Mail className="w-4 h-4 text-accent-500" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Applications */}
      <section className="py-12 lg:py-16 bg-navy-50">
        <div className="container-page">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Features */}
            <div className="reveal">
              <h2 className="text-xl lg:text-2xl font-bold text-navy-800 mb-6">Product Features</h2>
              <div className="space-y-3">
                {product.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications */}
            <div className="reveal">
              <h2 className="text-xl lg:text-2xl font-bold text-navy-800 mb-6">Applications</h2>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-white border border-navy-100 text-sm font-medium text-navy-700"
                  >
                    {app}
                  </span>
                ))}
              </div>

              <h3 className="text-base font-bold text-navy-800 mt-8 mb-4">Industries Served</h3>
              <div className="flex flex-wrap gap-2">
                {product.industries.map((ind) => (
                  <Link
                    key={ind}
                    to={`/industries?industry=${encodeURIComponent(ind)}`}
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-50 border border-brand-100 text-sm font-medium text-brand-700 hover:bg-brand-100 transition-colors"
                  >
                    {ind}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container-page">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl lg:text-2xl font-bold text-navy-800 mb-6 text-center">Technical Specifications</h2>
            <div className="rounded-xl border border-navy-100 overflow-hidden">
              <table className="w-full">
                <tbody className="divide-y divide-navy-100">
                  <tr className="bg-navy-50">
                    <td className="px-5 py-4 text-sm font-semibold text-navy-700 w-1/3">Product Name</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{product.name}</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 text-sm font-semibold text-navy-700">Category</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{category?.name}</td>
                  </tr>
                  <tr className="bg-navy-50">
                    <td className="px-5 py-4 text-sm font-semibold text-navy-700">Material</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{product.material}</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 text-sm font-semibold text-navy-700">Size</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{product.size}</td>
                  </tr>
                  {product.color && (
                    <tr className="bg-navy-50">
                      <td className="px-5 py-4 text-sm font-semibold text-navy-700">Color</td>
                      <td className="px-5 py-4 text-sm text-gray-600">{product.color}</td>
                    </tr>
                  )}
                  {product.finish && (
                    <tr>
                      <td className="px-5 py-4 text-sm font-semibold text-navy-700">Finish</td>
                      <td className="px-5 py-4 text-sm text-gray-600">{product.finish}</td>
                    </tr>
                  )}
                  <tr className="bg-navy-50">
                    <td className="px-5 py-4 text-sm font-semibold text-navy-700">Price</td>
                    <td className="px-5 py-4 text-sm text-accent-600 font-semibold">{product.price}</td>
                  </tr>
                  {product.capacity && (
                    <tr>
                      <td className="px-5 py-4 text-sm font-semibold text-navy-700">Capacity</td>
                      <td className="px-5 py-4 text-sm text-gray-600">{product.capacity}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-12 lg:py-16 bg-navy-50">
          <div className="container-page">
            <h2 className="text-xl lg:text-2xl font-bold text-navy-800 mb-6">Related Products</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="container-page">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-5 h-5 text-navy-400" />
              <h2 className="text-xl lg:text-2xl font-bold text-navy-800">Recently Viewed</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky WhatsApp bar - mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-navy-100 p-3 shadow-lg">
        <a
          href={buildWhatsAppUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#25D366] text-white font-semibold text-sm"
        >
          <MessageCircle className="w-5 h-5" fill="currentColor" stroke="none" />
          Request Quote for This Product
        </a>
      </div>
    </>
  );
}
