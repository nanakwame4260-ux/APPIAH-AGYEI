export type PageRoute =
  | 'home'
  | 'shop'
  | 'categories'
  | 'find-parts'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'about-us'
  | 'contact';

export type CategorySlug =
  | 'all'
  | 'engine'
  | 'brakes'
  | 'suspension'
  | 'electrical'
  | 'filters'
  | 'transmission'
  | 'body'
  | 'accessories';

export interface ProductGalleryImage {
  url: string;
  label: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  oemCode: string;
  name: string;
  shortName: string;
  brand: string;
  categorySlug: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  price: number;
  unitLabel: string;
  stockStatus: 'In Stock' | 'High Demand' | 'OEM Spec' | 'Available on Request';
  stockLocationNote: string;
  inStock: boolean;
  fitmentSummary: string;
  supportedMakes: string[];
  supportedModels: string[];
  yearRange: string;
  position: string;
  productType: string;
  condition: string;
  warranty: string;
  image: string;
  gallery: ProductGalleryImage[];
  description: string;
  highlights: string[];
  technicalSpecs: ProductSpec[];
  compatibilityNote: string;
  featured?: boolean;
}

export interface CategoryInfo {
  id: string;
  slug: Exclude<CategorySlug, 'all'>;
  numberLabel: string;
  kicker: string;
  title: string;
  shortTitle: string;
  description: string;
  itemCountLabel: string;
  shopCount: number;
  badge?: string;
  image: string;
  supportedMakes: string[];
  makesSummary: string;
  subcategories: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface VehicleSelection {
  make: string;
  model: string;
  year: string;
  engine: string;
}
