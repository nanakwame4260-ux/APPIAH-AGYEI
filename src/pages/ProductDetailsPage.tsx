import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Car,
  Check,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { PRODUCTS, buildWhatsAppUrl, formatCedis } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

type DetailTab = 'description' | 'specs' | 'compatibility' | 'ordering';

export function ProductDetailsPage() {
  const { selectedProduct, navigate, addToCart } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('description');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    setActiveTab('description');
  }, [selectedProduct.id]);

  const gallery =
    selectedProduct.gallery.length > 0
      ? selectedProduct.gallery
      : [{ url: selectedProduct.image, label: selectedProduct.shortName }];

  const currentImage = gallery[activeImageIdx] ?? gallery[0];

  const handleAddToCart = () => {
    addToCart(selectedProduct.id, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const whatsappDirectOrderUrl = buildWhatsAppUrl(
    `Hello AutoVault Ghana, I want to order:\n- Part: ${selectedProduct.name}\n- SKU / OEM: ${selectedProduct.sku} / ${selectedProduct.oemCode}\n- Quantity: ${quantity}\n- Price: ${formatCedis(selectedProduct.price * quantity)}\nPlease confirm fitment and delivery.`,
  );

  const relatedProducts = PRODUCTS.filter((p) => p.id !== selectedProduct.id).slice(0, 4);

  return (
    <div className="bg-surface pb-20">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-border-divider py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-secondary-container cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() =>
                navigate('shop', { category: selectedProduct.categorySlug })
              }
              className="hover:text-secondary-container cursor-pointer"
            >
              {selectedProduct.categoryLabel}
            </button>
            <span>/</span>
            <span className="font-semibold text-primary-container truncate max-w-[200px] sm:max-w-none">
              {selectedProduct.shortName}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-container hover:text-secondary-container cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Shop</span>
          </button>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] bg-white rounded-2xl border border-border-divider overflow-hidden relative">
              <SmartImage
                src={currentImage.url}
                alt={`${selectedProduct.name} - ${currentImage.label}`}
                className="w-full h-full object-cover"
                fallbackLabel={selectedProduct.sku}
              />
              <span className="absolute top-4 left-4 bg-primary-container/90 text-white font-spec-code text-xs font-bold px-3 py-1 rounded-lg">
                {selectedProduct.sku}
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((thumb, idx) => (
                  <button
                    key={`${thumb.label}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 bg-white cursor-pointer transition-all ${
                      idx === activeImageIdx
                        ? 'border-secondary-container ring-2 ring-secondary-container/20'
                        : 'border-border-divider opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SmartImage
                      src={thumb.url}
                      alt={thumb.label}
                      className="w-full h-full object-cover"
                      fallbackLabel={thumb.label}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Summary & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  {selectedProduct.stockStatus}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-secondary-container">
                  {selectedProduct.brand} · {selectedProduct.categoryLabel}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-primary-container leading-tight">
                {selectedProduct.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-display font-extrabold text-3xl text-primary-container tabular-nums">
                  {formatCedis(selectedProduct.price)}
                </span>
                <span className="text-sm font-medium text-text-muted">
                  / {selectedProduct.unitLabel}
                </span>
              </div>
              <p className="text-xs text-emerald-700 font-semibold mt-1">
                {selectedProduct.stockLocationNote}
              </p>
            </div>

            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {selectedProduct.description}
            </p>

            {/* 4-Tile Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'SKU / Code', value: selectedProduct.sku },
                { label: 'OEM Ref', value: selectedProduct.oemCode },
                { label: 'Position', value: selectedProduct.position },
                { label: 'Warranty', value: selectedProduct.warranty },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="bg-white rounded-xl border border-border-divider p-3"
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                    {tile.label}
                  </span>
                  <span className="font-spec-code text-xs font-bold text-primary-container mt-1 block truncate">
                    {tile.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Vehicle Compatibility Callout */}
            <div className="bg-surface-container-low border border-surface-container-high rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary-container text-white flex items-center justify-center shrink-0">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-primary-container">
                  Vehicle Fitment: {selectedProduct.fitmentSummary}
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  {selectedProduct.compatibilityNote}
                </p>
              </div>
            </div>

            {/* Quantity Stepper + Action Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between border border-border-divider bg-white rounded-xl h-12 px-2 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-lg hover:bg-surface-container-low flex items-center justify-center text-primary-container cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display font-bold text-base text-primary-container tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-lg hover:bg-surface-container-low flex items-center justify-center text-primary-container cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 h-12 rounded-xl font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    addedFeedback
                      ? 'bg-emerald-600 text-white'
                      : 'bg-secondary-container hover:bg-orange-hover text-white shadow-md shadow-secondary-container/20'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>
                        Add to Cart · {formatCedis(selectedProduct.price * quantity)}
                      </span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={whatsappDirectOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-xl bg-whatsapp-green hover:brightness-95 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order Directly via WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-text-muted">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-secondary-container shrink-0" />
                <span>Same-day Accra / Kumasi dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-secondary-container shrink-0" />
                <span>Pay MoMo or Cash after verification</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Interactive Specification Tabs */}
        <div className="mt-14 bg-white rounded-2xl border border-border-divider overflow-hidden">
          <div className="flex items-center overflow-x-auto no-scrollbar border-b border-border-divider bg-background-subtle">
            {[
              { id: 'description' as DetailTab, label: 'Description' },
              { id: 'specs' as DetailTab, label: 'Technical Specifications' },
              { id: 'compatibility' as DetailTab, label: 'Vehicle Compatibility' },
              { id: 'ordering' as DetailTab, label: 'Ordering Information' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-display font-bold text-xs sm:text-sm whitespace-nowrap cursor-pointer border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-secondary-container text-secondary-container bg-white'
                    : 'border-transparent text-text-muted hover:text-primary-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'description' && (
              <div className="space-y-4 max-w-3xl">
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {selectedProduct.description}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {selectedProduct.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-primary-container font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
                {selectedProduct.technicalSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-4 rounded-xl bg-background-subtle border border-border-divider flex items-center justify-between gap-4"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      {spec.label}
                    </span>
                    <span className="font-spec-code text-xs sm:text-sm font-bold text-primary-container text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'compatibility' && (
              <div className="space-y-4 max-w-3xl">
                <p className="text-sm text-primary-container font-semibold">
                  Summary: {selectedProduct.fitmentSummary} ({selectedProduct.yearRange})
                </p>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedProduct.compatibilityNote}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedProduct.supportedModels.map((model) => (
                    <span
                      key={model}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-low text-xs font-bold uppercase tracking-wider text-primary-container"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'ordering' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-sm text-primary-container">
                    1. Add to Cart or WhatsApp
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Submit multiple items together via our Cart &amp; Checkout or message directly on
                    +233 55 459 2486.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-sm text-primary-container">
                    2. Fitment &amp; Rider Dispatch
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Accra &amp; Kumasi orders dispatch the same day. Regional deliveries reach Takoradi,
                    Tamale, Cape Coast, and Ho in 24–48 hours.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-sm text-primary-container">
                    3. Flexible Ghana Payment
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Pay via MTN MoMo, Telecel Cash, Bank Transfer, or Cash on Pickup at Abossey Okai /
                    Suame hubs.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-extrabold text-2xl text-primary-container">
              You May Also Need
            </h2>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="text-sm font-bold text-secondary-container hover:underline cursor-pointer"
            >
              Browse Full Shop →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Assistance Banner */}
        <div className="mt-14 bg-deep-navy text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-xl">
              Want a Mechanic to Double-Check Fitment Before Ordering?
            </h3>
            <p className="text-sm text-on-primary-container mt-1">
              Share your chassis number or old part photo with us on WhatsApp — zero guesswork.
            </p>
          </div>
          <a
            href={whatsappDirectOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-6 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Verify with Specialist</span>
          </a>
        </div>
      </section>
    </div>
  );
}
