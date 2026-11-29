import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Car,
  CheckCircle2,
  MessageCircle,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  BATTERY_SHOWCASE_IMAGE,
  CATEGORIES,
  PRODUCTS,
  VEHICLE_ENGINES,
  VEHICLE_MODEL_DATABASE,
  VEHICLE_YEARS,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function FindPartsPage() {
  const { navigate, vehicleSelection, setVehicleSelection } = useStore();
  const [subCategory, setSubCategory] = useState<CategorySlug>('all');

  const makeEntry = VEHICLE_MODEL_DATABASE[vehicleSelection.make];
  const makeLabel = makeEntry?.label ?? 'Toyota';
  const modelsForMake = makeEntry?.models ?? [];

  const handleMakeChange = (nextMake: string) => {
    const models = VEHICLE_MODEL_DATABASE[nextMake]?.models ?? [];
    setVehicleSelection((prev) => ({
      ...prev,
      make: nextMake,
      model: models[0] ? models[0].toLowerCase().replace(/\s+/g, '-') : '',
    }));
  };

  const formattedModelName =
    modelsForMake.find(
      (m) => m.toLowerCase().replace(/\s+/g, '-') === vehicleSelection.model,
    ) ??
    modelsForMake[0] ??
    'Corolla';

  const matchingProducts = useMemo(() => {
    const byMakeAndModel = PRODUCTS.filter((p) => {
      const makeMatch =
        p.supportedMakes.includes(vehicleSelection.make) ||
        p.supportedMakes.includes('universal');
      if (!makeMatch) return false;
      if (subCategory !== 'all' && p.categorySlug !== subCategory) return false;
      return true;
    });

    // Prioritize exact model matches first
    return [...byMakeAndModel].sort((a, b) => {
      const aExact = a.supportedModels.includes(vehicleSelection.model) ? 1 : 0;
      const bExact = b.supportedModels.includes(vehicleSelection.model) ? 1 : 0;
      return bExact - aExact;
    });
  }, [vehicleSelection.make, vehicleSelection.model, subCategory]);

  return (
    <div className="bg-surface pb-20">
      {/* 1. Hero + Dark Schematic Card */}
      <section className="bg-deep-navy text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-on-primary-container mb-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-white cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-white font-semibold">Find Parts for Your Vehicle</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary-container">
                <Wrench className="w-4 h-4" />
                <span>Vehicle Fitment Tool</span>
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Find Verified Parts That Fit Your Exact Vehicle
              </h1>
              <p className="text-sm sm:text-base text-on-primary-container max-w-2xl leading-relaxed">
                Select your make, model, manufacturing year, and engine variant to preview parts
                compatible with your chassis — then confirm final fitment with our mechanics via
                WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-primary-container border border-white/15 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-spec-code text-xs text-secondary-container uppercase font-bold">
                    VIN / Chassis Verification
                  </span>
                  <ShieldCheck className="w-5 h-5 text-whatsapp-green" />
                </div>
                <div className="space-y-2 text-xs text-on-primary-container">
                  <div className="flex items-center justify-between">
                    <span>Selected Make:</span>
                    <strong className="text-white">{makeLabel}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Selected Model:</span>
                    <strong className="text-white">{formattedModelName}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Model Year:</span>
                    <strong className="text-white tabular-nums">{vehicleSelection.year}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Engine Trim:</span>
                    <strong className="text-white">
                      {vehicleSelection.engine || 'All Engines'}
                    </strong>
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello AutoVault Ghana, please verify spare parts compatibility for my ${vehicleSelection.year} ${makeLabel} ${formattedModelName} (${vehicleSelection.engine || 'Standard Engine'}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-4 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm Exact VIN on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Cascading Selector Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-border-divider p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1.5">
                1. Make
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
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1.5">
                2. Model
              </label>
              <select
                value={vehicleSelection.model}
                onChange={(e) =>
                  setVehicleSelection((prev) => ({ ...prev, model: e.target.value }))
                }
                className="w-full h-11 px-3 rounded-xl border border-border-divider bg-background-subtle text-sm font-semibold text-primary-container focus:outline-none focus:border-secondary-container"
              >
                {modelsForMake.map((m) => {
                  const val = m.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <option key={val} value={val}>
                      {m}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1.5">
                3. Year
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
              <label className="block text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1.5">
                4. Engine Spec
              </label>
              <select
                value={vehicleSelection.engine}
                onChange={(e) =>
                  setVehicleSelection((prev) => ({ ...prev, engine: e.target.value }))
                }
                className="w-full h-11 px-3 rounded-xl border border-border-divider bg-background-subtle text-sm font-semibold text-primary-container focus:outline-none focus:border-secondary-container"
              >
                {VEHICLE_ENGINES.map((eng) => (
                  <option key={eng.value} value={eng.value}>
                    {eng.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-divider flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-primary-container">
              <Car className="w-4 h-4 text-secondary-container" />
              <span>
                Active Vehicle: {vehicleSelection.year} {makeLabel} {formattedModelName}
                {vehicleSelection.engine ? ` (${vehicleSelection.engine})` : ''}
              </span>
            </div>

            <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{matchingProducts.length} compatible &amp; universal parts matched</span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. Matching Results with Category Sub-Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[{ slug: 'all' as CategorySlug, shortTitle: 'All Systems' }, ...CATEGORIES].map(
              (c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setSubCategory(c.slug)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer border transition-colors ${
                    subCategory === c.slug
                      ? 'bg-primary-container text-white border-primary-container'
                      : 'bg-white text-on-surface-variant border-border-divider hover:border-secondary-container/40'
                  }`}
                >
                  {c.shortTitle}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {matchingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Fitment Disclaimer Banner */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-status-warning shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-primary-container leading-relaxed">
            <strong>Important Fitment Notice:</strong> Vehicles imported into Ghana from the US,
            Europe, or Gulf markets sometimes feature distinct brake rotor diameters or electrical
            plug pins for the same model year. Always verify your 17-character VIN/chassis number
            with us on WhatsApp before dispatch.
          </div>
        </div>
      </section>

      {/* 4. Can't Find Your Vehicle? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="bg-white rounded-3xl border border-border-divider overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 h-64 lg:h-auto bg-background-subtle border-b lg:border-b-0 lg:border-r border-border-divider">
            <SmartImage
              src={BATTERY_SHOWCASE_IMAGE}
              alt="AutoVault electrical and heavy duty battery sourcing"
              className="w-full h-full object-cover"
              fallbackLabel="Custom Parts Sourcing"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
              Custom Vehicle Sourcing
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container">
              Can&apos;t Find Your Vehicle Model or Trim?
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              Our Abossey Okai and Suame Magazine sourcing desks carry hundreds of additional parts
              for Infiniti, Lexus, Acura, Peugeot, Isuzu, and commercial pickups not yet listed
              online.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello AutoVault Ghana, I am looking for a spare part for my ${vehicleSelection.year} ${makeLabel} ${formattedModelName}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-6 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Vehicle Details on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => navigate('shop', { category: 'all' })}
                className="inline-flex items-center gap-2 border border-border-divider bg-surface-container-low hover:bg-surface-container text-primary-container px-5 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Browse All Stock</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-Step How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Select Vehicle & Parts',
              desc: 'Choose your vehicle make, model, and year above and add the parts you need to your cart.',
            },
            {
              step: '02',
              title: 'Quick WhatsApp Verification',
              desc: 'Share your order enquiry on WhatsApp. Our specialist confirms stock and chassis compatibility.',
            },
            {
              step: '03',
              title: 'Fast Dispatch or Pickup',
              desc: 'Receive same-day rider delivery in Accra/Kumasi or 24–48h regional courier nationwide.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl border border-border-divider p-6 space-y-2"
            >
              <span className="font-spec-code text-xs font-bold text-secondary-container">
                STEP {item.step}
              </span>
              <h3 className="font-display font-bold text-lg text-primary-container">
                {item.title}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="inline-flex items-center gap-2 text-sm font-bold text-secondary-container hover:underline cursor-pointer"
          >
            <span>Proceed to Shopping Cart</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
