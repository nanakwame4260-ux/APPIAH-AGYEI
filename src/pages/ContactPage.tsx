import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  CATEGORIES_MASTER_SHOWCASE_IMAGE,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

const FAQS = [
  {
    q: 'How do I make sure a brake pad, shock absorber, or filter fits my car?',
    a: 'Select your make, model, and year in our Find Parts tool or message us on WhatsApp (+233 55 459 2486) with your 17-character chassis/VIN number or a photo of the old part.',
  },
  {
    q: 'Do you deliver outside Accra and Kumasi?',
    a: 'Yes. We provide same-day dispatch across Accra and Kumasi, and 24–48 hour regional parcel delivery to Takoradi, Tamale, Cape Coast, Sunyani, Ho, Koforidua, and all 16 regions.',
  },
  {
    q: 'How do I pay for my spare parts order?',
    a: 'After confirming stock and delivery charges with our team on WhatsApp, you can pay securely via MTN MoMo, Telecel Cash, Bank Transfer, or Cash on Pickup at our hubs.',
  },
  {
    q: 'Can mechanics and garages open bulk sourcing enquiries?',
    a: 'Yes. Workshop owners and fleet managers receive priority quoting and batch dispatch from Abossey Okai and Suame Magazine.',
  },
  {
    q: 'What if a part I need is not listed on the website yet?',
    a: 'Send the vehicle details and part name to our WhatsApp desk. We actively stock and source hard-to-find body parts, sensors, and drivetrain kits daily.',
  },
  {
    q: 'Do your spare parts carry warranties?',
    a: 'Electrical units, batteries, shock absorbers, and genuine OEM kits carry 6 to 24-month manufacturer fitment warranties when installed correctly.',
  },
];

