import { whyChooseUs } from '@/data/siteData';
import SectionHeading from '@/components/SectionHeading';
import DynamicIcon from '@/components/DynamicIcon';

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Surya Furnitures Advantage"
          subtitle="Three decades of industrial manufacturing expertise, delivering quality you can trust."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {whyChooseUs.map((item, i) => (
            <div
              key={item.title}
              className="reveal group p-6 rounded-xl border border-navy-100 hover:border-accent-300 hover:shadow-lg transition-all duration-300"
              style={{ transitionDelay: `${(i % 4) * 80}ms` }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-600 mb-4 group-hover:bg-accent-500 group-hover:text-white transition-colors duration-300">
                <DynamicIcon name={item.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-navy-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
