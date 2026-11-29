import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_CART_ITEMS, PRODUCTS } from '../data/catalog';
import { CartItem, CategorySlug, PageRoute, Product, VehicleSelection } from '../types/store';

interface NavigateOptions {
  productId?: string;
  category?: CategorySlug;
  search?: string;
  makes?: string[];
  scrollToTop?: boolean;
}

interface StoreContextValue {
  route: PageRoute;
  selectedProductId: string;
  selectedProduct: Product;
  navigate: (nextRoute: PageRoute, options?: NavigateOptions) => void;
  cart: CartItem[];
  cartDetailed: Array<{ product: Product; quantity: number; lineTotal: number }>;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  restoreDemoCart: () => void;
  shopCategory: CategorySlug;
  setShopCategory: (cat: CategorySlug) => void;
  shopSearch: string;
  setShopSearch: (q: string) => void;
  shopMakes: string[];
  setShopMakes: (makes: string[]) => void;
  vehicleSelection: VehicleSelection;
  setVehicleSelection: React.Dispatch<React.SetStateAction<VehicleSelection>>;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'autovault_cart_v1';

function readInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) {
      return DEFAULT_CART_ITEMS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is CartItem =>
          typeof item?.productId === 'string' &&
          typeof item?.quantity === 'number' &&
          item.quantity > 0 &&
          PRODUCTS.some((p) => p.id === item.productId),
      );
    }
  } catch {
    // Fallback cleanly if storage is blocked
  }
  return DEFAULT_CART_ITEMS;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('av-brk-001');
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [shopCategory, setShopCategory] = useState<CategorySlug>('all');
  const [shopSearch, setShopSearch] = useState<string>('');
  const [shopMakes, setShopMakes] = useState<string[]>([]);
  const [vehicleSelection, setVehicleSelection] = useState<VehicleSelection>({
    make: 'toyota',
    model: 'corolla',
    year: '2015',
    engine: '1.8L Dual VVT-i',
  });
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors in restricted iframes
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigate = (nextRoute: PageRoute, options?: NavigateOptions) => {
    if (options?.productId) {
      setSelectedProductId(options.productId);
    }
    if (options?.category !== undefined) {
      setShopCategory(options.category);
    }
    if (options?.search !== undefined) {
      setShopSearch(options.search);
    }
    if (options?.makes !== undefined) {
      setShopMakes(options.makes);
    }
    setRoute(nextRoute);
    setSearchModalOpen(false);
    if (options?.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToCart = (productId: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const safeQty = Math.max(1, quantity);
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + safeQty } : i,
        );
      }
      return [...prev, { productId, quantity: safeQty }];
    });
    showToast(`Added ${safeQty} × ${product.shortName} to your cart`);
  };

  const updateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
    showToast('Shopping cart cleared');
  };

  const restoreDemoCart = () => {
    setCart(DEFAULT_CART_ITEMS);
    showToast('Sample parts restored to cart');
  };

  const cartDetailed = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((x): x is { product: Product; quantity: number; lineTotal: number } => x !== null);
  }, [cart]);

  const cartCount = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.quantity, 0),
    [cartDetailed],
  );

  const cartSubtotal = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartDetailed],
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId],
  );

  const value: StoreContextValue = {
    route,
    selectedProductId,
    selectedProduct,
    navigate,
    cart,
    cartDetailed,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    restoreDemoCart,
    shopCategory,
    setShopCategory,
    shopSearch,
    setShopSearch,
    shopMakes,
    setShopMakes,
    vehicleSelection,
    setVehicleSelection,
    searchModalOpen,
    setSearchModalOpen,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
