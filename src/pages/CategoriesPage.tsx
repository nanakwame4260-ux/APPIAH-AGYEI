import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Search,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  VEHICLE_MODEL_DATABASE,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function CategoriesPage() {
  const { navigate } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>('all');
  const [selectedMake, setSelectedMake] = useState<string>('all');

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      if (selectedCategory !== 'all' && cat.slug !== selectedCategory) return false;
      if (selectedMake !== 'all' && !cat.supportedMakes.includes(selectedMake)) return false;
      if (q) {
        const hay = [
          cat.title,
          cat.kicker,
          cat.description,
          cat.makesSummary,
          ...cat.subcategories,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedMake]);

  const popularParts = useMemo(() => {
    const matches = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (selectedMake !== 'all' && !p.supportedMakes.includes(selectedMake)) return false;
      return true;
    });
    return (matches.length > 0 ? matches : PRODUCTS).slice(0, 4);
  }, [selectedCategory, selectedMake]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedMake('all');
  };

  return (
    <div className="bg-surface pb-20">
      {/* 1. Hero with Stats */}
      <section className="bg-deep-navy text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-on-primary-container mb-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-white cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-white font-semibold">Categories &amp; Vehicle Filter</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary-container block mb-2">
                Structured Automotive Directory
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Browse Genuine Spare Parts by Vehicle System
              </h1>
              <p className="text-on-primary-container text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
                Filter across our 8 specialized automotive systems and major vehicle makes stocked
                for Ghanaian mechanics, workshops, and daily drivers.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              {[
                { val: '8+', label: 'System Groups', icon: CheckCircle2 },
                { val: '100%', label: 'Fitment Verified', icon: ShieldCheck },
                { val: '24–48h', label: 'Ghana Delivery', icon: Truck },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 border border-white/15 rounded-2xl p-4 text-center"
                >
                  <stat.icon className="w-5 h-5 text-secondary-container mx-auto mb-2" />
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-white tabular-nums">
                    {stat.val}
                  </div>
                  <div className="text-[11px] text-on-primary-container mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Search & Filter Chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-border-divider p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter categories or components (e.g., Brake Pads, Alternators, Shock Absorbers)..."
                className="w-full h-11 pl-10 pr-9 rounded-xl border border-border-divider bg-background-subtle text-sm font-medium text-primary-container placeholder:text-text-muted focus:outline-none focus:border-secondary-container"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary-container cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {(searchQuery || selectedCategory !== 'all' || selectedMake !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center gap-1.5 px-4 h-11 rounded-xl border border-border-divider text-xs font-bold text-primary-container hover:bg-surface-container-low cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block mb-2">
                Category Group
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                    selectedCategory === 'all'
                      ? 'bg-secondary-container text-white border-secondary-container'
                      : 'bg-background-subtle text-on-surface-variant border-border-divider hover:border-secondary-container/40'
                  }`}
                >
                  All 8 Categories
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                      selectedCategory === cat.slug
                        ? 'bg-secondary-container text-white border-secondary-container'
                        : 'bg-background-subtle text-on-surface-variant border-border-divider hover:border-secondary-container/40'
                    }`}
                  >
                    {cat.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block mb-2">
                Supported Vehicle Make
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMake('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                    selectedMake === 'all'
                      ? 'bg-primary-container text-white border-primary-container'
                      : 'bg-white text-on-surface-variant border-border-divider hover:border-primary-container/40'
                  }`}
                >
                  All Makes
                </button>
                {Object.entries(VEHICLE_MODEL_DATABASE)
                  .slice(0, 7)
                  .map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedMake(key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                        selectedMake === key
                          ? 'bg-primary-container text-white border-primary-container'
                          : 'bg-white text-on-surface-variant border-border-divider hover:border-primary-container/40'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 8 Rich Category Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {filteredCategories.length === 0 ? (
          <div className="bg-white rounded-2xl border border-border-divider p-10 text-center">
            <h2 className="font-display font-bold text-xl text-primary-container mb-2">
              No Categories Match Your Filter
            </h2>
            <p className="text-sm text-text-muted mb-5">
              Try clearing your keyword or selecting &ldquo;All Makes&rdquo; to see every spare part
              category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-secondary-container hover:bg-orange-hover text-white font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Reset Category Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCategories.map((cat) => (
              <article
                key={cat.id}
                className="bg-white rounded-2xl border border-border-divider overflow-hidden flex flex-col sm:flex-row hover:border-secondary-container/50 hover:shadow-lg transition-all group"
              >
                <div className="sm:w-52 h-48 sm:h-auto bg-background-subtle overflow-hidden shrink-0 relative border-b sm:border-b-0 sm:border-r border-border-divider">
                  <SmartImage
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    fallbackLabel={cat.shortTitle}
                  />
                  <span className="absolute top-3 left-3 bg-primary-container/90 text-white font-spec-code text-[10px] font-bold px-2.5 py-1 rounded">
                    {cat.numberLabel}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-container">
                        {cat.kicker}
                      </span>
                      <span className="text-xs font-bold text-primary-container tabular-nums">
                        {cat.itemCountLabel}
                      </span>
                    </div>

                    <h2 className="font-display font-extrabold text-xl text-primary-container">
                      {cat.title}
                    </h2>
                    <p className="text-xs text-text-muted mt-1.5 leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {cat.subcategories.map((sub) => (
                        <span
                          key={sub}
                          className="px-2.5 py-1 rounded-md bg-background-subtle border border-border-divider text-[11px] font-medium text-on-surface-variant"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border-divider flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-text-muted truncate">
                      {cat.makesSummary}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('shop', {
                          category: cat.slug,
                          makes: selectedMake === 'all' ? [] : [selectedMake],
                        })
                      }
                      className="inline-flex items-center gap-1.5 bg-secondary-container hover:bg-orange-hover text-white px-4 py-2 rounded-lg font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <span>Browse</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 4. Popular Spare Parts Synced with Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
              Quick Selection
            </span>
            <h2 className="font-display font-extrabold text-2xl text-primary-container mt-1">
              Popular Spare Parts in This View
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate('shop', {
                category: selectedCategory,
                makes: selectedMake === 'all' ? [] : [selectedMake],
              })
            }
            className="text-sm font-bold text-secondary-container hover:underline cursor-pointer"
          >
            View All in Shop →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularParts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Vehicle Finder & Support CTAs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-primary-container text-white rounded-2xl p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center mb-4">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl">
              Not Sure Which Part Fits Your Car?
            </h3>
            <p className="text-sm text-on-primary-container mt-2">
              Use our step-by-step Vehicle Compatibility Finder to match make, model, year, and
              engine specifications accurately.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('find-parts')}
            className="self-start inline-flex items-center gap-2 bg-secondary-container hover:bg-orange-hover text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            <span>Launch Vehicle Finder</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white border border-border-divider rounded-2xl p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="w-10 h-10 rounded-xl bg-whatsapp-green/15 text-whatsapp-green flex items-center justify-center mb-4">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-primary-container">
              Direct Mechanic &amp; VIN Support
            </h3>
            <p className="text-sm text-text-muted mt-2">
              Send your chassis number or a quick photo of your worn part directly to our Accra
              and Kumasi parts desk on WhatsApp.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Hello AutoVault Ghana, I need help confirming the right category/part for my vehicle.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message AutoVault Desk</span>
          </a>
        </div>
      </section>
    </div>
  );
}
