import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import type { Product } from '@/data/productData';
import { getCategoryById } from '@/data/productData';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { MessageCircle } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const category = getCategoryById(product.category);

  return (
    <div className="card group flex flex-col overflow-hidden">
      <Link to={`/products/${product.slug}`} className="block">
        <div className="aspect-[4/3] bg-navy-50 overflow-hidden flex items-center justify-center p-6 border-b border-navy-100">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
              (e.target as HTMLImageElement).parentElement!.innerHTML += '<div class="text-navy-300 text-sm text-center px-4">Image </div>';
            }}
          />
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-600 mb-1">
          {category?.shortName}
        </span>
        <Link to={`/products/${product.slug}`}>
          <h3 className="text-sm font-semibold text-navy-800 leading-snug mb-2 hover:text-brand-700 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="text-xs text-gray-500 space-y-0.5 mb-3 flex-1">
          <p><span className="font-medium text-navy-600">Material:</span> {product.material}</p>
          <p><span className="font-medium text-navy-600">Size:</span> {product.size}</p>
        </div>
        <div className="flex items-center gap-2 mt-auto">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-navy-50 text-navy-700 text-xs font-semibold hover:bg-navy-100 transition-colors"
          >
            Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to={`/quote?product=${product.slug}`}
            className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-accent-50 text-accent-700 text-xs font-semibold hover:bg-accent-100 transition-colors"
            aria-label={`Add ${product.name} to quote builder`}
            title="Add to quote builder"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
          </Link>
          <a
            href={buildWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:bg-green-600 transition-colors"
            aria-label={`Request quote for ${product.name} on WhatsApp`}
          >
            <MessageCircle className="w-3.5 h-3.5" fill="currentColor" stroke="none" />
          </a>
        </div>
      </div>
    </div>
  );
}
