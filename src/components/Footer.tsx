import { Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import {
  AUTOVAULT_LOGO_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-primary-container text-on-primary pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 mb-5 cursor-pointer"
            >
              <SmartImage
                src={AUTOVAULT_LOGO_URL}
                alt="AutoVault Ghana"
                className="h-9 w-9 rounded-lg object-cover bg-white"
                darkFallback
                fallbackLabel="AV"
              />
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                Auto<span className="text-secondary-container">Vault</span>
              </span>
            </button>
            <p className="text-on-primary-container text-sm leading-relaxed mb-6">
              Reliable automotive spare parts sourced and verified for Ghanaian roads. Direct
              specialist guidance via WhatsApp with nationwide dispatch from Accra and Kumasi.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello AutoVault Ghana, I would like to enquire about genuine spare parts.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message AutoVault on WhatsApp"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-whatsapp-green text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                aria-label="Email AutoVault Support"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-secondary-container text-white flex items-center justify-center transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white mb-5">
              Parts Catalogue
            </h4>
            <ul className="space-y-3 text-sm text-on-primary-container">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'all' })}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  All Spare Parts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('categories')}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  Browse Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('find-parts')}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  Vehicle Compatibility Finder
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'brakes' })}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  Brake Systems &amp; Rotors
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'engine' })}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  Engine &amp; Ignition Parts
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Navigation */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white mb-5">
              Customer Service
            </h4>
            <ul className="space-y-3 text-sm text-on-primary-container">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about-us')}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  About AutoVault Ghana
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  Shopping Cart
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('checkout')}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  WhatsApp Checkout
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-secondary-container transition-colors cursor-pointer"
                >
                  Contact &amp; Fitment FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white mb-5">
              Logistics &amp; Direct Support
            </h4>
            <ul className="space-y-4 text-sm text-on-primary-container">
              <li className="flex items-start gap-3">
                <PhoneCall className="w-4 h-4 text-secondary-container mt-0.5 shrink-0" />
                <div>
                  <a
                    href={buildWhatsAppUrl('Hello AutoVault Ghana!')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-semibold hover:text-secondary-container transition-colors tabular-nums"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <p className="text-xs opacity-75">WhatsApp &amp; Direct Voice Line</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-secondary-container mt-0.5 shrink-0" />
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary-container mt-0.5 shrink-0" />
                <span>Accra (Abossey Okai Hub) &amp; Kumasi (Suame Magazine)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-primary-container">
          <p>© {new Date().getFullYear()} AutoVault Ghana. All rights reserved.</p>
          <p>Same-day Accra dispatch · 24–48h Nationwide Ghana Delivery · MTN MoMo &amp; Cash Accepted</p>
        </div>
      </div>
    </footer>
  );
}
