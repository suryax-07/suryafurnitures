import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, MessageCircle, Plus, Search, ShoppingCart, Trash2 } from 'lucide-react';
import SEO from '@/components/SEO';
import { categories, getCategoryById, getProductBySlug, products, type CategoryId } from '@/data/productData';
import { buildQuoteWhatsAppUrl } from '@/lib/whatsapp';

const QUOTE_STORAGE_KEY = 'surya-quote-builder';

interface QuoteLine {
  slug: string;
  quantity: number;
}

function readSavedQuote(): QuoteLine[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(QUOTE_STORAGE_KEY) ?? '[]');
    if (!Array.isArray(stored)) return [];

    return stored.flatMap((entry): QuoteLine[] => {
      if (typeof entry !== 'object' || entry === null) return [];
      const line = entry as Partial<QuoteLine>;
      if (
        typeof line.slug !== 'string' ||
        typeof line.quantity !== 'number' ||
        !Number.isFinite(line.quantity) ||
        !getProductBySlug(line.slug)
      ) {
        return [];
      }

      return [{ slug: line.slug, quantity: Math.min(999, Math.max(1, Math.floor(line.quantity))) }];
    });
  } catch {
    return [];
  }
}

function saveQuote(lines: QuoteLine[]): void {
  try {
    localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    return;
  }
}

