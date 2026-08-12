import { clients } from '@/data/siteData';
import SectionHeading from '@/components/SectionHeading';

export default function TrustedClients() {
  return (
    <section className="py-16 lg:py-24 bg-navy-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }} />
      </div>
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Trusted Partners"
          title="Trusted By Leading Organizations"
          subtitle="We are proud to be the preferred industrial furniture manufacturer for major corporations and institutions across India."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {clients.map((client, i) => (
            <div
              key={client.name}
              className="reveal bg-navy-700/50 backdrop-blur-sm border border-navy-600 rounded-xl p-5 lg:p-6 flex items-center gap-4 hover:bg-navy-700 hover:border-accent-500/50 transition-all duration-300"
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-500/20 text-accent-400 font-display font-bold text-sm shrink-0">
                {client.name.charAt(0)}
              </div>
              <span className="text-sm font-medium text-navy-100 leading-snug">{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
