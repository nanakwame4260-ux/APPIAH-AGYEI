import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { AUTOVAULT_LOGO_URL, PRODUCTS, buildWhatsAppUrl, formatCedis } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { PageRoute } from '../types/store';
import { SmartImage } from './SmartImage';

const NAV_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Shop', route: 'shop' },
  { label: 'Categories', route: 'categories' },
  { label: 'Find Parts', route: 'find-parts' },
  { label: 'About Us', route: 'about-us' },
  { label: 'Contact', route: 'contact' },
];

export function Header() {
  const {
    route,
    navigate,
    cartCount,
    searchModalOpen,
    setSearchModalOpen,
    shopSearch,
    setShopSearch,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState(shopSearch);

  useEffect(() => {
    setQuickQuery(shopSearch);
  }, [shopSearch, searchModalOpen]);

  const matchingQuickProducts = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.oemCode.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.fitmentSummary.toLowerCase().includes(q),
    ).slice(0, 5);
  }, [quickQuery]);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShopSearch(quickQuery.trim());
    navigate('shop', { search: quickQuery.trim(), category: 'all' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 lg:h-20 bg-white/95 backdrop-blur-md border-b border-border-divider transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
          {/* Left: Brand Lockup */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 shrink-0 group cursor-pointer focus:outline-none"
          >
            <SmartImage
              src={AUTOVAULT_LOGO_URL}
              alt="AutoVault Ghana"
              className="h-9 lg:h-10 w-9 lg:w-10 rounded-lg object-cover border border-border-divider"
              fallbackLabel="AV"
            />
            <span className="font-display font-extrabold text-xl lg:text-2xl tracking-tight text-primary-container whitespace-nowrap">
              Auto<span className="text-secondary-container">Vault</span>
            </span>
          </button>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active =
                route === link.route ||
                (route === 'product' && link.route === 'shop');
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => navigate(link.route)}
                  className={`relative py-2 font-display text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'text-secondary-container'
                      : 'text-on-surface-variant hover:text-primary-container'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary-container rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Search spare parts"
              className="p-2.5 rounded-lg text-on-surface-variant hover:text-primary-container hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navigate('cart')}
              aria-label={`Shopping cart with ${cartCount} items`}
              className={`relative p-2.5 rounded-lg transition-colors cursor-pointer ${
                route === 'cart' || route === 'checkout'
                  ? 'text-secondary-container bg-secondary-container/10'
                  : 'text-on-surface-variant hover:text-primary-container hover:bg-surface-container-low'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-secondary-container text-white text-[10px] font-bold px-1.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center tabular-nums shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href={buildWhatsAppUrl(
                'Hello AutoVault Ghana, I need help confirming a genuine spare part for my vehicle.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-4 py-2.5 rounded-lg font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap shrink-0 transition-all shadow-xs"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden p-2.5 rounded-lg text-primary-container hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 right-0 bg-white border-b border-border-divider shadow-xl px-4 py-4 space-y-1 z-50">
            {NAV_LINKS.map((link) => {
              const active = route === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => {
                    navigate(link.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg font-display text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-secondary-container/10 text-secondary-container'
                      : 'text-primary-container hover:bg-surface-container-low'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </button>
              );
            })}
            <div className="pt-3 border-t border-border-divider flex flex-col sm:hidden gap-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello AutoVault Ghana, I need assistance finding a spare part.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp-green text-white px-4 py-3 rounded-lg font-display font-bold text-xs uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Quick Part Search Overlay Modal */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-border-divider overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleQuickSearchSubmit}
              className="flex items-center gap-3 px-4 sm:px-6 py-4 border-b border-border-divider"
            >
              <Search className="w-5 h-5 text-secondary-container shrink-0" />
              <input
                type="text"
                autoFocus
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search by part name, Toyota Corolla, Bosch, or OEM number..."
                className="w-full bg-transparent text-primary-container placeholder:text-text-muted text-sm sm:text-base font-medium focus:outline-none"
              />
              {quickQuery && (
                <button
                  type="button"
                  onClick={() => setQuickQuery('')}
                  className="p-1.5 text-text-muted hover:text-primary-container cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="bg-secondary-container hover:bg-orange-hover text-white px-4 py-2 rounded-lg font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search Shop
              </button>
            </form>

            <div className="p-4 sm:p-5 max-h-[60vh] overflow-y-auto space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-text-muted px-2 pb-1">
                <span>{quickQuery.trim() ? 'Matching Parts' : 'Popular Verified Parts'}</span>
                <button
                  type="button"
                  onClick={() => navigate('find-parts')}
                  className="text-secondary-container hover:underline cursor-pointer"
                >
                  Use Vehicle Finder
                </button>
              </div>

              {matchingQuickProducts.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm font-semibold text-primary-container mb-2">
                    No direct match found for &ldquo;{quickQuery}&rdquo;
                  </p>
                  <p className="text-xs text-text-muted mb-4">
                    Send your chassis/VIN number directly to our Accra &amp; Kumasi mechanics.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello AutoVault Ghana, please help me source: ${quickQuery}`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-whatsapp-green text-white px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Ask on WhatsApp
                  </a>
                </div>
              ) : (
                matchingQuickProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="w-full flex items-center gap-4 p-2.5 rounded-xl hover:bg-surface-container-low transition-colors text-left cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-lg bg-background-subtle border border-border-divider overflow-hidden shrink-0">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        fallbackLabel={product.sku}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-spec-code text-[10px] font-semibold text-text-muted uppercase">
                          {product.sku}
                        </span>
                        <span className="text-[10px] font-bold text-secondary-container uppercase">
                          {product.brand}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-primary-container group-hover:text-secondary-container truncate transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs text-text-muted truncate">{product.fitmentSummary}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display font-bold text-sm text-primary-container tabular-nums">
                        {formatCedis(product.price)}
                      </div>
                      <span className="text-[11px] font-semibold text-tertiary-container">
                        {product.stockStatus}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
