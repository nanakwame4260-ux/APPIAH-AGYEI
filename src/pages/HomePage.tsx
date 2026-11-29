import { useState } from 'react';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  MessageCircle,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  CATEGORIES,
  HERO_SHOWCASE_IMAGE,
  PRODUCTS,
  VEHICLE_ENGINES,
  VEHICLE_MODEL_DATABASE,
  VEHICLE_YEARS,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function HomePage() {
  const { navigate, vehicleSelection, setVehicleSelection, setShopSearch } = useStore();
  const [heroPartQuery, setHeroPartQuery] = useState('');

  const selectedMakeEntry = VEHICLE_MODEL_DATABASE[vehicleSelection.make];
  const modelsForMake = selectedMakeEntry ? selectedMakeEntry.models : [];

  const handleMakeChange = (makeKey: string) => {
    const models = VEHICLE_MODEL_DATABASE[makeKey]?.models ?? [];
    setVehicleSelection((prev) => ({
      ...prev,
      make: makeKey,
      model: models[0] ? models[0].toLowerCase().replace(/\s+/g, '-') : '',
    }));
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroPartQuery.trim()) {
      setShopSearch(heroPartQuery.trim());
      navigate('shop', {
        search: heroPartQuery.trim(),
        category: 'all',
        makes: vehicleSelection.make ? [vehicleSelection.make] : [],
      });
    } else {
      navigate('find-parts');
    }
  };

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="bg-surface">
      {/* 1. Hero Section */}
      <section className="relative bg-deep-navy text-white overflow-hidden pt-10 pb-16 lg:py-20">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#fe6b00 1px, transparent 1px), radial-gradient(#3a4761 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            backgroundPosition: '0 0, 18px 18px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-secondary-fixed">
              <ShieldCheck className="w-4 h-4 text-secondary-container" />
              <span>Accra &amp; Kumasi Genuine Parts Hubs</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] leading-[1.08] tracking-tight text-white">
              Precision Spare Parts for Ghanaian Roads.
            </h1>

            <p className="text-base sm:text-lg text-on-primary-container max-w-2xl leading-relaxed">
              Source factory-spec brake pads, suspension struts, engine kits, and tropicalized
              batteries with direct mechanic verification on WhatsApp before you pay.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('shop', { category: 'all' })}
                className="inline-flex items-center gap-2 bg-secondary-container hover:bg-orange-hover text-white px-6 py-3.5 rounded-xl font-display font-bold text-sm uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all shadow-lg shadow-secondary-container/20"
              >
                <span>Browse Full Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('find-parts')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-5 py-3.5 rounded-xl font-display font-bold text-sm uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all"
              >
                <Car className="w-4 h-4 text-secondary-container" />
                <span>Find by Vehicle</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
              <div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-white tabular-nums">
                  1,200+
                </div>
                <div className="text-xs text-on-primary-container">Verified SKUs</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-secondary-container tabular-nums">
                  100%
                </div>
                <div className="text-xs text-on-primary-container">VIN Fitment Check</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-white tabular-nums">
                  24–48h
                </div>
                <div className="text-xs text-on-primary-container">Ghana Delivery</div>
              </div>
            </div>
          </div>

          {/* Hero Showcase Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-primary-container shadow-2xl">
              <div className="aspect-[4/3]">
                <SmartImage
                  src={HERO_SHOWCASE_IMAGE}
                  alt="Genuine automotive spare parts engine, brake disc, and suspension showcase"
                  className="w-full h-full object-cover"
                  darkFallback
                  fallbackLabel="OEM Components"
                />
              </div>
              <div className="p-5 bg-primary-container/95 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-container block">
                    Live Support Desk
                  </span>
                  <span className="text-sm font-bold text-white">
                    Same-Day Accra &amp; Kumasi Dispatch
                  </span>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'Hello AutoVault Ghana, I want to check part availability for my car.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-whatsapp-green hover:brightness-95 text-white px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Smart Vehicle Search Widget */}
      <section id="vehicle-search" className="relative -mt-7 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleHeroSearchSubmit}
          className="bg-white rounded-2xl shadow-xl border border-border-divider p-5 sm:p-6 lg:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-secondary-container/10 text-secondary-container flex items-center justify-center">
                <Car className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display font-bold text-base sm:text-lg text-primary-container">
                  Smart Vehicle Compatibility Search
                </h2>
                <p className="text-xs text-text-muted">
                  Filter parts guaranteed to fit your car make, model, and year.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('find-parts')}
              className="text-xs font-bold text-secondary-container hover:underline cursor-pointer self-start sm:self-center"
            >
              Open Full Fitment Tool →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Vehicle Make
              </label>
              <select
                value={vehicleSelection.make}
                onChange={(e) => handleMakeChange(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-border-divider bg-background-subtle text-sm font-semibold text-primary-container focus:outline-none focus:border-secondary-container"
              >
                {Object.entries(VEHICLE_MODEL_DATABASE).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Model
              </label>
              <select
                value={vehicleSelection.model}
                onChange={(e) =>
                  setVehicleSelection((prev) => ({ ...prev, model: e.target.value }))
                }
                className="w-full h-11 px-3 rounded-xl border border-border-divider bg-background-subtle text-sm font-semibold text-primary-container focus:outline-none focus:border-secondary-container"
              >
                {modelsForMake.map((modelName) => {
                  const val = modelName.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <option key={val} value={val}>
                      {modelName}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Model Year
              </label>
              <select
                value={vehicleSelection.year}
                onChange={(e) =>
                  setVehicleSelection((prev) => ({ ...prev, year: e.target.value }))
                }
                className="w-full h-11 px-3 rounded-xl border border-border-divider bg-background-subtle text-sm font-semibold text-primary-container focus:outline-none focus:border-secondary-container"
              >
                {VEHICLE_YEARS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Part Keyword (Optional)
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={heroPartQuery}
                  onChange={(e) => setHeroPartQuery(e.target.value)}
                  placeholder="e.g. Brake Pads, Oil Filter"
                  className="w-full h-11 pl-9 pr-3 rounded-xl border border-border-divider bg-background-subtle text-sm font-medium text-primary-container placeholder:text-text-muted focus:outline-none focus:border-secondary-container"
                />
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full h-11 bg-secondary-container hover:bg-orange-hover text-white rounded-xl font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Find Matching Parts</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-border-divider/70 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
            <span>
              Engine selected:{' '}
              <strong className="text-primary-container">
                {VEHICLE_ENGINES.find((e) => e.value === vehicleSelection.engine)?.label ??
                  'All Engines'}
              </strong>
            </span>
            <span>Need VIN/Chassis lookup? Message +233 55 459 2486 anytime.</span>
          </div>
        </form>
      </section>

      {/* 3. Shop by Category Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
              8 Core Vehicle Systems
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container mt-1">
              Shop by Spare Part Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('categories')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-container hover:text-secondary-container transition-colors cursor-pointer"
          >
            <span>Explore Detailed Categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigate('shop', { category: cat.slug, search: '' })}
              className="group bg-white rounded-2xl border border-border-divider overflow-hidden text-left hover:border-secondary-container/50 hover:shadow-lg transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-40 bg-background-subtle overflow-hidden border-b border-border-divider">
                <SmartImage
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackLabel={cat.shortTitle}
                />
                {cat.badge && (
                  <span className="absolute top-3 right-3 bg-primary-container text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    {cat.badge}
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-container">
                    {cat.kicker}
                  </span>
                  <h3 className="font-display font-bold text-lg text-primary-container group-hover:text-secondary-container transition-colors mt-0.5">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-1 line-clamp-2">{cat.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-border-divider/70 flex items-center justify-between text-xs font-bold text-primary-container">
                  <span className="tabular-nums">{cat.itemCountLabel}</span>
                  <span className="text-secondary-container group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    Shop <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Featured Spare Parts */}
      <section className="bg-background-subtle border-y border-border-divider py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
                Fast-Moving Inventory
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container mt-1">
                Featured Genuine Spare Parts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('shop', { category: 'all' })}
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-deep-navy text-white px-5 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors self-start sm:self-auto"
            >
              <span>View All 12 Core Kits</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose AutoVault (4 Pillars) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
            The AutoVault Standard
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container mt-1">
            Why Mechanics &amp; Car Owners Trust Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified Genuine Brands',
              text: 'Direct sourcing of Bosch, Denso, KYB, Brembo, NGK, and Mann Filter parts — zero counterfeit risk.',
            },
            {
              icon: Wrench,
              title: 'VIN & Chassis Checked',
              text: 'Every WhatsApp order is double-checked by a technical parts specialist before courier dispatch.',
            },
            {
              icon: Truck,
              title: 'Accra & Kumasi Dispatch',
              text: 'Same-day dispatch within Accra & Kumasi, plus 24–48h reliable delivery across all 16 regions.',
            },
            {
              icon: CheckCircle2,
              title: 'Pay After Confirmation',
              text: 'Confirm live stock, fitment, and courier fee via WhatsApp before paying via MoMo, Telecel, or cash.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white rounded-2xl border border-border-divider p-6 hover:shadow-md transition-shadow"
            >
              <div className="w-11 h-11 rounded-xl bg-secondary-container/10 text-secondary-container flex items-center justify-center mb-4">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-container mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. High-Contrast WhatsApp CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-deep-navy rounded-3xl p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-secondary-container mb-2">
              Need Help Confirming a Part Number?
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
              Send a Photo or Chassis Number Directly on WhatsApp
            </h2>
            <p className="text-on-primary-container mt-3 text-sm sm:text-base leading-relaxed">
              Avoid buying the wrong brake pad shape or sensor pin. Chat directly with our Accra
              and Kumasi specialists for immediate stock confirmation and delivery quotes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
            <a
              href={buildWhatsAppUrl(
                'Hello AutoVault Ghana! I want to confirm a spare part using my vehicle details / chassis number.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-whatsapp-green hover:brightness-95 text-white px-7 py-4 rounded-xl font-display font-bold text-sm uppercase tracking-wider whitespace-nowrap shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-6 py-4 rounded-xl font-display font-bold text-sm uppercase tracking-wider whitespace-nowrap cursor-pointer"
            >
              <span>Contact Hubs</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
