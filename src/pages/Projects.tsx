import { Link } from 'react-router-dom';
import { Building2, Calendar, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import { projects } from '@/data/siteData';
import { getProductBySlug } from '@/data/productData';

export default function Projects() {
  useScrollReveal();

  return (
    <>
      <SEO
        title="Projects | Surya Furnitures - Industrial Furniture Installations"
        description="Explore our completed projects for leading industries and institutions across India. Industrial locker installations, warehouse racking and office furniture projects."
        path="/projects"
      />
      <section className="pt-16 lg:pt-20 bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
        <div className="container-page relative py-12 lg:py-16">
          <div className="eyebrow mb-4 text-accent-400">
            <span className="w-8 h-px bg-accent-400" />
            Our Work
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Projects
          </h1>
          <p className="text-base text-navy-200 max-w-2xl">
            A showcase of completed installations for leading industries and institutions across India.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-navy-50">
        <div className="container-page">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {projects.map((project, i) => (
                <div key={project.slug} className="card p-6 lg:p-8 reveal" style={{ transitionDelay: `${(i % 2) * 100}ms` }}>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
                      <Building2 className="w-3.5 h-3.5" />
                      {project.industry}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-50 text-navy-600 text-xs font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.completionYear}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-navy-800 mb-3">{project.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{project.description}</p>

                  <div className="mb-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-500 mb-3">Products Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.productsUsed.map((slug) => {
                        const product = getProductBySlug(slug);
                        return product ? (
                          <Link
                            key={slug}
                            to={`/products/${slug}`}
                            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-navy-50 border border-navy-100 text-xs font-medium text-navy-700 hover:bg-navy-100 transition-colors"
                          >
                            {product.name}
                          </Link>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
                    Discuss a similar project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 mb-4">Projects will be added soon.</p>
              <Link to="/contact" className="btn-primary">
                Discuss Your Project
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
