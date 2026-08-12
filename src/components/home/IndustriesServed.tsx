import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { industries } from '@/data/siteData';
import SectionHeading from '@/components/SectionHeading';
import DynamicIcon from '@/components/DynamicIcon';

export default function IndustriesServed() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industries Served"
          title="Solutions For Every Industry"
          subtitle="We serve a diverse range of industries with specialized storage and furniture solutions tailored to their unique requirements."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {industries.map((industry, i) => (
            <Link
              key={industry.name}
              to={`/industries?industry=${encodeURIComponent(industry.name)}`}
              className="card group p-6 reveal flex flex-col"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-navy-50 text-navy-700 group-hover:bg-accent-500 group-hover:text-white transition-colors duration-300">
                  <DynamicIcon name={industry.icon} className="w-6 h-6" />
                </div>
                <ArrowRight className="w-5 h-5 text-navy-300 group-hover:text-accent-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-navy-800 mb-2 group-hover:text-brand-700 transition-colors">
                {industry.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{industry.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
