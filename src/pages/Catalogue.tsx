import { ExternalLink, FileText, Maximize2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import { COMPANY } from '@/lib/whatsapp';

export default function Catalogue() {
  useScrollReveal();
  const pdfUrl = COMPANY.cataloguePath;

  return (
    <>
      <SEO
        title="Product Catalogue | Surya Furnitures"
        description="View our complete product catalogue featuring industrial lockers, filing cabinets, storage racks, stainless steel products and industrial furniture."
        path="/catalogue"
      />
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
            View Our Catalogue
          </h1>
          <p className="text-base text-navy-200 max-w-2xl">
            View our complete range of industrial lockers, storage systems and steel furniture in our product catalogue.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-navy-50">
        <div className="container-page">
          {/* View action */}
          <div className="flex flex-wrap gap-3 mb-8">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <ExternalLink className="w-4 h-4" />
              View Full Catalogue
            </a>
          </div>

          {/* PDF Viewer */}
          <div className="bg-white rounded-2xl border border-navy-100 shadow-lg overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-navy-50 border-b border-navy-100">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent-500" />
                <span className="text-sm font-semibold text-navy-700">Surya Furnitures Product Catalogue</span>
              </div>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-navy-700 transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Expand</span>
              </a>
            </div>
            <div className="w-full" style={{ height: '75vh', minHeight: '500px' }}>
              <iframe
                src={pdfUrl}
                title="Surya Furnitures Catalogue"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          <p className="text-center text-sm text-gray-400 mt-4">
            The catalogue is available for viewing online.
          </p>
        </div>
      </section>
    </>
  );
}
