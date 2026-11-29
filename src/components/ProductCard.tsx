import { useState } from 'react';
import { Check, MessageCircle, ShoppingCart } from 'lucide-react';
import { Product } from '../types/store';
import { buildWhatsAppUrl, formatCedis } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
}

export function ProductCard({ product, variant = 'grid' }: ProductCardProps) {
  const { navigate, addToCart } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello AutoVault Ghana, I would like to order:\n- ${product.name} (${product.sku} / OEM: ${product.oemCode})\n- Price: ${formatCedis(product.price)} (${product.unitLabel})\nPlease confirm availability and delivery.`,
  );

  const badgeTone =
    product.stockStatus === 'In Stock'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : product.stockStatus === 'High Demand'
        ? 'bg-amber-50 text-status-warning border-amber-200'
        : product.stockStatus === 'OEM Spec'
          ? 'bg-blue-50 text-primary-container border-blue-200'
          : 'bg-slate-100 text-on-surface-variant border-slate-200';

  if (variant === 'list') {
    return (
      <article className="bg-white rounded-2xl border border-border-divider p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:border-secondary-container/40 hover:shadow-md transition-all group">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="w-full sm:w-44 h-44 rounded-xl bg-background-subtle border border-border-divider overflow-hidden shrink-0 cursor-pointer"
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            fallbackLabel={product.sku}
          />
        </button>

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-container">
                  {product.brand}
                </span>
                <span className="text-border-divider">•</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  {product.categoryLabel}
                </span>
              </div>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${badgeTone}`}
              >
                {product.stockStatus}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('product', { productId: product.id })}
              className="text-left font-display font-bold text-lg text-primary-container hover:text-secondary-container transition-colors cursor-pointer block"
            >
              {product.name}
            </button>

            <p className="text-xs text-text-muted mt-1">{product.fitmentSummary}</p>
            <div className="mt-2 font-spec-code text-[11px] text-on-surface-variant">
              SKU: {product.sku} · OEM: {product.oemCode}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-divider flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-display font-extrabold text-xl text-primary-container tabular-nums">
                {formatCedis(product.price)}
              </span>
              <span className="block text-[11px] font-medium text-text-muted">
                {product.unitLabel}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all ${
                  justAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-secondary-container hover:bg-orange-hover text-white'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-border-divider bg-surface-container-low hover:bg-whatsapp-green hover:text-white hover:border-whatsapp-green text-primary-container font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-2xl border border-border-divider overflow-hidden flex flex-col justify-between hover:border-secondary-container/40 hover:shadow-lg transition-all group">
      <div>
        {/* Image Frame */}
        <div
          onClick={() => navigate('product', { productId: product.id })}
          className="relative aspect-[4/3] bg-background-subtle border-b border-border-divider overflow-hidden cursor-pointer"
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            fallbackLabel={product.sku}
          />
          <span
            className={`absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-md border text-[10px] font-bold uppercase tracking-wider shadow-xs ${badgeTone}`}
          >
            {product.stockStatus}
          </span>
          <span className="absolute bottom-3 right-3 bg-primary-container/90 text-white font-spec-code text-[10px] px-2 py-0.5 rounded">
            {product.sku}
          </span>
        </div>

        {/* Info Body */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-container">
              {product.brand}
            </span>
            <span className="text-[11px] font-medium text-text-muted truncate">
              {product.categoryLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            className="text-left font-display font-bold text-base text-primary-container hover:text-secondary-container transition-colors line-clamp-2 min-h-[44px] cursor-pointer"
          >
            {product.name}
          </button>

          <p className="text-xs text-text-muted mt-1.5 line-clamp-1">{product.fitmentSummary}</p>
        </div>
      </div>

      {/* Pricing & CTAs */}
      <div className="px-5 pb-5 pt-3 border-t border-border-divider/70">
        <div className="flex items-baseline justify-between gap-2 mb-3.5">
          <div>
            <span className="font-display font-extrabold text-lg text-primary-container tabular-nums">
              {formatCedis(product.price)}
            </span>
            <span className="block text-[11px] text-text-muted font-medium">
              {product.unitLabel}
            </span>
          </div>
          <span className="font-spec-code text-[10px] text-text-muted">OEM {product.oemCode}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-secondary-container hover:bg-orange-hover text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 shrink-0" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Order this part directly via WhatsApp"
            aria-label={`Order ${product.shortName} via WhatsApp`}
            className="w-10 h-10 rounded-lg border border-border-divider bg-surface-container-low hover:bg-whatsapp-green hover:text-white hover:border-whatsapp-green text-primary-container flex items-center justify-center transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
