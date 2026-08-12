import { useState, useEffect } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { COMPANY, buildGeneralWhatsAppUrl, buildTelUrl } from '@/lib/whatsapp';

export default function FloatingButtons() {
  const [showQuickCall, setShowQuickCall] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowQuickCall(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp - always visible */}
      <a
        href={buildGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-green-600/30 hover:scale-110 transition-transform duration-200"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" fill="currentColor" stroke="none" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
      </a>

      {/* Quick Call - mobile only, appears on scroll */}
      {showQuickCall && (
        <a
          href={buildTelUrl()}
          className="sm:hidden fixed bottom-5 left-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-accent-500 text-white shadow-lg shadow-accent-600/30 animate-fade-in"
          aria-label={`Call ${COMPANY.phone}`}
        >
          <Phone className="w-5 h-5" />
          <span className="text-sm font-semibold">Call Now</span>
        </a>
      )}
    </>
  );
}
