import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY } from '@/lib/whatsapp';

export default function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-brand-700 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-navy-800/20 rounded-full blur-3xl" />
      <div className="container-page relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Discuss Your Requirements?
          </h2>
          <p className="text-brand-100 text-base lg:text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with our team for custom industrial furniture solutions, bulk orders and project quotations.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Link to="/contact" className="btn-primary">
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`tel:+${COMPANY.phoneRaw}`} className="btn-outline !border-white/30 !text-white hover:!bg-white/10">
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-brand-100">
            <a href={`tel:+${COMPANY.phoneRaw}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              {COMPANY.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Chennai, Tamil Nadu
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