export function ContactPage() {
  const { navigate } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+233 ');
  const [vehicle, setVehicle] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEnquiryUrl, setSubmittedEnquiryUrl] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 5) {
      setFormError('Please enter your name and spare part enquiry details.');
      return;
    }
    setFormError(null);
    const formatted = [
      '*AUTOVAULT GHANA - CUSTOMER ENQUIRY*',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      vehicle.trim() ? `Vehicle: ${vehicle.trim()}` : null,
      `Message: ${message.trim()}`,
    ]
      .filter((x): x is string => x !== null)
      .join('\n');

    setSubmittedEnquiryUrl(buildWhatsAppUrl(formatted));
  };

  return (
    <div className="bg-surface pb-20">
      {/* 1. Header & Hero */}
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
            <span className="text-white font-semibold">Contact Us</span>
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-secondary-container block mb-2">
            Direct Ghanaian Support
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white max-w-3xl leading-tight">
            Talk Directly With Our Auto Parts &amp; Fitment Specialists
          </h1>
          <p className="text-sm sm:text-base text-on-primary-container mt-3 max-w-2xl leading-relaxed">
            Whether you need urgent part verification in Abossey Okai, regional courier quotes, or
            bulk garage sourcing, our team replies promptly on WhatsApp, phone, and email.
          </p>
        </div>
      </section>

      {/* 2. 3 Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href={buildWhatsAppUrl('Hello AutoVault Ghana!')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl border border-border-divider p-6 shadow-md hover:border-whatsapp-green transition-colors flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-whatsapp-green/15 text-whatsapp-green flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block">
                WhatsApp &amp; Direct Call
              </span>
              <span className="font-display font-extrabold text-lg text-primary-container tabular-nums block mt-0.5">
                {WHATSAPP_DISPLAY}
              </span>
              <span className="text-xs text-whatsapp-green font-semibold mt-1 block">
                Fastest Parts Desk Response →
              </span>
            </div>
          </a>

          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="bg-white rounded-2xl border border-border-divider p-6 shadow-md hover:border-secondary-container transition-colors flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-secondary-container/10 text-secondary-container flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block">
                Email Support
              </span>
              <span className="font-display font-bold text-base text-primary-container block mt-0.5 break-all">
                {SUPPORT_EMAIL}
              </span>
              <span className="text-xs text-text-muted mt-1 block">
                Fleet invoices &amp; bulk enquiries
              </span>
            </div>
          </a>

          <div className="bg-white rounded-2xl border border-border-divider p-6 shadow-md flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-primary-container/10 text-primary-container flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block">
                Fulfillment Hubs
              </span>
              <span className="font-display font-extrabold text-lg text-primary-container block mt-0.5">
                Accra &amp; Kumasi, Ghana
              </span>
              <span className="text-xs text-text-muted mt-1 block">
                Abossey Okai &amp; Suame Magazine
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Message Form + Fitment Dark Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-border-divider p-6 sm:p-8">
          <h2 className="font-display font-extrabold text-2xl text-primary-container">
            Send Us a Message
          </h2>
          <p className="text-sm text-text-muted mt-1 mb-6">
            Describe the part you need along with your vehicle make/year, and prepare a direct
            WhatsApp message in one click.
          </p>

          <form onSubmit={handleEnquirySubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-primary-container mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ama Boateng"
                  className="w-full h-11 px-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm text-primary-container focus:outline-none focus:border-secondary-container"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-primary-container mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+233 55 000 0000"
                  className="w-full h-11 px-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm text-primary-container focus:outline-none focus:border-secondary-container"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-primary-container mb-1.5">
                Vehicle Make, Model &amp; Year (Optional)
              </label>
              <input
                type="text"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="e.g. 2016 Toyota Camry 2.5L or Chassis VIN"
                className="w-full h-11 px-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm text-primary-container focus:outline-none focus:border-secondary-container"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-primary-container mb-1.5">
                Part Enquiry or Question *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let us know which spare parts you are looking for..."
                className="w-full p-3.5 rounded-xl border border-border-divider bg-background-subtle text-sm text-primary-container focus:outline-none focus:border-secondary-container"
              />
            </div>

            {formError && <p className="text-xs font-semibold text-status-error">{formError}</p>}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-secondary-container hover:bg-orange-hover text-white px-6 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Prepare WhatsApp Enquiry</span>
            </button>
          </form>

          {submittedEnquiryUrl && (
            <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-primary-container">
                    Your Enquiry Message is Ready!
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Click Open WhatsApp to send your details straight to +233 55 459 2486.
                  </p>
                </div>
              </div>
              <a
                href={submittedEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp-green text-white px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp</span>
              </a>
            </div>
          )}
        </div>

        {/* Fitment & Parts Support Dark Card */}
        <div className="lg:col-span-5 bg-primary-container text-white rounded-2xl overflow-hidden border border-white/10">
          <div className="aspect-[16/10] bg-deep-navy">
            <SmartImage
              src={CATEGORIES_MASTER_SHOWCASE_IMAGE}
              alt="AutoVault automotive spare parts collection"
              className="w-full h-full object-cover"
              darkFallback
              fallbackLabel="Fitment Support"
            />
          </div>
          <div className="p-6 sm:p-7 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary-container block">
              Fitment &amp; Parts Support
            </span>
            <h3 className="font-display font-bold text-xl">
              Mon – Sat · 8:00 AM to 6:00 PM GMT
            </h3>
            <p className="text-xs text-on-primary-container leading-relaxed">
              Need an urgent delivery to a workshop in Spintex, Tema, Kasoa, or Kumasi? Send a
              picture of the worn part directly on WhatsApp for rapid dispatch.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello AutoVault Ghana, I need urgent fitment support for my vehicle.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp-green hover:brightness-95 text-white px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat With Parts Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Interactive 6-Item FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary-container">
            Frequently Asked Questions
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-primary-container mt-1">
            Ordering, Fitment &amp; Delivery Answers
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-border-divider overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-primary-container">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-secondary-container shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-text-muted shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-text-muted leading-relaxed border-t border-border-divider/60">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
