import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Award, Factory, Users, Wrench } from 'lucide-react';
import { stats, whyChooseUs } from '@/data/siteData';
import DynamicIcon from '@/components/DynamicIcon';
import { COMPANY } from '@/lib/whatsapp';

export default function About() {
  useScrollReveal();

  return (
    <>
      <SEO
        title="About Us | Surya Furnitures - 15+ Years Industrial Manufacturer"
        description="Learn about Surya Furnitures — 15+ years of manufacturing excellence in industrial lockers, storage systems and steel furniture serving industries across India."
        path="/about"
      />
      {/* Hero */}
      <section className="pt-16 lg:pt-20 bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
        <div className="container-page relative py-16 lg:py-24">
          <div className="max-w-3xl">
            <div className="eyebrow mb-4 text-accent-400">
              <span className="w-8 h-px bg-accent-400" />
              About Surya Furnitures
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Three Decades of Industrial Manufacturing Excellence
            </h1>
            <p className="text-base lg:text-lg text-navy-200 leading-relaxed">
              For over 30 years, Surya Furnitures has been a trusted manufacturer of industrial lockers, storage systems and steel furniture, serving major companies, institutions, industries, schools, colleges, hospitals and warehouses across India.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal">
              <SectionHeading
                eyebrow="Our Story"
                title="Built on Trust, Forged in Steel"
                align="left"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded over three decades ago, Surya Furnitures began with a simple mission: to manufacture durable, reliable industrial furniture that businesses and institutions could depend on for years.
                </p>
                <p>
                  Today, we are a trusted supplier to some of India's leading corporations — including Hyundai Steel, Mahindra World City, Kryolan Cosmetics and FPL Nippon Molymer — delivering everything from industrial lockers and filing cabinets to stainless steel products and specialized laboratory furniture.
                </p>
                <p>
                  Our manufacturing facility in Chennai combines precision fabrication, advanced powder coating and rigorous quality control to produce furniture that meets the demands of industrial and institutional environments.
                </p>
              </div>
              <Link to="/products" className="btn-secondary mt-8">
                Explore Our Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="reveal grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-navy-50 rounded-xl p-6 text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-accent-500 font-display mb-1">{stat.value}</div>
                  <div className="text-sm text-navy-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-16 lg:py-24 bg-navy-50">
        <div className="container-page">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: 'Target', title: 'Our Mission', text: 'To manufacture industrial furniture of the highest quality, delivering reliable storage solutions that serve industries and institutions for decades.' },
              { icon: 'Eye', title: 'Our Vision', text: "To be India's most trusted industrial furniture manufacturer, recognized for quality, durability and customer service excellence." },
              { icon: 'Award', title: 'Our Values', text: 'Quality, integrity, timely delivery and customer satisfaction drive everything we manufacture and every relationship we build.' },
            ].map((item, i) => (
              <div key={item.title} className="card p-6 lg:p-8 reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-800 text-accent-400 mb-5">
                  <DynamicIcon name={item.icon} className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-navy-800 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us summary */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="What Sets Us Apart"
            subtitle="Eight reasons why leading industries and institutions choose Surya Furnitures."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {whyChooseUs.map((item, i) => (
              <div key={item.title} className="reveal p-6 rounded-xl border border-navy-100 hover:border-accent-300 hover:shadow-lg transition-all" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-600 mb-4">
                  <DynamicIcon name={item.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-navy-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
