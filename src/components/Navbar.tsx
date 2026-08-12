import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { COMPANY } from '@/lib/whatsapp';
import { categories } from '@/data/productData';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Industries Served', path: '/industries' },
  { name: 'Projects', path: '/projects' },
  { name: 'Catalogue', path: '/catalogue' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-800/95 backdrop-blur-md shadow-lg shadow-navy-900/10'
          : 'bg-navy-800'
      }`}
    >
      <nav className="container-page">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Surya Furnitures Home">
            <img
              src="/furnlogo.jpeg"
              alt="Surya Furnitures"
              className="h-11 w-auto lg:h-14 object-contain rounded-md"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-accent-500 text-white font-display font-bold text-lg lg:text-xl shadow-md hidden">
              SF
            </div>
            <div className="hidden sm:block">
              <span className="block text-white font-display font-bold text-base lg:text-lg leading-tight">
                Surya Furnitures
              </span>
              <span className="block text-navy-200 text-[10px] lg:text-xs leading-tight">
                Industrial Steel Furniture Manufacturer
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.name === 'Products' ? (
                <div key={link.path} className="relative group">
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-accent-400'
                          : 'text-navy-100 hover:text-white'
                      }`
                    }
                  >
                    {link.name}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </NavLink>
                  <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="w-64 bg-white rounded-xl shadow-xl border border-navy-100 py-2">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products?category=${cat.id}`}
                          className="block px-4 py-2.5 text-sm text-navy-700 hover:bg-navy-50 hover:text-brand-700 transition-colors"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive ? 'text-accent-400' : 'text-navy-100 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              )
            )}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:+${COMPANY.phoneRaw}`}
              className="hidden md:flex items-center gap-2 text-navy-100 hover:text-white transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phone}
            </a>
            <Link to="/contact" className="hidden sm:inline-flex btn-primary text-xs px-4 py-2.5">
              Request Quote
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2 -mr-2"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-800 border-t border-navy-700 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="container-page py-4 space-y-1">
            {navLinks.map((link) =>
              link.name === 'Products' ? (
                <div key={link.path}>
                  <button
                    onClick={() => setProductsOpen(!productsOpen)}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-md text-navy-100 hover:bg-navy-700 text-sm font-medium"
                  >
                    Products
                    <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {productsOpen && (
                    <div className="pl-4 space-y-1">
                      <Link
                        to="/products"
                        className="block px-3 py-2.5 rounded-md text-navy-200 hover:bg-navy-700 text-sm"
                      >
                        All Products
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products?category=${cat.id}`}
                          className="block px-3 py-2.5 rounded-md text-navy-200 hover:bg-navy-700 text-sm"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                      isActive ? 'text-accent-400 bg-navy-700' : 'text-navy-100 hover:bg-navy-700'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              )
            )}
            <div className="pt-3 space-y-2">
              <a
                href={`tel:+${COMPANY.phoneRaw}`}
                className="flex items-center gap-2 px-3 py-3 rounded-md text-navy-100 hover:bg-navy-700 text-sm font-medium"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phone}
              </a>
              <Link to="/contact" className="btn-primary w-full text-sm">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
