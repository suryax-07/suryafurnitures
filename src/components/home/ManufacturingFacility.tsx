import { MapPin } from 'lucide-react';
import { manufacturingSteps } from '@/data/siteData';
import SectionHeading from '@/components/SectionHeading';
import DynamicIcon from '@/components/DynamicIcon';
import { COMPANY } from '@/lib/whatsapp';

export default function ManufacturingFacility() {
  return (
    <section className="py-16 lg:py-24 bg-navy-50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Facility"
          title="Manufacturing Excellence"
          subtitle="Our state-of-the-art manufacturing facility ensures precision, quality and durability in every product we build."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {manufacturingSteps.map((step, i) => (
            <div
              key={step.title}
              className="card p-6 reveal group"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-800 text-accent-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <DynamicIcon name={step.icon} className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-navy-800 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 mt-8">
          <div className="card overflow-hidden h-64 sm:h-80">
            <iframe
              title="Surya Furnitures manufacturing facility location"
              src={`https://www.google.com/maps?q=${COMPANY.coordinates.lat},${COMPANY.coordinates.lng}&z=15&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
          <div className="card p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-accent-50 text-accent-600">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">Visit Our Facility</p>
                <h3 className="text-lg font-bold text-navy-800">Surya Furnitures</h3>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">{COMPANY.address}</p>
            <p className="text-xs font-medium text-navy-600">Coordinates: {COMPANY.coordinates.lat.toFixed(6)}, {COMPANY.coordinates.lng.toFixed(6)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
