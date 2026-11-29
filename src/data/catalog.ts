import { CategoryInfo, Product } from '../types/store';

export const AUTOVAULT_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC6hHPol3muMPufgA6KJ1gBWeqcQ0Qbbki6yPT8veIY6oeC2L80nhg7OLzEYVGa-XPEYT7st0k-WfFXRSDy2CeqnwCQ-xrNVAfaBWEwZam0cBTcVeFD6iBdAPwWqy0mgjcp8TMmDufr2RfQ8eCwYdgv1vARz-jgPEII-u4l2v9pqBs7a_wc0YeD0DL9Z5aCtaDEc0H0F5TvVUIE_QfBfkQJXR2kNVky8ncuMgE0RprGogC1UEqbVw6_MGEy';

export const HERO_SHOWCASE_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBmOoJN7QpwfnQM3BYS4QOw5iUceeA1zpwvOBG3ECxgRO2cCyz_gCOysfiK5Deef_aIeFaLFngpOfHQALPmnr4Kql1ItupRVCv5jdTa3n_uHvEpENv5Chins4WaBEFq7iHq0wvnWvuL3iq5S9eb8HZLSdluNgDrQ8WRRtkW9vUsgwevzhWnfPrJLG_UmNrqT6GGB41BcSxthV1SYP4nwFQW9lmQVhku32fsXt8y5yYc';

export const ABOUT_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtXiGCaqZOpuAuseUi374sMhlzhYGyF8iQNngBlnsxFYanZw69oBN-Z6U542OsyiLBQh2z8AOnJMbjbi2r65njnIfUV0_Yuq2x-FSsOonjPFVOv24gTM62TWAz0BfsyjqzYPyz3u58sZNB_sASWTxtPPU1bNClj2XXw9doUUpFQBNzgYkA-OoofAFctQlymuz23u-n9hWYe7XNgLCsbqxpteoOHbKB7iBMEL2m0AQO';

export const ABOUT_ROTOR_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDNNPqB0XJKUtVvLRWIn3qZRYlaUnCGaO3JlLlBVMBaNcaSAWaSruk8yc_muqBK10kFBG3iq-5Zvwwc7Z802mtZM1v1YjL7QYbX4nqhS4IV3GEP7O7zM8znOKOairvU4hn_WLlVaBtd6vt7REdea8ym-psln8xQoI3V9_JDs2CjiOJCNkel299XoMl_Bu3zzn63cDp2rGHgsMbZsiTPztzOpF4KgcqoIQbgJSqjzGFk';

export const CATEGORIES_MASTER_SHOWCASE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBfDN0FeRm9VQM5O2XBrP1Ife1pJ0AafsxPYv9w8FEx24JLsGWFmA5ErQLizIDG6m292OlsfauXNnS4GBVQJ8fHQGHf0tRnHg8K52hEhoRnWpZkJUde_C6v2KTOzOoIwsC_ckkRzWMRJjZB_xu8NbkDdcag3oQibNCxHptAjulb5ku5Yx2wCVpg_toGWSbZCVfQ7rCprOd5ymZhaMmzXP7MrPyxW9ZMEIuGkCRzUzyyaw';

export const BATTERY_SHOWCASE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCZSGt6LlgAVnHd1_-1tfLL4GR9yNYorzMVDYnxWGDyGIixU94qIUHM9xjAo4_xxVTB6mlFT9sek7WuvNTDpUBJgwlzG_wBnqi6tfpSYPitMPuJyYU-zpU4J-87r2ycamUZUSnXsDQFlEtqPFxDdz7eJY0h7y5YfiUX6BKHcYZQhBtIs4TbjvBBcfL5mVR1zchXfshuiy-mOer7HluthelaBypq8v3s7uH2mbvHI7N-WA';

