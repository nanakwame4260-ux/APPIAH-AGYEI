import { useMemo, useState } from 'react';
import {
  Car,
  ChevronLeft,
  ChevronRight,
  Filter,
  LayoutGrid,
  List,
  MessageCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  VEHICLE_MODEL_DATABASE,
  VEHICLE_YEARS,
  buildWhatsAppUrl,
  formatCedis,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug } from '../types/store';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const ALL_BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
const ITEMS_PER_PAGE = 9;

export function ShopPage() {
  const {
    navigate,
    shopCategory,
    setShopCategory,
    shopSearch,
    setShopSearch,
    shopMakes,
    setShopMakes,
    vehicleSelection,
    setVehicleSelection,
  } = useStore();

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const toggleMake = (makeKey: string) => {
    setPage(1);
    setShopMakes(
      shopMakes.includes(makeKey)
        ? shopMakes.filter((m) => m !== makeKey)
        : [...shopMakes, makeKey],
    );
  };

  const toggleBrand = (brand: string) => {
    setPage(1);
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const resetAllFilters = () => {
    setShopCategory('all');
    setShopSearch('');
    setShopMakes([]);
    setSelectedBrands([]);
    setMaxPrice(1500);
    setInStockOnly(false);
    setSortBy('featured');
    setPage(1);
  };

  const filteredProducts = useMemo(() => {
    const q = shopSearch.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (shopCategory !== 'all' && product.categorySlug !== shopCategory) return false;
      if (inStockOnly && !product.inStock) return false;
      if (product.price > maxPrice) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
      if (
        shopMakes.length > 0 &&
        !shopMakes.some((m) => product.supportedMakes.includes(m))
      ) {
        return false;
      }
      if (q) {
        const hay = [
          product.name,
          product.shortName,
          product.sku,
          product.oemCode,
          product.brand,
          product.categoryLabel,
          product.fitmentSummary,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'featured') {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [shopCategory, shopSearch, shopMakes, selectedBrands, maxPrice, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const hasActiveFilters =
    shopCategory !== 'all' ||
    shopSearch.trim() !== '' ||
    shopMakes.length > 0 ||
    selectedBrands.length > 0 ||
    maxPrice < 1500 ||
    inStockOnly;

  const modelsForSelectedMake =
    VEHICLE_MODEL_DATABASE[vehicleSelection.make]?.models ?? [];

  const handleApplyVehicleFilter = () => {
    setPage(1);
    setShopMakes([vehicleSelection.make]);
  };

  const renderSidebarContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div className="bg-white rounded-2xl border border-border-divider p-5">
        <h3 className="font-display font-bold text-sm text-primary-container mb-3.5">
          Part Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setShopCategory('all');
              setPage(1);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              shopCategory === 'all'
                ? 'bg-secondary-container text-white'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span>All Categories</span>
            <span className="tabular-nums opacity-80">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
            const active = shopCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setShopCategory(cat.slug);
                  setPage(1);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-secondary-container text-white'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                <span className="truncate">{cat.shortTitle}</span>
                <span className="tabular-nums opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vehicle Make */}
      <div className="bg-white rounded-2xl border border-border-divider p-5">
        <h3 className="font-display font-bold text-sm text-primary-container mb-3.5">
          Vehicle Make Compatibility
        </h3>
        <div className="space-y-2">
          {Object.entries(VEHICLE_MODEL_DATABASE)
            .slice(0, 7)
            .map(([key, val]) => {
              const checked = shopMakes.includes(key);
              return (
                <label
                  key={key}
                  className="flex items-center gap-2.5 text-xs font-medium text-on-surface-variant cursor-pointer hover:text-primary-container"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleMake(key)}
                    className="rounded border-border-divider text-secondary-container focus:ring-secondary-container"
                  />
                  <span>{val.label}</span>
                </label>
              );
            })}
        </div>
      </div>

      {/* Brands */}
      <div className="bg-white rounded-2xl border border-border-divider p-5">
        <h3 className="font-display font-bold text-sm text-primary-container mb-3.5">
          OEM &amp; Aftermarket Brands
        </h3>
        <div className="space-y-2">
          {ALL_BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-2.5 text-xs font-medium text-on-surface-variant cursor-pointer hover:text-primary-container"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand)}
                  className="rounded border-border-divider text-secondary-container focus:ring-secondary-container"
                />
                <span>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Max Price & Stock */}
      <div className="bg-white rounded-2xl border border-border-divider p-5 space-y-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display font-bold text-sm text-primary-container">Max Price</h3>
            <span className="font-display font-bold text-xs text-secondary-container tabular-nums">
              {formatCedis(maxPrice)}
            </span>
          </div>
          <input
            type="range"
            min={100}
            max={1500}
            step={50}
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(Number(e.target.value));
              setPage(1);
            }}
            className="w-full accent-secondary-container cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-text-muted tabular-nums mt-1">
            <span>GH₵ 100</span>
            <span>GH₵ 1,500+</span>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-xs font-semibold text-primary-container cursor-pointer pt-2 border-t border-border-divider">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setPage(1);
            }}
            className="rounded border-border-divider text-secondary-container focus:ring-secondary-container"
          />
          <span>Immediate Warehouse Stock Only</span>
        </label>
      </div>

      {/* WhatsApp VIN Mechanic Card */}
      <div className="bg-primary-container text-white rounded-2xl p-5 space-y-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-secondary-container block">
          Mechanic Desk
        </span>
        <h4 className="font-display font-bold text-base">
          Not sure about part numbers?
        </h4>
        <p className="text-xs text-on-primary-container leading-relaxed">
          Send your chassis/VIN number to our Accra &amp; Kumasi specialists for instant fitment
          verification.
        </p>
        <a
          href={buildWhatsAppUrl(
            'Hello AutoVault Ghana, please verify the right spare part for my vehicle.',
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Verify via WhatsApp</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="bg-surface pb-20">
      {/* Breadcrumb & Search Banner */}
      <section className="bg-white border-b border-border-divider py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-secondary-container cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="font-semibold text-primary-container">Shop Catalogue</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container">
                AutoVault Spare Parts Catalogue
              </h1>
              <p className="text-sm text-text-muted mt-1">
                Verified OEM and premium aftermarket components ready for Accra, Kumasi, and
                nationwide Ghana dispatch.
              </p>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={shopSearch}
                onChange={(e) => {
                  setShopSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search part name, SKU, Bosch, Corolla..."
                className="w-full h-11 pl-10 pr-9 rounded-xl border border-border-divider bg-background-subtle text-sm font-medium text-primary-container placeholder:text-text-muted focus:outline-none focus:border-secondary-container"
              />
              {shopSearch && (
                <button
                  type="button"
                  onClick={() => setShopSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary-container cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Compatibility Quick Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-primary-container text-white rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm sm:text-base">
                Vehicle Compatibility Finder
              </h2>
              <p className="text-xs text-on-primary-container">
                Narrow down spare parts compatible with your car make &amp; model.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 flex-1 lg:max-w-2xl">
            <select
              value={vehicleSelection.make}
              onChange={(e) => {
                const nextMake = e.target.value;
                const firstModel = VEHICLE_MODEL_DATABASE[nextMake]?.models[0] ?? '';
                setVehicleSelection((prev) => ({
                  ...prev,
                  make: nextMake,
                  model: firstModel.toLowerCase().replace(/\s+/g, '-'),
                }));
              }}
              className="h-10 px-3 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white focus:outline-none"
            >
              {Object.entries(VEHICLE_MODEL_DATABASE).map(([key, item]) => (
                <option key={key} value={key} className="text-primary-container">
                  {item.label}
                </option>
              ))}
            </select>

            <select
              value={vehicleSelection.model}
              onChange={(e) =>
                setVehicleSelection((prev) => ({ ...prev, model: e.target.value }))
              }
              className="h-10 px-3 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white focus:outline-none"
            >
              {modelsForSelectedMake.map((m) => {
                const val = m.toLowerCase().replace(/\s+/g, '-');
                return (
                  <option key={val} value={val} className="text-primary-container">
                    {m}
                  </option>
                );
              })}
            </select>

            <select
              value={vehicleSelection.year}
              onChange={(e) =>
                setVehicleSelection((prev) => ({ ...prev, year: e.target.value }))
              }
              className="h-10 px-3 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white focus:outline-none"
            >
              {VEHICLE_YEARS.map((y) => (
                <option key={y} value={y} className="text-primary-container">
                  {y}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleApplyVehicleFilter}
              className="h-10 bg-secondary-container hover:bg-orange-hover text-white rounded-lg font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors"
            >
              Apply Vehicle
            </button>
          </div>
        </div>
      </section>

      {/* Horizontal Category Pill Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {(
            [{ slug: 'all' as CategorySlug, shortTitle: 'All Parts' }, ...CATEGORIES]
          ).map((item) => {
            const active = shopCategory === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => {
                  setShopCategory(item.slug);
                  setPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-display font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                  active
                    ? 'bg-primary-container text-white border-primary-container'
                    : 'bg-white text-on-surface-variant border-border-divider hover:border-secondary-container/50'
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content: Sidebar + Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop 280px Filter Sidebar */}
          <aside className="hidden lg:block w-[280px] shrink-0">
            {renderSidebarContent()}
          </aside>

          {/* Product Results Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-border-divider p-4 mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border-divider text-xs font-bold text-primary-container hover:bg-surface-container-low cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filters</span>
                </button>
                <span className="text-sm font-semibold text-primary-container tabular-nums">
                  Showing {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'part' : 'parts'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 text-text-muted hidden sm:block" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-9 px-3 rounded-lg border border-border-divider bg-background-subtle text-xs font-semibold text-primary-container focus:outline-none"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                  </select>
                </div>

                <div className="flex items-center border border-border-divider rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-2 cursor-pointer transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-primary-container text-white'
                        : 'bg-white text-text-muted hover:text-primary-container'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-2 cursor-pointer transition-colors ${
                      viewMode === 'list'
                        ? 'bg-primary-container text-white'
                        : 'bg-white text-text-muted hover:text-primary-container'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Drawer Filters */}
            {mobileFiltersOpen && (
              <div className="lg:hidden mb-6">{renderSidebarContent()}</div>
            )}

            {/* Active Removable Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {shopCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setShopCategory('all')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-secondary-container/10 text-secondary-container text-xs font-bold cursor-pointer"
                  >
                    <span>
                      Category:{' '}
                      {CATEGORIES.find((c) => c.slug === shopCategory)?.shortTitle ??
                        shopCategory}
                    </span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {shopMakes.map((makeKey) => (
                  <button
                    key={makeKey}
                    type="button"
                    onClick={() => toggleMake(makeKey)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-container/10 text-primary-container text-xs font-bold cursor-pointer"
                  >
                    <span>
                      Make: {VEHICLE_MODEL_DATABASE[makeKey]?.label ?? makeKey}
                    </span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                ))}
                {selectedBrands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => toggleBrand(brand)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-container/10 text-primary-container text-xs font-bold cursor-pointer"
                  >
                    <span>Brand: {brand}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                ))}
                {shopSearch.trim() && (
                  <button
                    type="button"
                    onClick={() => setShopSearch('')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-container/10 text-primary-container text-xs font-bold cursor-pointer"
                  >
                    <span>Search: &ldquo;{shopSearch}&rdquo;</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-text-muted hover:text-secondary-container px-2 py-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              </div>
            )}

            {/* Product Results */}
            {paginatedProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-border-divider p-10 text-center">
                <h3 className="font-display font-bold text-xl text-primary-container mb-2">
                  No Spare Parts Match Your Current Filters
                </h3>
                <p className="text-sm text-text-muted max-w-md mx-auto mb-6">
                  Clear some filters or message our WhatsApp parts desk directly — we source
                  specialized Toyota, Honda, Benz, and Hyundai items daily.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-5 py-2.5 rounded-xl bg-secondary-container hover:bg-orange-hover text-white font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello AutoVault Ghana, I am looking for parts matching: ${shopSearch || 'my vehicle'}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-whatsapp-green text-white font-display font-bold text-xs uppercase tracking-wider"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Request via WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-4'
                }
              >
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant={viewMode} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="p-2.5 rounded-lg border border-border-divider bg-white text-primary-container disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => setPage(pNum)}
                    className={`w-10 h-10 rounded-lg font-display font-bold text-xs tabular-nums cursor-pointer transition-colors ${
                      pNum === safePage
                        ? 'bg-secondary-container text-white'
                        : 'bg-white border border-border-divider text-primary-container hover:bg-surface-container-low'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="p-2.5 rounded-lg border border-border-divider bg-white text-primary-container disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
