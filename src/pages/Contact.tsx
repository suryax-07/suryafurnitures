import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, Clock, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import { COMPANY, buildGeneralWhatsAppUrl, buildTelUrl, buildMailtoUrl } from '@/lib/whatsapp';

export default function Contact() {
  useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Inquiry from ${form.name}${form.product ? ` - ${form.product}` : ''}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nProduct: ${form.product}\n\nMessage:\n${form.message}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Surya Furnitures',
    description: COMPANY.tagline,
    url: COMPANY.domain,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 2, Bharathi Nagar, Urapakkam, Adhanur',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '603202',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY.coordinates.lat,
      longitude: COMPANY.coordinates.lng,
    },
    openingHours: 'Mo-Sa 09:00-18:00',
  };

  return (
    <>
      <SEO
        title="Contact Us | Surya Furnitures - Chennai, Tamil Nadu"
        description="Contact Surya Furnitures for industrial lockers, storage systems and steel furniture. Located in Chennai, Tamil Nadu. Call +91 98407 58151 or email suryafurnitures1@gmail.com."
        path="/contact"
        structuredData={structuredData}
      />
      <section className="pt-16 lg:pt-20 bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
        <div className="container-page relative py-12 lg:py-16">
          <div className="eyebrow mb-4 text-accent-400">
            <span className="w-8 h-px bg-accent-400" />
            Get In Touch
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Contact Us
          </h1>
          <p className="text-base text-navy-200 max-w-2xl">
            Reach out for quotations, product inquiries, bulk orders and project discussions. We respond to all inquiries within one business day.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
            <a href={buildTelUrl()} className="card p-6 group text-center reveal">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-600 mx-auto mb-4 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-navy-800 mb-1">Phone</h3>
              <p className="text-sm text-gray-500">{COMPANY.phone}</p>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="card p-6 group text-center reveal" style={{ transitionDelay: '80ms' }}>
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-600 mx-auto mb-4 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-navy-800 mb-1">Email</h3>
              <p className="text-sm text-gray-500 break-all">{COMPANY.email}</p>
            </a>
            <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="card p-6 group text-center reveal" style={{ transitionDelay: '160ms' }}>
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-50 text-green-600 mx-auto mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
                <MessageCircle className="w-6 h-6" fill="currentColor" stroke="none" />
              </div>
              <h3 className="text-sm font-bold text-navy-800 mb-1">WhatsApp</h3>
              <p className="text-sm text-gray-500">Chat with us</p>
            </a>
            <div className="card p-6 text-center reveal" style={{ transitionDelay: '240ms' }}>
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-50 text-accent-600 mx-auto mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-navy-800 mb-1">Hours</h3>
              <p className="text-sm text-gray-500">Mon - Sat<br />9:00 AM - 6:00 PM</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div className="reveal">
              <SectionHeading eyebrow="Send a Message" title="Inquiry Form" align="left" />
              {submitted ? (
                <div className="card p-8 text-center">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-navy-800 mb-2">Thank You!</h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Your email client should now be open with your inquiry. If not, please call us at {COMPANY.phone}.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-6 lg:p-8 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy-600 mb-1.5">Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-600 mb-1.5">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy-600 mb-1.5">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        placeholder="Your email"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-600 mb-1.5">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-600 mb-1.5">Product of Interest</label>
                    <input
                      type="text"
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="Which product are you interested in?"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-600 mb-1.5">Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Map + Address */}
            <div className="reveal">
              <SectionHeading eyebrow="Visit Us" title="Our Location" align="left" />
              <div className="card overflow-hidden mb-6">
                <div className="w-full" style={{ height: '320px' }}>
                  <iframe
                    title="Surya Furnitures Location"
                    src={`https://www.google.com/maps?q=${COMPANY.coordinates.lat},${COMPANY.coordinates.lng}&z=15&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-navy-800 mb-1">Surya Furnitures</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{COMPANY.address}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card p-6">
                <h3 className="text-sm font-bold text-navy-800 mb-4">Quick Contact</h3>
                <div className="space-y-3">
                  <a href={buildTelUrl()} className="flex items-center gap-3 text-sm text-navy-600 hover:text-brand-700 transition-colors">
                    <Phone className="w-4 h-4 text-accent-500" />
                    {COMPANY.phone}
                  </a>
                  <a href={buildMailtoUrl()} className="flex items-center gap-3 text-sm text-navy-600 hover:text-brand-700 transition-colors break-all">
                    <Mail className="w-4 h-4 text-accent-500" />
                    {COMPANY.email}
                  </a>
                  <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-navy-600 hover:text-brand-700 transition-colors">
                    <MessageCircle className="w-4 h-4 text-accent-500" />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
