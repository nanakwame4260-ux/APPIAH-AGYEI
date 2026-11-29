import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function FloatingWhatsApp() {
  const { route } = useStore();
  const hideOnMobileStickyPages = route === 'cart' || route === 'checkout';

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 ${
        hideOnMobileStickyPages ? 'hidden lg:block' : 'block'
      }`}
    >
      <a
        href={buildWhatsAppUrl(
          'Hello AutoVault Ghana, I need assistance finding the right spare part for my car.',
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2.5 bg-whatsapp-green hover:brightness-95 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        aria-label="Chat with AutoVault on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-white/20 shrink-0" />
        <span className="hidden sm:inline font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap">
          WhatsApp Parts Desk
        </span>
      </a>
    </div>
  );
}
