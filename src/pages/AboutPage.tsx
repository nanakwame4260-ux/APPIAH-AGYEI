import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  ABOUT_HERO_IMAGE,
  ABOUT_ROTOR_IMAGE,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="bg-surface pb-20">
      {/* 1. Hero Section */}
      <section className="bg-deep-navy text-white py-14 lg:py-20">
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
            <span className="text-white font-semibold">About Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary-container block">
                About AutoVault Ghana
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Making Genuine Spare Parts Effortless to Source Across Ghana
              </h1>
              <p className="text-sm sm:text-base text-on-primary-container leading-relaxed max-w-2xl">
                Built around Accra&apos;s Abossey Okai and Kumasi&apos;s Suame Magazine automotive
                networks, AutoVault eliminates guesswork, counterfeit risks, and wasted workshop
                trips for everyday drivers and professional mechanics.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { label: 'Verified OEM Brands', icon: ShieldCheck },
                  { label: 'Accra & Kumasi Hubs', icon: Truck },
                  { label: 'WhatsApp VIN Support', icon: MessageCircle },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white"
                  >
                    <item.icon className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-primary-container shadow-2xl">
                <SmartImage
                  src={ABOUT_HERO_IMAGE}
                  alt="AutoVault automotive engineering inspection"
                  className="w-full h-full object-cover"
                  darkFallback
                  fallbackLabel="AutoVault Ghana"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-square rounded-3xl overflow-hidden border border-border-divider bg-white shadow-md">
              <SmartImage
                src={ABOUT_ROTOR_IMAGE}
                alt="Precision cross-drilled automotive brake rotor"
                className="w-full h-full object-cover"
                fallbackLabel="Precision Hardware"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
                Who We Are
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container mt-1">
                Technical Accuracy Meets Fast Ghanaian Logistics
              </h2>
              <p className="text-sm sm:text-base text-text-muted mt-3 leading-relaxed">
                Buying spare parts shouldn&apos;t require spending hours walking crowded lanes or
                gambling on unbranded replacements. We combine structured online vehicle catalogues
                with real human verification on WhatsApp so the first part that arrives at your
                workshop fits cleanly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-border-divider p-5">
                <Wrench className="w-5 h-5 text-secondary-container mb-2.5" />
                <h3 className="font-display font-bold text-base text-primary-container">
                  Built for Car Owners &amp; Workshops
                </h3>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Clear OEM reference codes, unit pricing in Ghana Cedis, and transparent warranty
                  terms on every listing.
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-border-divider p-5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mb-2.5" />
                <h3 className="font-display font-bold text-base text-primary-container">
                  Pre-Dispatch Inspection
                </h3>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Every brake set, strut, and electrical unit is checked against your chassis
                  before courier dispatch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Purpose & Direction (Mission & Vision) */}
      <section className="bg-background-subtle border-y border-border-divider py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-border-divider p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-secondary-container/10 text-secondary-container flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-display font-extrabold text-xl text-primary-container">
              Our Mission
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              To make reliable, verified automotive spare parts accessible anywhere in Ghana
              through transparent pricing, accurate vehicle compatibility matching, and responsive
              WhatsApp guidance.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-border-divider p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container/10 text-primary-container flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display font-extrabold text-xl text-primary-container">
              Our Vision
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              To become West Africa&apos;s most trusted automotive aftermarket platform — setting
              the benchmark for genuine component traceability and same-day workshop fulfillment.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
            What Guides Us
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container mt-1">
            Four Core Principles Behind Every Order
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: 'Zero Counterfeits',
              desc: 'We stand firmly behind authentic Bosch, Denso, KYB, NGK, Mann Filter, and Brembo components.',
            },
            {
              icon: Wrench,
              title: 'Exact Fitment First',
              desc: 'We verify engine size, year, and lug patterns before shipping so mechanics never stall.',
            },
            {
              icon: Truck,
              title: 'Speed Across 16 Regions',
              desc: 'Organized Accra & Kumasi logistics deliver reliably across Greater Accra, Ashanti, Western, and Northern Ghana.',
            },
            {
              icon: Award,
              title: 'Honest Ghana Cedi Pricing',
              desc: 'Clear unit quotes without hidden middleman markups or surprise fees at delivery.',
            },
          ].map((val) => (
            <div
              key={val.title}
              className="bg-white rounded-2xl border border-border-divider p-6 space-y-2.5"
            >
              <val.icon className="w-6 h-6 text-secondary-container" />
              <h3 className="font-display font-bold text-base text-primary-container">
                {val.title}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Dark Navy Why Choose AutoVault + 3-Step Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="bg-deep-navy text-white rounded-3xl p-8 sm:p-12">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
              A Simple Way to Get Your Parts
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
              From Part Search to Your Garage in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Search or Filter by Vehicle',
                desc: 'Browse by system category or select your Toyota, Honda, Nissan, Hyundai, Kia, Benz, or BMW model.',
              },
              {
                num: '02',
                title: 'Confirm via WhatsApp',
                desc: 'Send your cart or VIN to +233 55 459 2486 for rapid mechanic verification.',
              },
              {
                num: '03',
                title: 'Receive & Install',
                desc: 'Collect at Abossey Okai / Suame Magazine or receive courier delivery nationwide.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2"
              >
                <span className="font-spec-code text-xs font-bold text-secondary-container">
                  STEP {step.num}
                </span>
                <h3 className="font-display font-bold text-lg text-white">{step.title}</h3>
                <p className="text-xs text-on-primary-container leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final Customer Support CTA */}
        <div className="bg-white rounded-2xl border border-border-divider p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-extrabold text-xl text-primary-container">
              Ready to Source Genuine Parts for Your Vehicle?
            </h3>
            <p className="text-sm text-text-muted mt-1">
              Explore our live catalogue or speak directly with our specialists right now.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="inline-flex items-center gap-2 bg-secondary-container hover:bg-orange-hover text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>Shop Spare Parts</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl('Hello AutoVault Ghana, I would like to speak with a specialist.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
