import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { GHANA_REGIONS, buildWhatsAppUrl, formatCedis } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

type DeliveryMethod = 'delivery' | 'pickup';

export function CheckoutPage() {
  const { navigate, cartDetailed, cartCount, cartSubtotal, showToast } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+233 ');
  const [email, setEmail] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [region, setRegion] = useState('Greater Accra');
  const [townAddress, setTownAddress] = useState('');
  const [pickupHub, setPickupHub] = useState<'accra' | 'kumasi'>('accra');
  const [orderNotes, setOrderNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedOrderMessage = useMemo(() => {
    const lines = cartDetailed.map(
      ({ product, quantity, lineTotal }, index) =>
        `${index + 1}. ${product.name} (${product.sku})\n   Qty: ${quantity} × ${formatCedis(product.price)} = ${formatCedis(lineTotal)}`,
    );

    const deliveryBlock =
      deliveryMethod === 'delivery'
        ? `Method: Courier Delivery\nRegion: ${region}\nAddress / Landmark: ${townAddress.trim() || 'To be shared on chat'}`
        : `Method: Customer Hub Pickup (${
            pickupHub === 'accra'
              ? 'Accra - Abossey Okai Hub'
              : 'Kumasi - Suame Magazine Hub'
          })`;

    return [
      '*AUTOVAULT GHANA - NEW ORDER ENQUIRY*',
      '',
      '*Customer Details:*',
      `Name: ${fullName.trim() || 'Not specified'}`,
      `Phone: ${phone.trim() || 'Not specified'}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      '',
      '*Delivery / Pickup:*',
      deliveryBlock,
      '',
      '*Ordered Parts:*',
      lines.length > 0 ? lines.join('\n') : 'General parts enquiry',
      '',
      `*Estimated Subtotal:* ${formatCedis(cartSubtotal)}`,
      orderNotes.trim() ? `\n*Vehicle / Notes:* ${orderNotes.trim()}` : null,
      '',
      'Please confirm stock availability, vehicle fitment, and dispatch details.',
    ]
      .filter((l): l is string => l !== null)
      .join('\n');
  }, [
    cartDetailed,
    cartSubtotal,
    deliveryMethod,
    email,
    fullName,
    orderNotes,
    phone,
    pickupHub,
    region,
    townAddress,
  ]);

  const whatsappUrl = buildWhatsAppUrl(formattedOrderMessage);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = 'Please enter a valid Ghana phone / WhatsApp number.';
    }
    if (deliveryMethod === 'delivery' && townAddress.trim().length < 3) {
      nextErrors.townAddress = 'Please specify your town, street, or delivery landmark.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setPreviewModalOpen(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedOrderMessage);
      setCopied(true);
      showToast('Order summary copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Select and copy the message directly below');
    }
  };

  if (cartDetailed.length === 0) {
    return (
      <div className="bg-surface py-20 px-4 text-center">
        <div className="max-w-lg mx-auto bg-white rounded-3xl border border-border-divider p-10">
          <h1 className="font-display font-extrabold text-2xl text-primary-container mb-2">
            No Items Ready for Checkout
          </h1>
          <p className="text-sm text-text-muted mb-6">
            Add genuine spare parts to your shopping cart first before completing your WhatsApp
            order enquiry.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-5 py-3 rounded-xl bg-secondary-container hover:bg-orange-hover text-white font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Browse Parts Catalogue
            </button>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="px-5 py-3 rounded-xl border border-border-divider text-primary-container font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Return to Cart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface pb-28 lg:pb-20">
      {/* Header + 3-Step Progress Bar */}
      <section className="bg-white border-b border-border-divider py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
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
                onClick={() => navigate('cart')}
                className="hover:text-secondary-container cursor-pointer"
              >
                Cart
              </button>
              <span>/</span>
              <span className="font-semibold text-primary-container">WhatsApp Checkout</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('cart')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-container hover:text-secondary-container cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Edit Cart</span>
            </button>
          </div>

          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container">
            Review Your Order &amp; Send via WhatsApp
          </h1>
          <p className="text-sm text-text-muted mt-1">
            No upfront card required. Confirm delivery timing and vehicle fitment directly with our
            specialists.
          </p>

          {/* 3-Step Progress */}
          <div className="mt-6 grid grid-cols-3 gap-3 max-w-2xl">
            {[
              { num: '1', label: 'Review Cart', done: true },
              { num: '2', label: 'Delivery Details', active: true },
              { num: '3', label: 'WhatsApp Confirm', done: false },
            ].map((step) => (
              <div
                key={step.num}
                className={`p-3 rounded-xl border flex items-center gap-2.5 ${
                  step.active
                    ? 'border-secondary-container bg-secondary-container/5'
                    : step.done
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-border-divider bg-background-subtle'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                    step.active
                      ? 'bg-secondary-container text-white'
                      : step.done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-border-divider text-text-muted'
                  }`}
                >
                  {step.done ? <Check className="w-3.5 h-3.5" /> : step.num}
                </span>
                <span className="text-xs font-bold text-primary-container truncate">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Mobile Collapsible Order Summary */}
        <div className="lg:hidden mb-6 bg-white rounded-2xl border border-border-divider overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((o) => !o)}
            className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer"
          >
            <div>
              <span className="text-xs font-bold text-secondary-container uppercase tracking-wider block">
                Order Summary ({cartCount} {cartCount === 1 ? 'Item' : 'Items'})
              </span>
              <span className="font-display font-extrabold text-lg text-primary-container tabular-nums">
                {formatCedis(cartSubtotal)}
              </span>
            </div>
            {mobileSummaryOpen ? (
              <ChevronUp className="w-5 h-5 text-primary-container" />
            ) : (
              <ChevronDown className="w-5 h-5 text-primary-container" />
            )}
          </button>

          {mobileSummaryOpen && (
            <div className="px-5 pb-4 pt-2 border-t border-border-divider space-y-3">
              {cartDetailed.map(({ product, quantity, lineTotal }) => (
                <div key={product.id} className="flex items-center justify-between text-xs gap-3">
                  <span className="text-on-surface-variant truncate">
                    {quantity} × {product.shortName}
                  </span>
                  <span className="font-bold text-primary-container tabular-nums shrink-0">
                    {formatCedis(lineTotal)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Form Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Contact Details */}
            <div className="bg-white rounded-2xl border border-border-divider p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-primary-container">
                1. Contact Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary-container mb-1.5">
                    Full Name <span className="text-status-error">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Kwame Mensah"
                    className={`w-full h-11 px-3.5 rounded-xl border bg-background-subtle text-sm text-primary-container focus:outline-none ${
                      errors.fullName
                        ? 'border-status-error'
                        : 'border-border-divider focus:border-secondary-container'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-status-error mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-primary-container mb-1.5">
                    Phone / WhatsApp Number <span className="text-status-error">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+233 24 000 0000"
                    className={`w-full h-11 px-3.5 rounded-xl border bg-background-subtle text-sm text-primary-container focus:outline-none ${
                      errors.phone
                        ? 'border-status-error'
                        : 'border-border-divider focus:border-secondary-container'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-status-error mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-primary-container mb-1.5">
                  Email Address <span className="text-text-muted font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kwame@example.com"
                  className="w-full h-11 px-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm text-primary-container focus:outline-none focus:border-secondary-container"
                />
              </div>
            </div>

            {/* 2. Delivery Method */}
            <div className="bg-white rounded-2xl border border-border-divider p-6 space-y-5">
              <h2 className="font-display font-bold text-lg text-primary-container">
                2. Delivery or Hub Pickup
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-3 ${
                    deliveryMethod === 'delivery'
                      ? 'border-secondary-container bg-secondary-container/5 ring-1 ring-secondary-container'
                      : 'border-border-divider bg-background-subtle hover:border-secondary-container/40'
                  }`}
                >
                  <Truck className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
                  <div>
                    <span className="font-display font-bold text-sm text-primary-container block">
                      Nationwide Courier Delivery
                    </span>
                    <span className="text-xs text-text-muted">
                      Same-day Accra/Kumasi dispatch or 24–48h regional delivery.
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-3 ${
                    deliveryMethod === 'pickup'
                      ? 'border-secondary-container bg-secondary-container/5 ring-1 ring-secondary-container'
                      : 'border-border-divider bg-background-subtle hover:border-secondary-container/40'
                  }`}
                >
                  <MapPin className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
                  <div>
                    <span className="font-display font-bold text-sm text-primary-container block">
                      Customer Hub Pickup
                    </span>
                    <span className="text-xs text-text-muted">
                      Pick up directly from Abossey Okai (Accra) or Suame (Kumasi).
                    </span>
                  </div>
                </button>
              </div>

              {deliveryMethod === 'delivery' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-primary-container mb-1.5">
                      Ghana Region
                    </label>
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm font-semibold text-primary-container focus:outline-none focus:border-secondary-container"
                    >
                      {GHANA_REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary-container mb-1.5">
                      Town, Street &amp; Landmark <span className="text-status-error">*</span>
                    </label>
                    <input
                      type="text"
                      value={townAddress}
                      onChange={(e) => setTownAddress(e.target.value)}
                      placeholder="e.g. East Legon, near A&C Mall"
                      className={`w-full h-11 px-3.5 rounded-xl border bg-background-subtle text-sm text-primary-container focus:outline-none ${
                        errors.townAddress
                          ? 'border-status-error'
                          : 'border-border-divider focus:border-secondary-container'
                      }`}
                    />
                    {errors.townAddress && (
                      <p className="text-xs text-status-error mt-1">{errors.townAddress}</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    {
                      id: 'accra' as const,
                      title: 'Accra Hub — Abossey Okai',
                      hours: 'Mon–Sat: 8:00 AM – 6:00 PM',
                    },
                    {
                      id: 'kumasi' as const,
                      title: 'Kumasi Hub — Suame Magazine',
                      hours: 'Mon–Sat: 8:00 AM – 5:30 PM',
                    },
                  ].map((hub) => (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setPickupHub(hub.id)}
                      className={`p-4 rounded-xl border text-left cursor-pointer ${
                        pickupHub === hub.id
                          ? 'border-primary-container bg-surface-container-low'
                          : 'border-border-divider bg-white'
                      }`}
                    >
                      <span className="font-display font-bold text-xs text-primary-container block">
                        {hub.title}
                      </span>
                      <span className="text-[11px] text-text-muted mt-0.5 block">
                        {hub.hours}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Vehicle Notes */}
            <div className="bg-white rounded-2xl border border-border-divider p-6 space-y-3">
              <h2 className="font-display font-bold text-lg text-primary-container">
                3. Vehicle VIN / Additional Notes{' '}
                <span className="text-xs font-normal text-text-muted">(Optional)</span>
              </h2>
              <textarea
                rows={3}
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Share your vehicle chassis/VIN number, preferred delivery time, or mechanic instructions..."
                className="w-full p-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm text-primary-container focus:outline-none focus:border-secondary-container"
              />
            </div>

            {/* What Happens Next Notice */}
            <div className="bg-surface-container-low border border-surface-container-high rounded-2xl p-5 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
              <div className="text-xs text-on-surface-variant leading-relaxed">
                <strong className="text-primary-container block mb-0.5">
                  What Happens Next?
                </strong>
                Clicking &ldquo;Continue to WhatsApp&rdquo; formats your itemized basket into an
                official AutoVault Ghana order summary. You confirm stock &amp; courier charges
                with our team before paying via MTN MoMo, Telecel Cash, or cash.
              </div>
            </div>
          </div>

          {/* Right Sticky Order Summary */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-border-divider p-6 shadow-sm space-y-5">
              <h2 className="font-display font-extrabold text-lg text-primary-container border-b border-border-divider pb-3">
                Order Summary ({cartCount})
              </h2>

              <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
                {cartDetailed.map(({ product, quantity, lineTotal }) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-background-subtle border border-border-divider overflow-hidden shrink-0">
                      <SmartImage
                        src={product.image}
                        alt={product.shortName}
                        className="w-full h-full object-cover"
                        fallbackLabel={product.sku}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-primary-container truncate">
                        {product.shortName}
                      </p>
                      <span className="text-[11px] text-text-muted tabular-nums">
                        Qty: {quantity} × {formatCedis(product.price)}
                      </span>
                    </div>
                    <span className="font-display font-bold text-xs text-primary-container tabular-nums shrink-0">
                      {formatCedis(lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border-divider space-y-2 text-sm">
                <div className="flex justify-between text-text-muted">
                  <span>Subtotal</span>
                  <span className="font-bold text-primary-container tabular-nums">
                    {formatCedis(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Courier / Hub Fee</span>
                  <span className="text-xs font-semibold text-emerald-700">
                    Confirmed via WhatsApp
                  </span>
                </div>
                <div className="pt-2 border-t border-border-divider flex items-baseline justify-between">
                  <span className="font-display font-bold text-base text-primary-container">
                    Total Estimate
                  </span>
                  <span className="font-display font-extrabold text-2xl text-primary-container tabular-nums">
                    {formatCedis(cartSubtotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-whatsapp-green hover:brightness-95 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue to WhatsApp</span>
              </button>
            </div>
          </aside>
        </form>
      </section>

      {/* Mobile Sticky Bottom Checkout Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border-divider px-4 py-3 shadow-2xl flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold text-text-muted block">
            Estimate ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </span>
          <span className="font-display font-extrabold text-lg text-primary-container tabular-nums">
            {formatCedis(cartSubtotal)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => handleSubmit()}
          className="bg-whatsapp-green hover:brightness-95 text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer inline-flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Continue to WhatsApp</span>
        </button>
      </div>

      {/* Interactive WhatsApp Order Preview Modal */}
      {previewModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-border-divider overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-primary-container text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5 text-whatsapp-green" />
                <h3 className="font-display font-bold text-base">
                  WhatsApp Order Enquiry Ready
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-text-muted">
                Review your formatted order below, copy it if needed, or click Open WhatsApp to
                message <strong>+233 55 459 2486</strong> directly.
              </p>

              <pre className="p-4 rounded-xl bg-background-subtle border border-border-divider text-xs font-mono text-primary-container whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
                {formattedOrderMessage}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 rounded-xl bg-whatsapp-green hover:brightness-95 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Chat</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="h-11 px-4 rounded-xl border border-border-divider bg-surface-container-low hover:bg-surface-container text-primary-container font-display font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