export const WHATSAPP_NUMBER = '233554592486';
export const WHATSAPP_DISPLAY = '+233 55 459 2486';
export const SUPPORT_EMAIL = 'nanakwame4160@gmail.com';

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function formatCedis(amount: number): string {
  return `GH₵ ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export const GHANA_REGIONS = [
  'Greater Accra',
  'Ashanti',
  'Western',
  'Central',
  'Eastern',
  'Northern',
  'Volta',
  'Upper East',
  'Upper West',
  'Bono',
  'Bono East',
  'Ahafo',
  'Oti',
  'Savannah',
  'North East',
  'Western North',
];

export const VEHICLE_MODEL_DATABASE: Record<string, { label: string; models: string[] }> = {
  toyota: {
    label: 'Toyota',
    models: ['Corolla', 'Camry', 'Yaris', 'RAV4', 'Hilux', 'Land Cruiser'],
  },
  honda: {
    label: 'Honda',
    models: ['Civic', 'Accord', 'CR-V', 'Fit', 'HR-V', 'Pilot'],
  },
  nissan: {
    label: 'Nissan',
    models: ['Sentra', 'Altima', 'Qashqai', 'Rogue', 'Navara', 'Hardbody'],
  },
  hyundai: {
    label: 'Hyundai',
    models: ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Accent'],
  },
  kia: {
    label: 'Kia',
    models: ['Cerato', 'Optima', 'Sportage', 'Sorento', 'Rio'],
  },
  'mercedes-benz': {
    label: 'Mercedes-Benz',
    models: ['C-Class', 'E-Class', 'GLC', 'GLE', 'S-Class', 'Sprinter'],
  },
  bmw: {
    label: 'BMW',
    models: ['3 Series', '5 Series', 'X3', 'X5', '1 Series'],
  },
  volkswagen: {
    label: 'Volkswagen',
    models: ['Golf', 'Passat', 'Tiguan', 'Polo', 'Touareg'],
  },
  ford: {
    label: 'Ford',
    models: ['Focus', 'Fusion', 'Escape', 'Explorer', 'Ranger', 'F-150'],
  },
  mitsubishi: {
    label: 'Mitsubishi',
    models: ['Lancer', 'Outlander', 'Pajero', 'L200'],
  },
};

export const VEHICLE_YEARS = [
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  '2018',
  '2017',
  '2016',
  '2015',
  '2014',
  '2013',
  '2012',
  '2011',
  '2010',
];

export const VEHICLE_ENGINES = [
  { value: '', label: 'All Engines' },
  { value: '1.8L Dual VVT-i', label: '1.8L Petrol (Dual VVT-i)' },
  { value: '1.6L Petrol', label: '1.6L Petrol' },
  { value: '2.0L Petrol', label: '2.0L Dynamic Force' },
  { value: '2.5L V6', label: '2.5L Petrol / V6' },
  { value: '2.8L Turbo Diesel', label: '2.8L / 3.0L Turbo Diesel' },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'cat-engine',
    slug: 'engine',
    numberLabel: 'Category 01',
    kicker: 'Power Core',
    title: 'Engine Parts',
    shortTitle: 'Engine Parts',
    description: 'Explore essential components designed for vehicle engine maintenance and repair.',
    itemCountLabel: '340+ Items',
    shopCount: 340,
    badge: 'OEM',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC43FwfOaJ7bPzvluPmx-JQxZoK6Nn6ZK5jcqvwE7e1cR9XJClhiJF_IUPdLqWSB55yOW_09PYzF_hQOXGrrtnaAZWZEGfpKnkw1IJPewKaD_2zm9CDCndHFKKbyQcSn-1HejaDVGTNDVkCcyevT3rUq92xnSFo5g-yKeMUe8qx_TMapSjS4ePZEiwuz25yJzQ78p0cWWSC2X4SJZNQvgpMBlvUQBUsAu0EQpM4HJqM',
    supportedMakes: ['toyota', 'honda', 'nissan', 'hyundai', 'kia', 'universal'],
    makesSummary: 'Toyota · Honda · Nissan · Hyundai',
    subcategories: ['Spark Plugs', 'Pistons', 'Engine Belts', 'Engine Mounts', 'Gaskets', 'Water Pumps'],
  },
  {
    id: 'cat-brakes',
    slug: 'brakes',
    numberLabel: 'Category 02',
    kicker: 'Stopping Power',
    title: 'Brake Systems',
    shortTitle: 'Brake Systems',
    description: 'Explore braking components used in vehicle maintenance and replacement.',
    itemCountLabel: '185+ Items',
    shopCount: 185,
    badge: 'Fast Moving',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-9BjxvzynrukBHx-Vz_dcBZ7rQ6bEdE1rbQKgG9-RMHfekDgblS34O2bWcRP7dNDf8LCU4sF7SI5kAlEc5f5iXoLzS1kCU_uBos8WrVIMYSv7qdq_h9jIexZk15as9Op848LBcBubtB9GViIPMwJWAc9Ul7HMq4Lz83QNSAovEfPwcQOJ18Xu4mNZAjck0VS2GbuH-V_wDCkDzxlTnLZcqPaWWkIoXp7l3A5Ur_42',
    supportedMakes: ['toyota', 'honda', 'nissan', 'mercedes-benz', 'bmw', 'hyundai', 'universal'],
    makesSummary: 'Toyota · Honda · Mercedes-Benz · BMW',
    subcategories: ['Brake Pads', 'Brake Discs', 'Brake Shoes', 'Brake Calipers', 'Master Cylinders'],
  },
  {
    id: 'cat-suspension',
    slug: 'suspension',
    numberLabel: 'Category 03',
    kicker: 'Ride & Handling',
    title: 'Suspension & Steering',
    shortTitle: 'Suspension & Steering',
    description: 'Browse components associated with vehicle suspension, handling, and steering systems.',
    itemCountLabel: '220+ Items',
    shopCount: 220,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDaDuqmwCr6amjO6chD5AVrmgDfc0g4ulhwNalSQSwdFetNNQtVarf9fRzjY1P20vZ0YJuBgWG_xwn1hCkDXFqS02tA2CVdWSuV0rHxqBXiB3qKsOwc2BzP4wBrC8vSkfpglN53BExUI0XVAMyRtYj5QXZYToBJivhnrXQh9zEk9Bo6SILhdy3xyNNXA_hr7nHVGCeL2XSQYDj0UgMPUZxrGj4NyJkiRmJUe2_yqbF9',
    supportedMakes: ['toyota', 'honda', 'nissan', 'kia', 'hyundai', 'universal'],
    makesSummary: 'Toyota · Honda · Nissan · Kia',
    subcategories: ['Shock Absorbers', 'Struts', 'Ball Joints', 'Tie Rod Ends', 'Control Arms', 'Stabiliser Links'],
  },
  {
    id: 'cat-electrical',
    slug: 'electrical',
    numberLabel: 'Category 04',
    kicker: 'Ignition & Power',
    title: 'Electrical Parts',
    shortTitle: 'Electrical Parts',
    description: 'Discover electrical components used in vehicle starting, charging, and electrical systems.',
    itemCountLabel: '160+ Items',
    shopCount: 160,
    badge: '1 Yr Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBR_JIezsRgXPoRvVLpXDNYKX_QREhT3m_MNT03JGjg0xvz6Jm13y7YDy9AJxsordlfCmZJmIv0iLAxSbpiHTYaoljmq9UFDX-N5Ima8_nkPYKPeQiNL5vsZsfKGsVJf9SmmAWApDKtXmFnNaNziNUmHK6IT0jVGfbxh8ok-n_Gt4pfkbIo3E8W82kTtFxX-zyhcDSYgoQmkq_YPcxIb5uoharGOKWxhjml_ePnTe7q',
    supportedMakes: ['toyota', 'honda', 'hyundai', 'mercedes-benz', 'bmw', 'universal'],
    makesSummary: 'Toyota · Honda · Hyundai · Benz',
    subcategories: ['Alternators', 'Starters', 'Batteries', 'Sensors', 'Ignition Coils', 'Relays'],
  },
  {
    id: 'cat-filters',
    slug: 'filters',
    numberLabel: 'Category 05',
    kicker: 'Routine Service',
    title: 'Filters & Lubricants',
    shortTitle: 'Filters & Fluids',
    description: 'Explore products associated with routine vehicle servicing and maintenance.',
    itemCountLabel: '95+ Items',
    shopCount: 95,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDyOs2B8NJ9Fdnm5HBm1cAswkrcreXQ1a1kMeiQbIGAPdzxpYXPmVCUiHpB5dJozray_fuBVql1Kx5t_l3kd4Fu6CZTNF60ue45r2fcNE7XTJrlnexRrPmMVugtQMLETBI3aTu9qbfjPfBgGVO-GXI7yf1mNbS_G7-xlfBi0Qf52-rHfGDTGXBahnaPTumW8mHT3Xd628iTnVKIkgqkWbU2zOJsymHoUSPJ0bzoAFUs',
    supportedMakes: ['toyota', 'honda', 'nissan', 'hyundai', 'kia', 'bmw', 'mercedes-benz', 'universal'],
    makesSummary: 'Toyota · Honda · Nissan · Hyundai · Kia',
    subcategories: ['Oil Filters', 'Air Filters', 'Fuel Filters', 'Cabin Filters', 'Synthetic Oils'],
  },
  {
    id: 'cat-transmission',
    slug: 'transmission',
    numberLabel: 'Category 06',
    kicker: 'Drivetrain',
    title: 'Transmission & Clutch',
    shortTitle: 'Transmission & Clutch',
    description: 'Browse components associated with vehicle transmission and clutch systems.',
    itemCountLabel: '110+ Items',
    shopCount: 110,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3NqJhR_cMNrjV1VLKo29pdSpxhaLdJhSDM2rw8RYT5mbovl5pz2eZsnoDOuSbpLtuvnUD4ZW13nEitN6TdifwZIyvrixAx9P6uW5SDtcroJZsMmXyFQkYNGBkOCkiEi09KDsFgeilZPgy0dTNGF8gedW8LEYGFRXrWpSDimNAghPF10glxNi6-bbqI9YQw_MsRFV8nEGe9cOB6t9J_5mpsshOvRe1yTWXrZUJUwkY',
    supportedMakes: ['toyota', 'honda', 'nissan', 'hyundai', 'universal'],
    makesSummary: 'Toyota · Honda · Nissan',
    subcategories: ['Clutch Plates', 'Pressure Plates', 'Bearings', 'Gearbox Parts', 'Mounts'],
  },
  {
    id: 'cat-body',
    slug: 'body',
    numberLabel: 'Category 07',
    kicker: 'Exterior & Visibility',
    title: 'Body Parts & Lights',
    shortTitle: 'Body & Lighting',
    description: 'Explore selected vehicle exterior and body replacement components.',
    itemCountLabel: '140+ Items',
    shopCount: 140,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCX-AxyQ4z1LiASua5Pf3QMPLDD2C4LEyCDcJcxnmFBaqBbHY1idMyYi9CdhHbyDLTgTGBhncIZTvJ8QONp5JnEM0kQkKJUwE_9HC35IUAmRx2iCFZCPOSkDWm2FL8mmpml5sBIjhESSTKdRzeDXGMHIwAUqA9W2ZsyB3HjRZ3B494M2TqsJqa0EVBeNLVKslaZMmtc74ykgxhan3jpfP51kooKiJ50KTgbSs93tMWe',
    supportedMakes: ['toyota', 'honda', 'hyundai', 'kia', 'nissan', 'universal'],
    makesSummary: 'Toyota · Honda · Hyundai · Kia',
    subcategories: ['Headlights', 'Tail Lights', 'Side Mirrors', 'Bumpers', 'Grilles', 'Door Handles'],
  },
  {
    id: 'cat-accessories',
    slug: 'accessories',
    numberLabel: 'Category 08',
    kicker: 'Care & Comfort',
    title: 'Car Accessories',
    shortTitle: 'Accessories & Care',
    description: 'Discover useful automotive accessories and vehicle enhancement products.',
    itemCountLabel: '85+ Items',
    shopCount: 85,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAuYxBFR3diECDCvwCMeFCdLLckH5I-B-DTHOXEj2BctX8fejnx15Jl_9SwAsNs6ZsI0UGWdy_Egz7XUxKhCLz9DH5gltcrX-nKMHWYJPfbUxQuKY-TB4KSybD0xyH3-4yLQEWvd6WrCd922DETCs-jCOERgYDgjJmNmCdwraeu8OLF7GPd9zcpDk_3xviLDQ-5gtoisNg2vOJfcGXlP37CIH3CYhg-025cuL9UjTpb',
    supportedMakes: ['toyota', 'honda', 'nissan', 'hyundai', 'kia', 'mercedes-benz', 'bmw', 'universal'],
    makesSummary: 'Universal Fit · All Makes',
    subcategories: ['Floor Mats', 'Wiper Blades', 'Battery Jumpers', 'Car Covers', 'Interior Essentials'],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'av-brk-001',
    sku: 'AV-BRK-001',
    oemCode: '04465-02220',
    name: 'Toyota Corolla Ceramic Front Brake Pads Kit',
    shortName: 'Toyota Corolla Brake Pads',
    brand: 'Bosch',
    categorySlug: 'brakes',
    categoryLabel: 'Brake Systems',
    price: 350,
    unitLabel: 'Set of 4 Pads',
    stockStatus: 'In Stock',
    stockLocationNote: 'Genuine In Stock (Accra Warehouse)',
    inStock: true,
    fitmentSummary: 'Fits Toyota Corolla 2010–2021 (1.6L / 1.8L)',
    supportedMakes: ['toyota'],
    supportedModels: ['corolla', 'yaris'],
    yearRange: '2010–2021',
    position: 'Front',
    productType: 'Brake Pads',
    condition: 'New',
    warranty: '12-Month Fitment Warranty',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAzbmA29Fqse5fCPv69R2mNvSY8vAOA13mcmaXWxJPw0AxfbKjpnOIzHKBgzb3ngWklZ08G4Oc5g4M_fJ5u8VC8TrMOYUlBfkYm7ptso5Tk70uj7kX32L6jT7tv5VlYnfn1wJKeIJe2SA0CTCcQGtlL5cfGr-kwN4UAFK_LEVuwTmhKBk-P9SPglKaRcIZFcOXHVgRqzIIRsKtpcBltqqiih0I54CV1Zv4eWyFa90CL3w',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrAzbmA29Fqse5fCPv69R2mNvSY8vAOA13mcmaXWxJPw0AxfbKjpnOIzHKBgzb3ngWklZ08G4Oc5g4M_fJ5u8VC8TrMOYUlBfkYm7ptso5Tk70uj7kX32L6jT7tv5VlYnfn1wJKeIJe2SA0CTCcQGtlL5cfGr-kwN4UAFK_LEVuwTmhKBk-P9SPglKaRcIZFcOXHVgRqzIIRsKtpcBltqqiih0I54CV1Zv4eWyFa90CL3w',
        label: 'Front view',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKpdMRuXrYnXk2rW4v1ck30c_wjmPgFck9OPOp4oIMGds3n427K7fXdot_bTlAPDrO85VCSXTojygLswrcMkTVPZoyxyhFH2F_7S_uHeCBPO0BP26DxLqUPM4nnuDXYV9vj7a-tfQFW2yQJLH9BFAVzJhY5dDCZsdag2MtQS7cFpXk75L1a1mR8bWL_z6m-wtEa-QHnUWE_M5XLVy3byMXC8v4GfHK3SSMm-Cy-o1z',
        label: 'Side view',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDses_I81qRC6dOfpJ6i5X-GOPYecjzX3A4r1UqJ9b4-mbcrPZf-hQ1Lb3SIJLXgRNxafSUZLpW7pE3y2ir9bL4XWk_wgCl3VTVDxzbr2aGCaPHDMAldz9Oc2VFSzL1eyd2reaQjxR1FbF30UgOFIsl6_KXg8ookti6UCpSuMdD34qUhAfy118UW1-jNdcgufbXisenNLCUTfMLm27DtZ7FvedXMMDTP3if-xxE8YQV',
        label: 'Back view',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOaKzgvAkdUdDWaOQEMxNVZivR4-3T_e-9_c7ab5Dykojp8Okeol8gqAX1RZZfCnl_Wt1p3pfHDNbc4mdFlWWQribFI6yeQZWN9UQLyHHyQqVfQnBTHXQzBCw1tV7UwOtg1pEKcdR60lyxVDuCq1z3375uW03FmrVAKTJgFfBKhgXyXNSGXuXVccq441s9L9In6lX9IzC0tNMOVVI48bcG8FGJ7kaoz7jKYDQhRMhr',
        label: 'Product packaging',
      },
    ],
    description:
      'Bosch Toyota Corolla Brake Pads (AV-BRK-001) are formulated with advanced ceramic-metallic friction compounds to provide quiet, low-dust, and fade-resistant stopping power in heavy Accra traffic and highway driving alike.',
    highlights: [
      'Precision-chamfered edges prevent brake squeal and vibration',
      'Multi-layer anti-noise shim for smooth pedal feel',
      'Direct OEM fitment with zero modification required',
    ],
    technicalSpecs: [
      { label: 'Friction Material', value: 'Low-Metallic Ceramic' },
      { label: 'Axle Position', value: 'Front Axle (Set of 4 Pads)' },
      { label: 'Wear Indicator', value: 'Acoustic Wear Sensor Included' },
      { label: 'OEM Reference', value: '04465-02220 / AV-BRK-001' },
    ],
    compatibilityNote:
      'Compatible with Toyota Corolla (2010–2021) 1.6L and 1.8L petrol models. Share your chassis/VIN number on WhatsApp for instant mechanic verification.',
    featured: true,
  },
  {
    id: 'av-flt-002',
    sku: 'AV-FLT-002',
    oemCode: '90915-YZZN1',
    name: 'Toyota Genuine Heavy Duty Spin-on Engine Oil Filter',
    shortName: 'Toyota Engine Oil Filter',
    brand: 'Denso',
    categorySlug: 'filters',
    categoryLabel: 'Filters & Lubricants',
    price: 80,
    unitLabel: 'Includes O-Ring',
    stockStatus: 'In Stock',
    stockLocationNote: 'OEM Sealed Fresh Spec',
    inStock: true,
    fitmentSummary: 'Universal Toyota Dual VVT-i (Corolla, Camry, RAV4)',
    supportedMakes: ['toyota'],
    supportedModels: ['corolla', 'camry', 'yaris', 'rav4'],
    yearRange: '2008–2024',
    position: 'Engine Block',
    productType: 'Spin-on Oil Filter',
    condition: 'New',
    warranty: 'OEM Certified',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAgZ4GzVdKGsGapl2YDPDQYH7jX6gJTtpCobGxkbVXBekXqiYaXL8CSLP54yTD8d1biMCvkBfbCT25qYttvk9mY_QI4DMyzuRzcDVnj1dWmWHLtqGeLMRwKz5sIT7NguoWYd1rOgPPpo9yAocGAlEy3eX5AyyhekIJBeHfi_pK4vw7bB8iyXUbz9mi4c6zjo-gR0ECYzaMoXf3yGjfQDKTNpdKce1mECyffHGTO_et2',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgZ4GzVdKGsGapl2YDPDQYH7jX6gJTtpCobGxkbVXBekXqiYaXL8CSLP54yTD8d1biMCvkBfbCT25qYttvk9mY_QI4DMyzuRzcDVnj1dWmWHLtqGeLMRwKz5sIT7NguoWYd1rOgPPpo9yAocGAlEy3eX5AyyhekIJBeHfi_pK4vw7bB8iyXUbz9mi4c6zjo-gR0ECYzaMoXf3yGjfQDKTNpdKce1mECyffHGTO_et2',
        label: 'Filter Assembly',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKqExfrN3eMXM3Dsf9GtR4xNKp6-TxGP4QRKRw3xVQtO8FdBmS6hdbIoRZGuS6kMoZXnYy3CdM3ela16e5I1aML8V65iwIH9VRrkuc_hJByaBPpgM0r48_hZiqKGLAP3SinL2ggUhoOKPzGdfZIJl_W3_-S8yo09mViTBh8jRSzI6ZSzMBcRE3x_wuMAR4gEAromwwHohlbcSdoi-5mYzRTBHy8Fx2ohY8pHRy5yJv',
        label: 'Seal Detail',
      },
    ],
    description:
      'Genuine Denso spin-on engine oil filter engineered with dual-stage synthetic media to trap micro-contaminants and preserve engine oil pressure under high tropical temperatures.',
    highlights: [
      'High-capacity pleated filtration media resists thermal breakdown',
      'Pre-lubricated silicone anti-drainback valve prevents dry cold starts',
      'Includes factory-spec Viton sealing gasket',
    ],
    technicalSpecs: [
      { label: 'Filter Type', value: 'Spin-on Full Flow Canister' },
      { label: 'Thread Pitch', value: '3/4-16 UNF' },
      { label: 'Bypass Valve', value: '1.0 bar Rated' },
      { label: 'OEM Reference', value: '90915-YZZN1 / AV-FLT-002' },
    ],
    compatibilityNote:
      'Fits Toyota Corolla, Camry, Yaris, and RAV4 1.5L, 1.8L, and 2.5L Dual VVT-i petrol engines.',
    featured: true,
  },
  {
    id: 'av-sus-003',
    sku: 'AV-SUS-003',
    oemCode: 'SHK-9921',
    name: 'Heavy Duty Gas Front Shock Absorber Assembly',
    shortName: 'Front Heavy Shock Absorber',
    brand: 'KYB',
    categorySlug: 'suspension',
    categoryLabel: 'Suspension & Steering',
    price: 620,
    unitLabel: 'Per Piece',
    stockStatus: 'High Demand',
    stockLocationNote: '24-Month Manufacturer Warranty',
    inStock: true,
    fitmentSummary: 'Fits Honda CR-V, Civic & Toyota Corolla / RAV4',
    supportedMakes: ['toyota', 'honda'],
    supportedModels: ['corolla', 'rav4', 'civic', 'cr-v'],
    yearRange: '2012–2022',
    position: 'Front Left / Right',
    productType: 'Gas Strut Assembly',
    condition: 'New',
    warranty: '24-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCu7vssR5hfSl_zrDz1iMR83_bmgFMxrpirdjtSv_pwISRqt1a5TZqVwVQE_hdvlKK-oH_U1lvbwjjEPN_exJKRDUrCnOwGHMEdQG0W3SoIsNukbNT4U-POba8QeRhHF0KX-mv3dafabWir-NFMazR0aTY23LhR4QoeTRCPUJzbQOnbDfkrQcHvIT285TmqNpJNb5vvrk8ZWNky1F7nYnJMzoiQI6e4NTvP9MGKb9gt',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu7vssR5hfSl_zrDz1iMR83_bmgFMxrpirdjtSv_pwISRqt1a5TZqVwVQE_hdvlKK-oH_U1lvbwjjEPN_exJKRDUrCnOwGHMEdQG0W3SoIsNukbNT4U-POba8QeRhHF0KX-mv3dafabWir-NFMazR0aTY23LhR4QoeTRCPUJzbQOnbDfkrQcHvIT285TmqNpJNb5vvrk8ZWNky1F7nYnJMzoiQI6e4NTvP9MGKb9gt',
        label: 'Strut Assembly',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSSWErLgEe6eJypD9C2cLI8YSpn5BZS0Q_EhnpsFqAAZTvxcNSrxt5ljYGNB-P-CNAzKK-h5CBUFsTo5HvOtDC7EmVIE9-st4keEcFjlk6YxiQLYkU9EXOqYAHwLZ9KjJBDxvLUvicpPRUwIiQgC5555I-CY2l2srrOF6giYSe5e4VEA0BKmYCPrVmoGqJ1-Z3EJgtwksuT7ziydWxPP1aIHo4dxxNKJAglfkLuvZW',
        label: 'Spring & Damper',
      },
    ],
    description:
      'Nitrogen-pressurized KYB heavy duty gas shock absorber engineered for demanding road conditions. Eliminates bottoming out on speed bumps and restores factory steering response.',
    highlights: [
      'Pressurized nitrogen gas prevents aeration and fade on rough roads',
      'Triple-lip Viton oil seal resists dust and mud intrusion',
      'Reinforced mounting brackets matched to factory geometry',
    ],
    technicalSpecs: [
      { label: 'Damping Type', value: 'Twin-Tube Nitrogen Gas' },
      { label: 'Axle Position', value: 'Front Suspension Strut' },
      { label: 'Piston Rod', value: 'Hard-Chromed 22mm' },
      { label: 'Part Number', value: 'SHK-9921 / AV-SUS-003' },
    ],
    compatibilityNote:
      'Compatible with Toyota Corolla E160/E170, RAV4 (2016–2022), Honda CR-V & Civic (2012–2018). Confirm left or right side on WhatsApp.',
    featured: true,
  },
  {
    id: 'av-elc-004',
    sku: 'AV-ELC-004',
    oemCode: '75AH-800CCA',
    name: 'PowerMax Pro 12V Maintenance-Free Heavy Duty Car Battery',
    shortName: 'PowerMax Pro 12V Battery',
    brand: 'Bosch',
    categorySlug: 'electrical',
    categoryLabel: 'Electrical & Ignition',
    price: 950,
    unitLabel: 'Immediate Dispatch',
    stockStatus: 'In Stock',
    stockLocationNote: 'Tropical Calibrated · 12-Mo Warranty',
    inStock: true,
    fitmentSummary: 'Universal 75Ah Tropical Climate Spec (SUVs & Sedans)',
    supportedMakes: ['toyota', 'honda', 'hyundai', 'kia', 'nissan', 'mercedes-benz', 'bmw', 'universal'],
    supportedModels: ['corolla', 'camry', 'rav4', 'hilux', 'cr-v', 'tucson', 'sportage'],
    yearRange: 'All Years',
    position: 'Engine Bay Tray',
    productType: '12V AGM / Calcium Battery',
    condition: 'New',
    warranty: '12-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC2A43ov69j0JvOipWd1_W7SaLRRAB6waWzZG0wNn3I4Jt9t9JY_kgHglPzusO3LqcaLz7YqUOO2v1CEThm9bFA9P8oqxcvbkNhIHakc3doCN_irpzcBWVM4zqcCkEACefFIcHoZsZgOFimr_83LWIQUAJBgUWrSA0THji0PDOeg-y8vLEA-NqBdwL9Q7JG49oyboHWiQyxozAQqi-wLlA2XPQqj3unZZ3J_Bf9AEVV',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2A43ov69j0JvOipWd1_W7SaLRRAB6waWzZG0wNn3I4Jt9t9JY_kgHglPzusO3LqcaLz7YqUOO2v1CEThm9bFA9P8oqxcvbkNhIHakc3doCN_irpzcBWVM4zqcCkEACefFIcHoZsZgOFimr_83LWIQUAJBgUWrSA0THji0PDOeg-y8vLEA-NqBdwL9Q7JG49oyboHWiQyxozAQqi-wLlA2XPQqj3unZZ3J_Bf9AEVV',
        label: 'Battery Front',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR_JIezsRgXPoRvVLpXDNYKX_QREhT3m_MNT03JGjg0xvz6Jm13y7YDy9AJxsordlfCmZJmIv0iLAxSbpiHTYaoljmq9UFDX-N5Ima8_nkPYKPeQiNL5vsZsfKGsVJf9SmmAWApDKtXmFnNaNziNUmHK6IT0jVGfbxh8ok-n_Gt4pfkbIo3E8W82kTtFxX-zyhcDSYgoQmkq_YPcxIb5uoharGOKWxhjml_ePnTe7q',
        label: 'Terminal Top View',
      },
    ],
    description:
      'High-cranking 12V 75Ah maintenance-free calcium-lead battery specifically calibrated for West African ambient temperatures. Built-in state-of-charge indicator eye and vibration-resistant plate separators.',
    highlights: [
      '800 Cold Cranking Amps for instant ignition in all conditions',
      'Sealed labyrinth lid eliminates water loss in high heat',
      'Includes 12-month Accra & Kumasi replacement warranty',
    ],
    technicalSpecs: [
      { label: 'Capacity / Voltage', value: '12V / 75Ah' },
      { label: 'Cranking Power', value: '800 CCA' },
      { label: 'Maintenance', value: 'Sealed Maintenance-Free' },
      { label: 'SKU', value: 'AV-ELC-004' },
    ],
    compatibilityNote:
      'Suits most mid-size sedans, SUVs, and 4x4 pickups. Share your terminal orientation (Left/Right positive) on WhatsApp.',
    featured: true,
  },
  {
    id: 'av-eng-005',
    sku: 'AV-ENG-004',
    oemCode: 'ILKAR7B11',
    name: 'NGK Laser Iridium Spark Plugs Set',
    shortName: 'NGK Spark Plugs (Pack of 4)',
    brand: 'NGK',
    categorySlug: 'engine',
    categoryLabel: 'Engine Parts',
    price: 180,
    unitLabel: 'Pack of 4',
    stockStatus: 'In Stock',
    stockLocationNote: 'Japanese OEM Spec',
    inStock: true,
    fitmentSummary: 'Universal Japanese 4-Cyl Engines (Corolla, Civic, Sentra)',
    supportedMakes: ['toyota', 'honda', 'nissan', 'hyundai', 'kia', 'universal'],
    supportedModels: ['corolla', 'camry', 'civic', 'accord', 'sentra', 'elantra'],
    yearRange: '2010–2023',
    position: 'Cylinder Head',
    productType: 'Laser Iridium Spark Plugs',
    condition: 'New',
    warranty: '60,000 km Rated',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMiPu5zDssYzRnyvARpi-gZrICRn1cDUaGd4O4lKsVmp6E5Yw9aZ0XrhWAYQ1FREMP__h8UbAYiNNmlOsgD37Oh_voYRsRgVXUmxwpxr37jb-nCRe4M1JYs6Y5hfRAnA-LLLyvDDKbYzxVnFmOAzcYiNRE4OJNEjVFXjGLEBfoqyMTA_6SuVY9Z8x-50JATPHqzIAexsqOz7Mp8xHC5Bt6R2CpUiBI1gV2Bcdl7uDn',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMiPu5zDssYzRnyvARpi-gZrICRn1cDUaGd4O4lKsVmp6E5Yw9aZ0XrhWAYQ1FREMP__h8UbAYiNNmlOsgD37Oh_voYRsRgVXUmxwpxr37jb-nCRe4M1JYs6Y5hfRAnA-LLLyvDDKbYzxVnFmOAzcYiNRE4OJNEjVFXjGLEBfoqyMTA_6SuVY9Z8x-50JATPHqzIAexsqOz7Mp8xHC5Bt6R2CpUiBI1gV2Bcdl7uDn',
        label: 'Set of 4 Plugs',
      },
    ],
    description:
      'Laser-welded fine iridium tip ensures high durability, stable idling, faster cold starts, and measurable fuel economy improvement on stop-and-go city commutes.',
    highlights: [
      'Laser-welded iridium center electrode resists fouling',
      'Trivalent metal plating prevents thread seizure',
      'Pre-gapped at 1.1mm for instant installation',
    ],
    technicalSpecs: [
      { label: 'Electrode', value: 'Laser Iridium / Platinum Ground' },
      { label: 'Pack Quantity', value: '4 Spark Plugs' },
      { label: 'Thread Reach', value: '26.5mm' },
      { label: 'OEM Reference', value: 'ILKAR7B11 / AV-ENG-004' },
    ],
    compatibilityNote:
      'Compatible with Toyota 1.8L/2.0L Dual VVT-i, Honda i-VTEC, and Nissan MR20DE engines.',
    featured: false,
  },
  {
    id: 'av-brk-006',
    sku: 'AV-BRK-006',
    oemCode: 'BRM-09.A',
    name: 'Brembo Cross-Drilled & Vented Brake Disc Rotor',
    shortName: 'Brembo Vented Brake Rotor',
    brand: 'Brembo',
    categorySlug: 'brakes',
    categoryLabel: 'Brake Systems',
    price: 480,
    unitLabel: 'Per Rotor',
    stockStatus: 'OEM Spec',
    stockLocationNote: 'Precision CNC Balanced',
    inStock: true,
    fitmentSummary: 'Fits Mercedes C-Class, BMW 3-Series & Toyota Camry',
    supportedMakes: ['mercedes-benz', 'bmw', 'toyota'],
    supportedModels: ['c-class', 'e-class', '3-series', 'camry'],
    yearRange: '2012–2022',
    position: 'Front Axle',
    productType: 'Vented Brake Disc',
    condition: 'New',
    warranty: '12-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCt2Ro9zg2fEn3l91o0T6ghBAtly5uCW1cPjNIzdUOZmwnfBu-eyjDdpubBsQNv02V_UFsyMAaodZwpRMYkot6vQ4q_oCneEmihoXeT1tC-GERx5O6hyeLbbDd3I8Osc_5ojLWUUWBMhV7ihsGwPdRzlEhapU5a4AFgGlz3U_rWOvG2HNKuspETLCfFvUlq5n0XD85xEx2LLSuVEzwfYrFMa9e1r_ecUIhfmrGiC2BN',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCt2Ro9zg2fEn3l91o0T6ghBAtly5uCW1cPjNIzdUOZmwnfBu-eyjDdpubBsQNv02V_UFsyMAaodZwpRMYkot6vQ4q_oCneEmihoXeT1tC-GERx5O6hyeLbbDd3I8Osc_5ojLWUUWBMhV7ihsGwPdRzlEhapU5a4AFgGlz3U_rWOvG2HNKuspETLCfFvUlq5n0XD85xEx2LLSuVEzwfYrFMa9e1r_ecUIhfmrGiC2BN',
        label: 'Cross-Drilled Rotor',
      },
    ],
    description:
      'High-carbon vented and cross-drilled brake disc rotor engineered to dissipate heat rapidly during heavy braking and wet-season driving.',
    highlights: [
      'UV-coated anti-corrosion hat and vane protection',
      'Cross-drilled cooling channels reduce brake fade',
      'Mill-balanced to eliminate steering wheel judder',
    ],
    technicalSpecs: [
      { label: 'Diameter', value: '295mm / 300mm Vented' },
      { label: 'Coating', value: 'Anti-Corrosion UV Finish' },
      { label: 'Material', value: 'High-Carbon Cast Iron' },
      { label: 'Part Code', value: 'BRM-09.A / AV-BRK-006' },
    ],
    compatibilityNote:
      'Confirm wheel lug pattern (5x112 or 5x114.3) and rotor diameter via WhatsApp before dispatch.',
  },
  {
    id: 'av-flt-007',
    sku: 'AV-FLT-007',
    oemCode: '28113-F2000',
    name: 'High-Flow Engine Air Filter Element',
    shortName: 'Mann Engine Air Filter',
    brand: 'Mann Filter',
    categorySlug: 'filters',
    categoryLabel: 'Filters & Lubricants',
    price: 120,
    unitLabel: 'OEM Quality',
    stockStatus: 'In Stock',
    stockLocationNote: 'Dust-Shielded Micro-Pleat',
    inStock: true,
    fitmentSummary: 'Fits Hyundai Elantra & Kia Cerato 2017–2023',
    supportedMakes: ['hyundai', 'kia'],
    supportedModels: ['elantra', 'tucson', 'cerato', 'sportage'],
    yearRange: '2017–2023',
    position: 'Air Intake Box',
    productType: 'Panel Air Filter',
    condition: 'New',
    warranty: 'OEM Spec',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVZ8BDtBxWSMPHgLhiwcb2qmDr37rsZHq0Ty10rZY_mIpVIzPyPBTOlAet86Hw6wFhWlVBly8FiAieqPntRFibWz11Ddizs5h6CK4wawuA0PJpFJXRpm2oHf92BhQ8gahhh_1tF_U-ecGPj-Fg5QN_Rhp4x-dLDtEkkynzpiOoZprpx-ShJmsJotxBctaJ8rgVQde2kENBVha4ZoqCzxf9dLEaN6Kzsjk9_EjPIjaj',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVZ8BDtBxWSMPHgLhiwcb2qmDr37rsZHq0Ty10rZY_mIpVIzPyPBTOlAet86Hw6wFhWlVBly8FiAieqPntRFibWz11Ddizs5h6CK4wawuA0PJpFJXRpm2oHf92BhQ8gahhh_1tF_U-ecGPj-Fg5QN_Rhp4x-dLDtEkkynzpiOoZprpx-ShJmsJotxBctaJ8rgVQde2kENBVha4ZoqCzxf9dLEaN6Kzsjk9_EjPIjaj',
        label: 'Filter Element',
      },
    ],
    description:
      'Micro-pleated air intake filter built to capture fine Harmattan dust and road soot without choking engine airflow.',
    highlights: [
      '99.5% dust separation efficiency for dusty roads',
      'Molded polyurethane seal prevents unfiltered bypass air',
      'Boosts throttle response and protects MAF sensor',
    ],
    technicalSpecs: [
      { label: 'Media', value: 'Resin-Impregnated Microfiber' },
      { label: 'Seal', value: 'Molded Polyurethane Gasket' },
      { label: 'Service Interval', value: '15,000 km' },
      { label: 'OEM Reference', value: '28113-F2000' },
    ],
    compatibilityNote:
      'Direct fit for Hyundai Elantra (AD/CN7), Kia Cerato/Forte 1.6L & 2.0L.',
  },
  {
    id: 'av-elc-008',
    sku: 'AV-ELC-008',
    oemCode: '27060-0L190',
    name: 'High Output 150A Automotive Alternator',
    shortName: 'Bosch 150A Alternator',
    brand: 'Bosch',
    categorySlug: 'electrical',
    categoryLabel: 'Electrical & Ignition',
    price: 850,
    unitLabel: 'Tested & Certified',
    stockStatus: 'OEM Spec',
    stockLocationNote: 'Bench-Tested Accra Depot',
    inStock: true,
    fitmentSummary: 'Fits Toyota Land Cruiser, Hilux 2.8L & Prado',
    supportedMakes: ['toyota', 'nissan'],
    supportedModels: ['hilux', 'land-cruiser', 'navara', 'rav4'],
    yearRange: '2015–2023',
    position: 'Accessory Belt Drive',
    productType: '150A Alternator',
    condition: 'New',
    warranty: '12-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8VvFad-TDg4qAf2tv85B4fAbWqTQkWo5SAOSatEVZdjP1s4-3gdsjV0dwtrUHyagRbsDcNpYqSlue_AD75GwIXx9LFpVwNdQlHst7sFMZYMIfWyvnDVpJagppA2B2qCGBFUeWYKsTDkSSsUTglz7wtWFSGnhariLfmMUBPlYNLlt_BD3HLtVNsQaz6HsIcBCotJKhYAF3RGd8nn4MHVt5PgWTPWr5edaQ1mHOMsTH',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8VvFad-TDg4qAf2tv85B4fAbWqTQkWo5SAOSatEVZdjP1s4-3gdsjV0dwtrUHyagRbsDcNpYqSlue_AD75GwIXx9LFpVwNdQlHst7sFMZYMIfWyvnDVpJagppA2B2qCGBFUeWYKsTDkSSsUTglz7wtWFSGnhariLfmMUBPlYNLlt_BD3HLtVNsQaz6HsIcBCotJKhYAF3RGd8nn4MHVt5PgWTPWr5edaQ1mHOMsTH',
        label: 'Alternator Unit',
      },
    ],
    description:
      'High-output 150A alternator featuring heavy-gauge copper stator windings and sealed Japanese bearings for sustained AC & accessory loads in traffic.',
    highlights: [
      '150A continuous output supports heavy A/C and auxiliary electronics',
      'Integrated solid-state voltage regulator prevents battery overcharge',
      '100% load-tested prior to warehouse release',
    ],
    technicalSpecs: [
      { label: 'Output Rating', value: '12V / 150 Amps' },
      { label: 'Pulley Type', value: '7-Groove Clutch Pulley' },
      { label: 'OEM Reference', value: '27060-0L190' },
      { label: 'SKU', value: 'AV-ELC-008' },
    ],
    compatibilityNote:
      'Verify connector pin count (3-pin vs 4-pin oval) with our team via WhatsApp.',
  },
  {
    id: 'av-trn-009',
    sku: 'AV-TRN-009',
    oemCode: '31250-02210',
    name: 'Exedy Heavy Duty Clutch Kit & Release Bearing',
    shortName: 'Clutch & Release Bearing Kit',
    brand: 'Denso',
    categorySlug: 'transmission',
    categoryLabel: 'Transmission & Clutch',
    price: 780,
    unitLabel: 'Complete 3-Piece Kit',
    stockStatus: 'In Stock',
    stockLocationNote: 'Accra & Kumasi Stock',
    inStock: true,
    fitmentSummary: 'Fits Toyota Corolla, Hilux & Nissan Hardbody',
    supportedMakes: ['toyota', 'nissan', 'hyundai'],
    supportedModels: ['corolla', 'hilux', 'hardbody', 'navara', 'accent'],
    yearRange: '2010–2020',
    position: 'Bellhousing / Flywheel',
    productType: 'Clutch Kit',
    condition: 'New',
    warranty: '12-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3NqJhR_cMNrjV1VLKo29pdSpxhaLdJhSDM2rw8RYT5mbovl5pz2eZsnoDOuSbpLtuvnUD4ZW13nEitN6TdifwZIyvrixAx9P6uW5SDtcroJZsMmXyFQkYNGBkOCkiEi09KDsFgeilZPgy0dTNGF8gedW8LEYGFRXrWpSDimNAghPF10glxNi6-bbqI9YQw_MsRFV8nEGe9cOB6t9J_5mpsshOvRe1yTWXrZUJUwkY',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3NqJhR_cMNrjV1VLKo29pdSpxhaLdJhSDM2rw8RYT5mbovl5pz2eZsnoDOuSbpLtuvnUD4ZW13nEitN6TdifwZIyvrixAx9P6uW5SDtcroJZsMmXyFQkYNGBkOCkiEi09KDsFgeilZPgy0dTNGF8gedW8LEYGFRXrWpSDimNAghPF10glxNi6-bbqI9YQw_MsRFV8nEGe9cOB6t9J_5mpsshOvRe1yTWXrZUJUwkY',
        label: '3-Piece Clutch Kit',
      },
    ],
    description:
      'Complete 3-piece clutch pressure plate, organic friction disc, and release bearing kit engineered for smooth engagement and extended hill-start life.',
    highlights: [
      'High-heat organic friction compound eliminates chatter',
      'Precision-balanced diaphragm spring cover',
      'Includes heavy-duty thrust release bearing',
    ],
    technicalSpecs: [
      { label: 'Disc Diameter', value: '215mm / 21 Spline' },
      { label: 'Included', value: 'Cover, Disc, Release Bearing' },
      { label: 'OEM Reference', value: '31250-02210' },
      { label: 'SKU', value: 'AV-TRN-009' },
    ],
    compatibilityNote: 'Ideal for commercial and private manual transmissions.',
  },
  {
    id: 'av-bdy-010',
    sku: 'AV-BDY-010',
    oemCode: '81110-02E60',
    name: 'Crystal LED Projector Headlight Assembly (RH/LH)',
    shortName: 'LED Projector Headlight',
    brand: 'Denso',
    categorySlug: 'body',
    categoryLabel: 'Body Parts & Lights',
    price: 1150,
    unitLabel: 'Per Assembly',
    stockStatus: 'Available on Request',
    stockLocationNote: 'Same-Day Hub Dispatch',
    inStock: false,
    fitmentSummary: 'Fits Toyota Corolla 2014–2019 & Honda Civic',
    supportedMakes: ['toyota', 'honda', 'hyundai', 'kia'],
    supportedModels: ['corolla', 'camry', 'civic', 'elantra'],
    yearRange: '2014–2020',
    position: 'Front Left or Right',
    productType: 'Headlight Assembly',
    condition: 'New',
    warranty: '12-Month Seal Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCX-AxyQ4z1LiASua5Pf3QMPLDD2C4LEyCDcJcxnmFBaqBbHY1idMyYi9CdhHbyDLTgTGBhncIZTvJ8QONp5JnEM0kQkKJUwE_9HC35IUAmRx2iCFZCPOSkDWm2FL8mmpml5sBIjhESSTKdRzeDXGMHIwAUqA9W2ZsyB3HjRZ3B494M2TqsJqa0EVBeNLVKslaZMmtc74ykgxhan3jpfP51kooKiJ50KTgbSs93tMWe',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX-AxyQ4z1LiASua5Pf3QMPLDD2C4LEyCDcJcxnmFBaqBbHY1idMyYi9CdhHbyDLTgTGBhncIZTvJ8QONp5JnEM0kQkKJUwE_9HC35IUAmRx2iCFZCPOSkDWm2FL8mmpml5sBIjhESSTKdRzeDXGMHIwAUqA9W2ZsyB3HjRZ3B494M2TqsJqa0EVBeNLVKslaZMmtc74ykgxhan3jpfP51kooKiJ50KTgbSs93tMWe',
        label: 'Headlight Housing',
      },
    ],
    description:
      'UV-hardened polycarbonate projector headlight assembly with crisp cutoff beam pattern and waterproof butyl sealing for rainy-season reliability.',
    highlights: [
      'DOT/SAE optical projector beam prevents oncoming glare',
      'Anti-yellowing UV protective lens coating',
      'Plug-and-play factory wiring harness sockets',
    ],
    technicalSpecs: [
      { label: 'Lens Material', value: 'UV-Coated Polycarbonate' },
      { label: 'Housing', value: 'Moisture-Sealed ABS' },
      { label: 'OEM Reference', value: '81110-02E60' },
      { label: 'SKU', value: 'AV-BDY-010' },
    ],
    compatibilityNote: 'Specify Driver (LH) or Passenger (RH) side when ordering on WhatsApp.',
  },
  {
    id: 'av-acc-011',
    sku: 'AV-ACC-011',
    oemCode: 'AV-WHL-17',
    name: 'All-Weather Alloy Care & Tire Pressure Maintenance Kit',
    shortName: 'Alloy & Tire Maintenance Kit',
    brand: 'Bosch',
    categorySlug: 'accessories',
    categoryLabel: 'Car Accessories',
    price: 260,
    unitLabel: 'Complete Kit',
    stockStatus: 'In Stock',
    stockLocationNote: 'Ready for Dispatch',
    inStock: true,
    fitmentSummary: 'Universal Fit · All Vehicles',
    supportedMakes: ['toyota', 'honda', 'nissan', 'hyundai', 'kia', 'mercedes-benz', 'bmw', 'universal'],
    supportedModels: ['corolla', 'camry', 'civic', 'rav4', 'sportage', 'c-class'],
    yearRange: 'All Years',
    position: 'Universal',
    productType: 'Maintenance & Care Kit',
    condition: 'New',
    warranty: '6-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAuYxBFR3diECDCvwCMeFCdLLckH5I-B-DTHOXEj2BctX8fejnx15Jl_9SwAsNs6ZsI0UGWdy_Egz7XUxKhCLz9DH5gltcrX-nKMHWYJPfbUxQuKY-TB4KSybD0xyH3-4yLQEWvd6WrCd922DETCs-jCOERgYDgjJmNmCdwraeu8OLF7GPd9zcpDk_3xviLDQ-5gtoisNg2vOJfcGXlP37CIH3CYhg-025cuL9UjTpb',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuYxBFR3diECDCvwCMeFCdLLckH5I-B-DTHOXEj2BctX8fejnx15Jl_9SwAsNs6ZsI0UGWdy_Egz7XUxKhCLz9DH5gltcrX-nKMHWYJPfbUxQuKY-TB4KSybD0xyH3-4yLQEWvd6WrCd922DETCs-jCOERgYDgjJmNmCdwraeu8OLF7GPd9zcpDk_3xviLDQ-5gtoisNg2vOJfcGXlP37CIH3CYhg-025cuL9UjTpb',
        label: 'Wheel & Gauge Kit',
      },
    ],
    description:
      'Essential road-readiness kit including calibrated brass tire pressure gauge, heavy-duty valve caps, and rim protector detailing tools.',
    highlights: [
      'Precision dial PSI/Bar gauge reduces uneven tire wear',
      'Compact hard-shell trunk storage pouch included',
      'Universal compatibility across sedans, SUVs, and pickups',
    ],
    technicalSpecs: [
      { label: 'Gauge Range', value: '0–100 PSI / 0–7 Bar' },
      { label: 'Fitment', value: 'Universal Schrader Valve' },
      { label: 'SKU', value: 'AV-ACC-011' },
    ],
    compatibilityNote: 'Compatible with all passenger cars and commercial vans.',
  },
  {
    id: 'av-eng-012',
    sku: 'AV-ENG-012',
    oemCode: '13568-09130',
    name: 'OEM Timing Chain & Tensioner Overhaul Kit',
    shortName: 'Timing Chain & Tensioner Kit',
    brand: 'Denso',
    categorySlug: 'engine',
    categoryLabel: 'Engine Parts',
    price: 890,
    unitLabel: 'Full Timing Kit',
    stockStatus: 'In Stock',
    stockLocationNote: 'Accra Central Warehouse',
    inStock: true,
    fitmentSummary: 'Fits Toyota Corolla, Camry & RAV4 1.8L/2.4L',
    supportedMakes: ['toyota', 'honda'],
    supportedModels: ['corolla', 'camry', 'rav4', 'accord'],
    yearRange: '2010–2020',
    position: 'Engine Timing Cover',
    productType: 'Timing Chain Kit',
    condition: 'New',
    warranty: '12-Month Warranty',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC43FwfOaJ7bPzvluPmx-JQxZoK6Nn6ZK5jcqvwE7e1cR9XJClhiJF_IUPdLqWSB55yOW_09PYzF_hQOXGrrtnaAZWZEGfpKnkw1IJPewKaD_2zm9CDCndHFKKbyQcSn-1HejaDVGTNDVkCcyevT3rUq92xnSFo5g-yKeMUe8qx_TMapSjS4ePZEiwuz25yJzQ78p0cWWSC2X4SJZNQvgpMBlvUQBUsAu0EQpM4HJqM',
    gallery: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC43FwfOaJ7bPzvluPmx-JQxZoK6Nn6ZK5jcqvwE7e1cR9XJClhiJF_IUPdLqWSB55yOW_09PYzF_hQOXGrrtnaAZWZEGfpKnkw1IJPewKaD_2zm9CDCndHFKKbyQcSn-1HejaDVGTNDVkCcyevT3rUq92xnSFo5g-yKeMUe8qx_TMapSjS4ePZEiwuz25yJzQ78p0cWWSC2X4SJZNQvgpMBlvUQBUsAu0EQpM4HJqM',
        label: 'Engine Timing Set',
      },
    ],
    description:
      'Complete factory-spec timing chain, hydraulic tensioner, guide rails, and cam sprockets engineered for quiet valve-train synchronization.',
    highlights: [
      'Heat-treated alloy steel chain links resist stretching',
      'Includes hydraulic tensioner & wear-resistant nylon guides',
      'Matches Toyota 2ZR-FE and 2AZ-FE engine tolerances',
    ],
    technicalSpecs: [
      { label: 'Engine Codes', value: '1ZR-FE / 2ZR-FE / 2AR-FE' },
      { label: 'Components', value: 'Chain, Tensioner, 3 Guides, Gears' },
      { label: 'OEM Reference', value: '13568-09130' },
      { label: 'SKU', value: 'AV-ENG-012' },
    ],
    compatibilityNote: 'Verify engine code on your valve cover or VIN via WhatsApp.',
  },
];

export const DEFAULT_CART_ITEMS = [
  { productId: 'av-brk-001', quantity: 2 },
  { productId: 'av-flt-002', quantity: 1 },
  { productId: 'av-sus-003', quantity: 1 },
];
