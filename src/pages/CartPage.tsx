import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  Wrench,
} from 'lucide-react';
import { buildWhatsAppUrl, formatCedis } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export function CartPage() {
  const {
    navigate,
    cartDetailed,
    cartCount,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    restoreDemoCart,
  } = useStore();

  const [showDeliveryTooltip, setShowDeliveryTooltip] = useState(false);

  return (
    <div className="bg-surface pb-28 lg:pb-20">
      {/* Breadcrumb & Header */}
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
            <span className="font-semibold text-primary-container">Shopping Cart</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container">
                Your AutoVault Shopping Cart
              </h1>
              <p className="text-sm text-text-muted mt-1">
                {cartCount > 0
                  ? `Review ${cartCount} verified spare ${cartCount === 1 ? 'part' : 'parts'} before confirming your WhatsApp order.`
                  : 'Your cart is currently empty.'}
              </p>
            </div>

            {cartCount > 0 && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs font-bold text-primary-container">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Ready for WhatsApp Verification</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {cartDetailed.length === 0 ? (
          /* Empty Cart View */
          <div className="bg-white rounded-3xl border border-border-divider p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-low text-secondary-container flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display font-extrabold text-2xl text-primary-container mb-2">
              Your Shopping Cart is Empty
            </h2>
            <p className="text-sm text-text-muted max-w-md mx-auto mb-7">
              Browse genuine Bosch, Denso, KYB, and Brembo components or restore our sample 3-item
              Toyota &amp; Honda service basket to test WhatsApp checkout.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="inline-flex items-center gap-2 bg-secondary-container hover:bg-orange-hover text-white px-6 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>Browse Spare Parts</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={restoreDemoCart}
                className="inline-flex items-center gap-2 border border-border-divider bg-surface-container-low hover:bg-surface-container text-primary-container px-5 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restore Demo Cart</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Line Items + Mechanic Callout + 3-Step Explainer */}
            <div className="lg:col-span-8 space-y-6">
              {/* Desktop Table Header */}
              <div className="bg-white rounded-2xl border border-border-divider overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-background-subtle border-b border-border-divider text-[11px] font-bold uppercase tracking-wider text-text-muted">
                  <div className="col-span-6">Spare Part Details</div>
                  <div className="col-span-2 text-center">Unit Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Subtotal</div>
                </div>

                <div className="divide-y divide-border-divider">
                  {cartDetailed.map(({ product, quantity, lineTotal }) => (
                    <div
                      key={product.id}
                      className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                    >
                      {/* Product Info */}
                      <div className="md:col-span-6 flex items-center gap-4 min-w-0">
                        <button
                          type="button"
                          onClick={() => navigate('product', { productId: product.id })}
                          className="w-20 h-20 rounded-xl bg-background-subtle border border-border-divider overflow-hidden shrink-0 cursor-pointer"
                        >
                          <SmartImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            fallbackLabel={product.sku}
                          />
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-container">
                              {product.brand}
                            </span>
                            <span className="font-spec-code text-[10px] text-text-muted">
                              {product.sku}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigate('product', { productId: product.id })}
                            className="text-left font-display font-bold text-sm sm:text-base text-primary-container hover:text-secondary-container transition-colors cursor-pointer line-clamp-2"
                          >
                            {product.name}
                          </button>
                          <p className="text-xs text-text-muted mt-0.5 truncate">
                            {product.fitmentSummary}
                          </p>
                        </div>
                      </div>

                      {/* Unit Price */}
                      <div className="hidden md:block md:col-span-2 text-center">
                        <span className="font-display font-semibold text-sm text-primary-container tabular-nums">
                          {formatCedis(product.price)}
                        </span>
                        <span className="block text-[10px] text-text-muted">
                          {product.unitLabel}
                        </span>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="md:col-span-2 flex items-center justify-between md:justify-center gap-3">
                        <span className="md:hidden text-xs font-semibold text-text-muted">
                          Unit: {formatCedis(product.price)}
                        </span>
                        <div className="inline-flex items-center border border-border-divider rounded-lg bg-background-subtle h-9 px-1">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, quantity - 1)}
                            aria-label={`Decrease ${product.shortName} quantity`}
                            className="w-7 h-7 flex items-center justify-center text-primary-container hover:text-secondary-container cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-display font-bold text-xs text-primary-container tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, quantity + 1)}
                            aria-label={`Increase ${product.shortName} quantity`}
                            className="w-7 h-7 flex items-center justify-center text-primary-container hover:text-secondary-container cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Line Total + Remove */}
                      <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-border-divider/60">
                        <span className="font-display font-extrabold text-sm sm:text-base text-primary-container tabular-nums">
                          {formatCedis(lineTotal)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.shortName}`}
                          className="p-2 rounded-lg text-text-muted hover:text-status-error hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cart Footer Controls */}
                <div className="px-6 py-4 bg-background-subtle border-t border-border-divider flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('shop')}
                    className="text-xs font-bold text-primary-container hover:text-secondary-container cursor-pointer"
                  >
                    ← Continue Shopping
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-status-error hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Cart</span>
                  </button>
                </div>
              </div>

              {/* Mechanic Fitment Callout */}
              <div className="bg-primary-container text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-secondary-container flex items-center justify-center shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base">
                      Unsure About One of These Part Numbers?
                    </h3>
                    <p className="text-xs text-on-primary-container mt-1">
                      Send your chassis number or a photo from your mechanic on WhatsApp before
                      dispatch.
                    </p>
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'Hello AutoVault Ghana, please verify compatibility for the parts in my cart.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask Specialist</span>
                </a>
              </div>

              {/* 3-Step Explainer */}
              <div className="bg-white rounded-2xl border border-border-divider p-6">
                <h3 className="font-display font-bold text-base text-primary-container mb-4">
                  How AutoVault Ordering Works
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {[
                    {
                      step: '1. Submit Cart Details',
                      text: 'Enter your contact and Ghana delivery region or pickup hub on the next screen.',
                    },
                    {
                      step: '2. WhatsApp Confirmation',
                      text: 'Your itemized basket opens cleanly in WhatsApp for instant stock & VIN check.',
                    },
                    {
                      step: '3. Dispatch & Payment',
                      text: 'Approve delivery timing and pay via MTN MoMo, Telecel Cash, or Cash on Pickup.',
                    },
                  ].map((s) => (
                    <div key={s.step} className="space-y-1">
                      <span className="font-display font-bold text-xs text-secondary-container block">
                        {s.step}
                      </span>
                      <p className="text-xs text-text-muted leading-relaxed">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div className="bg-white rounded-2xl border border-border-divider p-6 shadow-sm space-y-5">
                <h2 className="font-display font-extrabold text-lg text-primary-container border-b border-border-divider pb-3">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-text-muted">Items ({cartCount})</span>
                    <span className="font-display font-bold text-primary-container tabular-nums">
                      {formatCedis(cartSubtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between relative">
                    <button
                      type="button"
                      onClick={() => setShowDeliveryTooltip((v) => !v)}
                      className="inline-flex items-center gap-1 text-text-muted hover:text-primary-container cursor-pointer"
                    >
                      <span>Delivery Fee</span>
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-emerald-700">
                      Confirmed on WhatsApp
                    </span>
                  </div>

                  {showDeliveryTooltip && (
                    <div className="p-3 rounded-xl bg-background-subtle border border-border-divider text-xs text-text-muted">
                      Accra &amp; Kumasi hub pickup is free. Dispatch rider or regional bus courier
                      rates depend on town and weight.
                    </div>
                  )}

                  <div className="pt-3 border-t border-border-divider flex items-baseline justify-between">
                    <span className="font-display font-bold text-base text-primary-container">
                      Estimated Total
                    </span>
                    <span className="font-display font-extrabold text-2xl text-primary-container tabular-nums">
                      {formatCedis(cartSubtotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('checkout')}
                  className="w-full h-12 rounded-xl bg-secondary-container hover:bg-orange-hover text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md shadow-secondary-container/20"
                >
                  <span>Proceed to WhatsApp Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-2 border-t border-border-divider space-y-2 text-xs text-text-muted">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>MTN MoMo, Telecel Cash &amp; Cash Accepted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>Accra (Abossey Okai) &amp; Kumasi (Suame) Hubs</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* 3-Column Customer Assurance Bar */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: 'Genuine OEM Quality',
              text: 'Every component is inspected for authentic packaging and part numbers before dispatch.',
            },
            {
              icon: Truck,
              title: 'Nationwide Courier Coverage',
              text: 'Same-day Accra/Kumasi delivery plus safe parcel dispatch to all 16 Ghanaian regions.',
            },
            {
              icon: MessageCircle,
              title: 'Direct Human Support',
              text: 'Speak straight to a Ghanaian spare parts specialist on +233 55 459 2486.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-border-divider p-5 flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-secondary-container/10 text-secondary-container flex items-center justify-center shrink-0">
                <card.icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-primary-container">
                  {card.title}
                </h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Bar */}
      {cartDetailed.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border-divider px-4 py-3 shadow-2xl flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold text-text-muted block">
              Total ({cartCount} {cartCount === 1 ? 'part' : 'parts'})
            </span>
            <span className="font-display font-extrabold text-lg text-primary-container tabular-nums">
              {formatCedis(cartSubtotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="bg-secondary-container hover:bg-orange-hover text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer inline-flex items-center gap-2"
          >
            <span>Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
