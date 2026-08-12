import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import Hero from '@/components/home/Hero';
import ProductShowcase from '@/components/home/ProductShowcase';
import IndustriesServed from '@/components/home/IndustriesServed';
import RecommendationWizard from '@/components/home/RecommendationWizard';
import TrustedClients from '@/components/home/TrustedClients';
import ManufacturingFacility from '@/components/home/ManufacturingFacility';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import FAQSection from '@/components/home/FAQSection';
import CTASection from '@/components/home/CTASection';
import { COMPANY } from '@/lib/whatsapp';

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
};

export default function Home() {
  useScrollReveal();

  return (
    <>
      <SEO
        title="Surya Furnitures | Industrial Lockers, Storage Systems & Steel Furniture Manufacturer"
        description="15+ years of manufacturing excellence. Industrial lockers, filing cabinets, storage racks, stainless steel products and institutional furniture for industries, schools, colleges, hospitals and warehouses."
        structuredData={structuredData}
      />
      <Hero />
      <ProductShowcase />
      <IndustriesServed />
      <RecommendationWizard />
      <TrustedClients />
      <ManufacturingFacility />
      <WhyChooseUs />
      <FAQSection />
      <CTASection />
    </>
  );
}