export default function QuoteBuilder() {
  const [lines, setLines] = useState<QuoteLine[]>(readSavedQuote);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [requirements, setRequirements] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pendingProduct = searchParams.get('product');

  useEffect(() => {
    if (!pendingProduct) return;
    if (getProductBySlug(pendingProduct)) {
      setLines((current) =>
        current.some((line) => line.slug === pendingProduct)
          ? current
          : [...current, { slug: pendingProduct, quantity: 1 }]
      );
    }
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('product');
    setSearchParams(nextParams, { replace: true });
  }, [pendingProduct, searchParams, setSearchParams]);

  useEffect(() => {
    saveQuote(lines);
  }, [lines]);

  const matchingProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products
      .filter((product) => categoryFilter === 'all' || product.category === categoryFilter)
      .filter((product) => !term || product.name.toLowerCase().includes(term))
      .slice(0, 8);
  }, [categoryFilter, search]);

  const selectedProducts = lines.flatMap((line) => {
    const product = getProductBySlug(line.slug);
    return product ? [{ ...line, product }] : [];
  });

  const addProduct = (slug: string) => {
    setLines((current) =>
      current.some((line) => line.slug === slug)
        ? current
        : [...current, { slug, quantity: 1 }]
    );
  };

  const updateQuantity = (slug: string, quantity: number) => {
    const safeQuantity = Math.min(999, Math.max(1, Math.floor(quantity) || 1));
    setLines((current) => current.map((line) => (line.slug === slug ? { ...line, quantity: safeQuantity } : line)));
  };

  const removeProduct = (slug: string) => {
    setLines((current) => current.filter((line) => line.slug !== slug));
  };

  const whatsappUrl = selectedProducts.length
    ? buildQuoteWhatsAppUrl(selectedProducts, requirements)
    : undefined;

  return (
    <>
      <SEO
        title="Build a Quote | Surya Furnitures"
        description="Select industrial furniture products, set quantities and share your project requirements with Surya Furnitures."
        path="/quote"
      />
      <section className="pt-16 lg:pt-20 bg-navy-800">
        <div className="container-page py-12 lg:py-16">
          <div className="eyebrow mb-4 text-accent-400">
            <span className="w-8 h-px bg-accent-400" />
            Quotation Builder
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
            Build your product quote
          </h1>
          <p className="text-base text-navy-200 max-w-2xl">
            Choose the products you need, set quantities and share any project requirements.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-navy-50">
        <div className="container-page grid lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.8fr)] gap-8 lg:gap-12">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-5">
              <Search className="w-5 h-5 text-accent-600" />
              <h2 className="text-xl font-bold text-navy-800">Find products</h2>
            </div>

            <div className="grid sm:grid-cols-[minmax(0,1fr)_220px] gap-3 mb-4">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search product names"
                  className="w-full pl-10 pr-3 py-3 rounded-lg border border-navy-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
              </label>
              <label>
                <span className="sr-only">Filter by category</span>
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value as CategoryId | 'all')}
                  className="w-full px-3 py-3 rounded-lg border border-navy-200 bg-white text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-accent-500"
                >
                  <option value="all">All categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="divide-y divide-navy-200 border-y border-navy-200">
              {matchingProducts.length ? matchingProducts.map((product) => {
                const isAdded = lines.some((line) => line.slug === product.slug);
                const category = getCategoryById(product.category);
                return (
                  <div key={product.slug} className="flex items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy-800 truncate">{product.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{category?.shortName} · {product.material}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addProduct(product.slug)}
                      disabled={isAdded}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold bg-white border border-navy-200 text-navy-700 hover:border-accent-400 hover:text-accent-700 disabled:bg-navy-100 disabled:text-navy-400 disabled:cursor-default transition-colors"
                    >
                      {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      {isAdded ? 'Added' : 'Add'}
                    </button>
                  </div>
                );
              }) : (
                <p className="py-8 text-sm text-gray-500 text-center">No matching products found.</p>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-3">Showing up to 8 matches. Refine your search to find other products.</p>

            <div className="mt-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-xl font-bold text-navy-800">Your selection</h2>
                <span className="text-sm text-gray-500">{selectedProducts.length} item{selectedProducts.length === 1 ? '' : 's'}</span>
              </div>

              {selectedProducts.length ? (
                <ul className="divide-y divide-navy-200 border-y border-navy-200">
                  {selectedProducts.map(({ product, quantity }) => (
                    <li key={product.slug} className="flex flex-wrap sm:flex-nowrap items-center gap-4 py-4">
                      <img src={product.image} alt="" className="w-16 h-16 object-contain rounded-md bg-white border border-navy-100 p-2 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-navy-800">{product.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{product.material} · {product.size}</p>
                      </div>
                      <label className="flex items-center gap-2 text-xs font-medium text-navy-600">
                        Qty
                        <input
                          type="number"
                          min="1"
                          max="999"
                          step="1"
                          value={quantity}
                          onChange={(event) => updateQuantity(product.slug, Number(event.target.value))}
                          className="w-20 px-2 py-2 rounded-md border border-navy-200 bg-white text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-accent-500"
                          aria-label={`Quantity for ${product.name}`}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => removeProduct(product.slug)}
                        className="p-2 text-navy-400 hover:text-red-600 transition-colors"
                        aria-label={`Remove ${product.name}`}
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-8 border-y border-navy-200 text-center">
                  <ShoppingCart className="w-8 h-8 text-navy-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500 mb-3">Your quote list is empty.</p>
                  <Link to="/products" className="text-sm font-semibold text-accent-700 hover:text-accent-800">Browse products</Link>
                </div>
              )}
            </div>

            <label className="block mt-8">
              <span className="block text-sm font-semibold text-navy-800 mb-2">Project requirements <span className="font-normal text-gray-500">(optional)</span></span>
              <textarea
                value={requirements}
                onChange={(event) => setRequirements(event.target.value.slice(0, 600))}
                rows={4}
                placeholder="Custom dimensions, finish, delivery location or other requirements"
                className="w-full px-3 py-3 rounded-lg border border-navy-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 resize-y"
              />
              <span className="block text-right text-xs text-gray-400 mt-1">{requirements.length}/600</span>
            </label>
          </div>

          <aside className="self-start lg:sticky lg:top-24 bg-white border border-navy-200 rounded-xl p-5 lg:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-50 text-accent-700">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-navy-800">Quote summary</h2>
                <p className="text-xs text-gray-500">{selectedProducts.length} product{selectedProducts.length === 1 ? '' : 's'}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Your selected products, quantities and requirements will be prepared in a WhatsApp message for our team.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!whatsappUrl}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${
                whatsappUrl ? 'bg-[#25D366] hover:bg-green-600' : 'bg-navy-300 cursor-not-allowed'
              }`}
              onClick={(event) => { if (!whatsappUrl) event.preventDefault(); }}
            >
              <MessageCircle className="w-4 h-4" />
              Continue on WhatsApp
            </a>
            <p className="text-xs text-gray-400 mt-3 text-center">Review the message before sending.</p>
            {selectedProducts.length > 0 && (
              <button
                type="button"
                onClick={() => setLines([])}
                className="w-full mt-4 py-2 text-xs font-medium text-gray-500 hover:text-red-600 transition-colors"
              >
                Clear selection
              </button>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}