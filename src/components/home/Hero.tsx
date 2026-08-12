import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Phone } from 'lucide-react';
import { stats } from '@/data/siteData';
import { COMPANY, buildTelUrl } from '@/lib/whatsapp';

const slides = [
  {
    image: 'https://images.pexels.com/photos/17406672/pexels-photo-17406672.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: 'Precision Welding',
    caption: 'Expert welding for durable steel furniture',
  },
  {
    image: 'https://images.pexels.com/photos/17167905/pexels-photo-17167905.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: 'Metal Cutting',
    caption: 'Accurate cutting for industrial-grade components',
  },
  {
    image: 'https://images.pexels.com/photos/36003964/pexels-photo-36003964.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: 'Surface Grinding',
    caption: 'Precision grinding for a flawless finish',
  },
  {
    image: 'https://images.pexels.com/photos/5845964/pexels-photo-5845964.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: 'Quality Fabrication',
    caption: 'Skilled craftsmanship on every product',
  },
  {
    image: 'https://images.pexels.com/photos/15947586/pexels-photo-15947586.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: 'Manufacturing Floor',
    caption: '30+ years of industrial production excellence',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-16 lg:pt-20 overflow-hidden bg-navy-800">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-700/20 to-transparent" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />

      <div className="container-page relative py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div className="max-w-2xl">
            <div className="eyebrow mb-4 text-accent-400">
              <span className="w-8 h-px bg-accent-400" />
              30+ Years of Manufacturing Excellence
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
              Industrial Lockers, Storage Systems & Steel Furniture{' '}
              <span className="text-accent-400">Manufacturer</span>
            </h1>
            <p className="text-base lg:text-lg text-navy-200 leading-relaxed mb-8">
              Over 30 years of manufacturing excellence delivering industrial lockers, filing cabinets, storage racks, stainless steel products and institutional furniture for industries, schools, colleges, hospitals, warehouses and commercial facilities.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="/contact" className="btn-primary">
                Request Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/catalogue" className="btn-secondary">
                <FileText className="w-4 h-4" />
                View Catalogue
              </Link>
              <a href={buildTelUrl()} className="btn-outline !border-navy-600 !text-navy-100 hover:!bg-navy-700">
                <Phone className="w-4 h-4" />
                {COMPANY.phone}
              </a>
            </div>

          </div>

          {/* Image slider */}
          <div className="relative reveal is-visible">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-navy-600">
              {slides.map((slide, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    i === current ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className={`w-full h-full object-cover transition-transform duration-[6000ms] ${
                      i === current ? 'scale-110' : 'scale-100'
                    }`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                    <h3 className="text-lg lg:text-xl font-bold text-white mb-1">{slide.title}</h3>
                    <p className="text-sm text-navy-200">{slide.caption}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Slide indicators */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-accent-500' : 'w-2 bg-navy-500 hover:bg-navy-400'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal is-visible bg-navy-700/50 backdrop-blur-sm border border-navy-600 rounded-xl p-5 lg:p-6"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl lg:text-4xl font-bold text-accent-400 font-display mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-navy-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
