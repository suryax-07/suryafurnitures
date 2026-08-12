import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { COMPANY } from '@/lib/whatsapp';
import { categories } from '@/data/productData';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-200">
      <div className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/furnlogo.jpeg"
                alt="Surya Furnitures"
                className="h-11 w-auto object-contain rounded-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden items-center justify-center w-10 h-10 rounded-lg bg-accent-500 text-white font-display font-bold text-lg hidden">
                SF
              </div>
              <span className="text-white font-display font-bold text-lg">Surya Furnitures</span>
            </div>
            <p className="text-sm text-navy-300 leading-relaxed mb-4">
              {COMPANY.tagline}. Over 30 years of manufacturing excellence serving industries, institutions and commercial facilities across India.
            </p>
            <div className="flex items-center gap-2 text-sm text-navy-300">
              <Globe className="w-4 h-4 text-accent-500" />
              <span>{COMPANY.website}</span>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Products</h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    className="text-sm text-navy-300 hover:text-accent-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="text-sm text-navy-300 hover:text-accent-400 transition-colors">About Us</Link></li>
              <li><Link to="/industries" className="text-sm text-navy-300 hover:text-accent-400 transition-colors">Industries Served</Link></li>
              <li><Link to="/projects" className="text-sm text-navy-300 hover:text-accent-400 transition-colors">Projects</Link></li>
              <li><Link to="/catalogue" className="text-sm text-navy-300 hover:text-accent-400 transition-colors">Catalogue</Link></li>
              <li><Link to="/contact" className="text-sm text-navy-300 hover:text-accent-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Get In Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-accent-500 mt-0.5 shrink-0" />
                <span className="text-navy-300">{COMPANY.address}</span>
              </li>
              <li>
                <a href={`tel:+${COMPANY.phoneRaw}`} className="flex items-center gap-3 text-sm text-navy-300 hover:text-accent-400 transition-colors">
                  <Phone className="w-4 h-4 text-accent-500 shrink-0" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-sm text-navy-300 hover:text-accent-400 transition-colors break-all">
                  <Mail className="w-4 h-4 text-accent-500 shrink-0" />
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-400 text-center sm:text-left">
            © {new Date().getFullYear()} Surya Furnitures. All rights reserved.
          </p>
          <p className="text-xs text-navy-400">
            Industrial Lockers, Storage Systems & Steel Furniture Manufacturer
          </p>
        </div>
      </div>
    </footer>
  );
}
