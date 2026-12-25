import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Award, Truck, Search, Building2, Star, ChevronDown, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import bgImage from '../Images/background.webp';
import { useSEO } from '../seo/useSEO';
import VehicleSelectorBar from '../components/VehicleSelectorBar';

const HOME_FAQS = [
  {
    q: 'Where can I buy genuine Honda spare parts in Mumbai?',
    a: 'Beena Auto Accessories supplies Honda spare parts at 428, Lamington Road, Opera House, Mumbai. Send your model, year and part name on WhatsApp at +91 8779732651 to check availability before visiting.',
  },
  {
    q: 'Are all Honda, BMW & Mercedes spare parts at Beena Auto 100% genuine?',
    a: 'Yes. Since 1980, Beena Auto Accessories supplies genuine OEM and manufacturer-authorized replacement components for Honda, BMW, and Mercedes-Benz vehicles.',
  },
  {
    q: 'How fast is spare parts delivery in Mumbai and across India?',
    a: 'In-stock items ordered before 4:00 PM (Mon–Sat) qualify for same-day Mumbai dispatch from our Lamington Road, Opera House store, with reliable pan-India courier shipping.',
  },
  {
    q: 'Can you help find the exact part if I share my VIN or chassis number?',
    a: 'Yes. Share your car model, year, and 17-digit VIN or chassis number on WhatsApp (+91 8779732651) or our Quote form and our specialists will verify exact fitment.',
  },
  {
    q: 'Do you supply Honda CVT drive belts, timing chains, and i-VTEC / i-DTEC parts?',
    a: 'Yes, we stock Honda CVT Drive Belts (BANDO HMMF), Timing Chain Kits, Tensioners, clutch kits, brake pads, suspension arms, and cooling components for City, Amaze, Civic, Jazz, WR-V, CR-V, and Elevate.',
  },
  {
    q: 'Do you offer wholesale pricing for workshops, garages, and mechanics?',
    a: 'Yes. We supply garages and multi-brand workshops across Mumbai and India with priority dispatch and bulk trade quotes.',
  },
];

const HOME_SEO = {
  title: 'Beena Auto Accessories | Genuine Honda, BMW & Mercedes Spare Parts Mumbai',
  description:
    'Buy 100% genuine Honda, BMW & Mercedes spare parts in Mumbai. Engine, brake, suspension, transmission & electrical parts for City, Amaze, Civic, CR-V, 3 Series, C-Class & more. 46 years of trust since 1980.',
  keywords:
    'genuine Honda spare parts Mumbai, Honda City parts, Honda Amaze parts, Honda Civic spare parts, Honda CR-V parts, Honda Jazz parts, Honda WR-V parts, Honda Elevate parts, Honda BR-V parts, Honda Accord parts, Honda i-VTEC engine parts, Honda i-DTEC diesel parts, BMW spare parts Mumbai, BMW 3 Series parts, BMW X5 parts, BMW 5 Series parts, BMW spare parts Opera House Mumbai, Mercedes spare parts Mumbai, Mercedes C-Class parts, Mercedes E-Class parts, Mercedes GLE parts, Mercedes spare parts Opera House Mumbai, engine parts, brake pads, brake disc, suspension parts, steering parts, transmission parts, oil filter, air filter, CVT belt, timing chain, spark plug, Beena Auto Accessories, auto parts shop Lamington Road Mumbai, 4 wheeler spare parts Lamington Road, car spare parts wholesale Mumbai, genuine OEM parts India',
  canonical: '/',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://beena-auto.vercel.app/#website',
        url: 'https://beena-auto.vercel.app/',
        name: 'Beena Auto Accessories',
        description: '100% Genuine Honda, BMW & Mercedes spare parts supplier in Mumbai since 1980.',
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: 'https://beena-auto.vercel.app/products?q={search_term_string}' },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        '@id': 'https://beena-auto.vercel.app/#webpage',
        url: 'https://beena-auto.vercel.app/',
        name: 'Beena Auto Accessories | Genuine Honda, BMW & Mercedes Spare Parts Mumbai',
        isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
        about: { '@id': 'https://beena-auto.vercel.app/#business' },
      },
      {
        '@type': ['AutoPartsStore', 'LocalBusiness'],
        '@id': 'https://beena-auto.vercel.app/#business',
        name: 'Beena Auto Accessories',
        url: 'https://beena-auto.vercel.app/',
        logo: 'https://beena-auto.vercel.app/logo.png',
        image: 'https://beena-auto.vercel.app/logo.png',
        description: '100% genuine Honda, BMW & Mercedes spare parts supplier at Lamington Road, Opera House, Mumbai since 1980.',
        telephone: '+918779732651',
        email: 'mjr6142@gmail.com',
        priceRange: '₹₹',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, UPI, Bank Transfer',
        areaServed: [
          { '@type': 'City', name: 'Mumbai' },
          { '@type': 'State', name: 'Maharashtra' },
          { '@type': 'Country', name: 'India' },
        ],
        hasMap: 'https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004',
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '10:00', closes: '20:00' },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '428, Lamington Rd, Opera House',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400004',
          addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: '18.9548', longitude: '72.8259' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Genuine Auto Spare Parts Catalog',
          itemListElement: [
            { '@type': 'OfferCatalog', name: 'Honda Spare Parts' },
            { '@type': 'OfferCatalog', name: 'BMW Spare Parts' },
            { '@type': 'OfferCatalog', name: 'Mercedes Spare Parts' },
            { '@type': 'OfferCatalog', name: 'Engine Parts' },
            { '@type': 'OfferCatalog', name: 'Brake Parts' },
            { '@type': 'OfferCatalog', name: 'Suspension Parts' },
            { '@type': 'OfferCatalog', name: 'Transmission Parts' },
            { '@type': 'OfferCatalog', name: 'Electrical Parts' },
            { '@type': 'OfferCatalog', name: 'Filters' },
          ],
        },
        sameAs: [],
      },
      {
        '@type': 'SiteNavigationElement',
        name: ['Home', 'Categories', 'Models', 'Products', 'About', 'Contact', 'Request Quote'],
        url: [
          'https://beena-auto.vercel.app/',
          'https://beena-auto.vercel.app/categories',
          'https://beena-auto.vercel.app/models',
          'https://beena-auto.vercel.app/products',
          'https://beena-auto.vercel.app/about',
          'https://beena-auto.vercel.app/contact',
          'https://beena-auto.vercel.app/quote',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  },
};

const MODELS = [
  { id: 'honda-city', brand: 'Honda', name: 'Honda City', type: 'Premium Sedan', img: '/images/honda-city-gen.png' },
  { id: 'honda-amaze', brand: 'Honda', name: 'Honda Amaze', type: 'Compact Sedan', img: '/images/honda-amaze.png' },
  { id: 'honda-civic', brand: 'Honda', name: 'Honda Civic', type: 'Sport Sedan', img: '/images/honda-civic.png' },
  { id: 'honda-jazz', brand: 'Honda', name: 'Honda Jazz', type: 'Premium Hatchback', img: '/images/honda-jazz.png' },
  { id: 'honda-cr-v', brand: 'Honda', name: 'Honda CR-V', type: 'Premium SUV', img: '/images/honda-crv.png' },
  { id: 'honda-elevate', brand: 'Honda', name: 'Honda Elevate', type: 'Compact SUV', img: '/images/honda-elevate.png' },
  { id: 'bmw-3', brand: 'BMW', name: 'BMW 3 Series', type: 'Luxury Sedan', img: '/images/3series.png' },
  { id: 'bmw-x5', brand: 'BMW', name: 'BMW X5', type: 'Luxury SUV', img: '/images/bmw-x5.webp' },
  { id: 'bmw-5', brand: 'BMW', name: 'BMW 5 Series', type: 'Executive Sedan', img: 'https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?auto=format&fit=crop&w=800&q=80' },
  { id: 'mercedes-c', brand: 'Mercedes', name: 'Mercedes C-Class', type: 'Luxury Sedan', img: '/images/c-class.png' },
  { id: 'mercedes-e', brand: 'Mercedes', name: 'Mercedes E-Class', type: 'Executive Sedan', img: '/images/E-class.png' },
  { id: 'mercedes-gle', brand: 'Mercedes', name: 'Mercedes GLE', type: 'Luxury SUV', img: '/images/GLE.png' },
];

const HOME_CATEGORIES = [
  { name: 'Engine Parts', slug: 'engine-parts' },
  { name: 'Brake Parts', slug: 'brake-parts' },
  { name: 'Suspension Parts', slug: 'suspension-parts' },
  { name: 'Steering Parts', slug: 'steering-parts' },
  { name: 'Transmission', slug: 'transmission' },
  { name: 'Filters', slug: 'filters' },
  { name: 'Cooling System', slug: 'cooling-system' },
  { name: 'Electrical Parts', slug: 'electrical-parts' },
  { name: 'Body Parts', slug: 'body-parts' },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }) };

const Home = () => {
  useSEO(HOME_SEO);
  const navigate = useNavigate();
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [heroQuery, setHeroQuery] = useState('');
  const filteredModels = selectedBrand === 'All' ? MODELS : MODELS.filter(m => m.brand === selectedBrand);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-between bg-black overflow-hidden pt-24 pb-6">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt="Genuine Honda, BMW and Mercedes Auto Spare Parts in Mumbai"
            fetchPriority="high"
            className="w-full h-full object-cover opacity-55"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />
        </div>

        {/* Main Split Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto py-4 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Brand Headline, Quick Search & CTAs */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#b81d24] text-white rounded-sm text-[10px] font-bold uppercase tracking-widest mb-4">
                <span>EST. 1980 · HONDA, BMW &amp; MERCEDES OEM SPECIALIST</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] mb-4 text-white tracking-tight">
                Genuine Honda, <span className="text-[#e32636]">BMW &amp; Mercedes</span><br className="hidden sm:inline" /> Spare Parts in Mumbai.
              </h1>

              <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed font-light max-w-xl">
                100% authentic OEM spare parts stocked at 428 Lamington Road, Opera House — engineered for durability, exact fitment, and same-day Mumbai dispatch.
              </p>

              {/* Quick Part / Keyword Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="w-full max-w-xl flex items-center bg-white/10 backdrop-blur-md border border-white/20 focus-within:border-white/55 rounded-full p-1.5 mb-5 shadow-2xl transition-colors"
              >
                <Search size={18} className="text-gray-300 ml-3.5 mr-2 shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search part or car (e.g. City brake pads, CVT belt)..."
                  aria-label="Search spare parts or car model"
                  className="w-full bg-transparent text-white placeholder-gray-300/75 text-xs sm:text-sm py-2 pr-3 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#cc0000] hover:bg-[#aa0000] text-white px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-colors"
                >
                  Search
                </button>
              </form>

              <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3">
                <Link
                  to="/categories"
                  className="bg-[#cc0000] hover:bg-[#aa0000] text-white px-4 sm:px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-[#cc0000]/20"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/quote"
                  className="bg-white/5 hover:bg-white/15 text-white border border-white/25 px-4 sm:px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center transition-all"
                >
                  Request a Quote
                </Link>
              </div>
            </motion.div>

            {/* Right: Interactive Step-by-Step Vehicle Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <VehicleSelectorBar variant="hero" targetPath="/products" />
            </motion.div>
          </div>
        </div>

        {/* Slim Bottom Trust Strip */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 mt-4">
          <div className="max-w-7xl mx-auto border-t border-white/10 pt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-white/85">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={18} className="text-[#e32636] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium">100% Genuine OEM</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Award size={18} className="text-[#e32636] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium">46 Years Since 1980</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin size={18} className="text-[#e32636] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium">Opera House, Mumbai</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck size={18} className="text-[#e32636] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium">Same-Day Dispatch</span>
            </div>
          </div>
        </div>
      </section>



      {/* ── HONDA MODELS ───────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">Find Your Vehicle</p>
            <h2 className="text-4xl font-bold text-secondary mb-4">Premium Brands</h2>
            <p className="text-gray-500 max-w-xl mx-auto font-light">
              Select your vehicle to view precision-engineered genuine parts tailored for your model year and trim.
            </p>
          </div>

          {/* Brand Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {['All', 'Honda', 'BMW', 'Mercedes'].map(brand => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-4 md:px-8 py-2 md:py-3 rounded-full text-xs md:text-sm font-bold uppercase tracking-widest transition-all ${
                  selectedBrand === brand 
                    ? 'bg-secondary text-white shadow-lg' 
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-primary hover:text-primary'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredModels.map((model, idx) => (
              <motion.div
                key={model.name}
                custom={idx}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-50px' }}
                variants={fadeUp}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="h-44 overflow-hidden relative bg-gray-50 flex items-center justify-center">
                  <img
                    src={model.img}
                    alt={`${model.name} genuine spare parts`}
                    loading="lazy"
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-700 ${model.brand === 'Honda' ? 'object-contain p-3' : 'object-cover'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[9px] font-bold uppercase tracking-wider text-gray-600 px-2 py-1 rounded-full">
                    {model.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-secondary mb-4">{model.name}</h3>
                  <Link
                    to={`/models/${model.id}`}
                    className="w-full block text-center py-2.5 bg-secondary text-white text-xs font-bold rounded-xl hover:bg-primary transition-all duration-300"
                  >
                    View Compatible Parts →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPARE PARTS CATEGORIES (CRAWLABLE LINKS) ────────────────────── */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">Shop By Category</p>
            <h2 className="text-3xl font-bold text-secondary mb-3">Shop Spare Parts by Category</h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-light text-sm">
              Supplying workshops and car owners from 428 Lamington Road, Opera House, Mumbai since 1980.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {HOME_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/spare-parts/${cat.slug}`}
                className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-primary hover:bg-primary/5 transition-all text-center font-semibold text-sm text-secondary"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              to="/products"
              className="p-4 rounded-2xl bg-secondary text-white hover:bg-primary transition-all text-center font-bold text-sm"
            >
              View All 100+ Parts →
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRUST / GUARANTEE ──────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Why Choose Beena Auto Accessories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: <ShieldCheck size={32} />, title: '100% Genuine OEM', desc: 'Authentic replacement parts for Honda, BMW & Mercedes vehicles sourced from trusted OEM channels.' },
              { icon: <Award size={32} />, title: '46 Years Trust', desc: 'Serving car owners, workshops & garages since 1980 from 428 Lamington Road, Opera House, Mumbai.' },
              { icon: <Truck size={32} />, title: 'Fast Mumbai & Pan-India Dispatch', desc: 'Same-day Mumbai dispatch for in-stock engine, brake, suspension & CVT components across India.' },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-secondary mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* B2B Workshop & Garage Bulk Supply CTA */}
          <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 md:p-12 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-3">
                <Building2 size={16} /> For Workshops, Garages &amp; Fleet Owners
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">
                Need Bulk or Trade Spare Parts Supply in Mumbai?
              </h2>
              <p className="text-gray-600 text-sm font-light leading-relaxed">
                Partner with Beena Auto Accessories (Lamington Road, Opera House) for priority workshop pricing, VIN-verified sourcing, and same-day Mumbai dispatch on Honda, BMW, and Mercedes service kits.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
              <Link
                to="/quote?type=workshop"
                className="bg-secondary hover:bg-black text-white px-7 py-3.5 rounded-xl font-bold text-sm text-center transition-colors"
              >
                Workshop Bulk Quote
              </Link>
              <a
                href="https://wa.me/918779732651?text=Hello%20Beena%20Auto%20Accessories.%20I%20am%20a%20workshop%2Fgarage%20looking%20for%20bulk%20spare%20parts%20supply."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:opacity-90 text-white px-7 py-3.5 rounded-xl font-bold text-sm text-center transition-opacity"
              >
                WhatsApp Trade Desk
              </a>
            </div>
          </div>

          {/* Mumbai Hub & Customer Trust / Google Reviews */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm mb-16">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={18} fill="currentColor" />
                  ))}
                  <span className="ml-2 text-xs font-bold uppercase tracking-wider text-secondary">Trusted Since 1980</span>
                </div>
                <h2 className="text-2xl font-bold text-secondary mb-2">Rated by Mumbai Car Owners &amp; Garages</h2>
                <p className="text-gray-500 text-sm font-light flex items-center gap-2">
                  <MapPin size={16} className="text-primary shrink-0" />
                  428, Lamington Rd, Opera House, Mumbai, Maharashtra 400004 • Mon–Sat 10 AM – 8 PM
                </p>
              </div>
              <a
                href="https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-gray-200 hover:border-primary text-secondary hover:text-primary px-6 py-3 rounded-xl font-bold text-sm transition-colors shrink-0"
              >
                View Store &amp; Reviews on Google Maps
              </a>
            </div>
          </div>

          {/* Visible FAQ Accordion (matches FAQPage Schema) */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">Quick Answers</p>
              <h2 className="text-3xl font-bold text-secondary">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-3 max-w-4xl mx-auto">
              {HOME_FAQS.map((item, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group border border-gray-200 rounded-2xl overflow-hidden bg-gray-50"
                >
                  <summary className="list-none cursor-pointer w-full px-6 py-4 text-left flex items-center justify-between font-bold text-secondary text-sm md:text-base hover:bg-white transition-colors [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className="text-primary shrink-0 ml-4 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-6 pb-5 pt-1 text-gray-600 text-sm font-light leading-relaxed bg-white border-t border-gray-100">
                    {item.a}
                  </div>
                </details>
              ))}
              <Link to="/faq" className="block text-center font-bold text-secondary underline underline-offset-4 py-3">
                More questions about fitment, quotes and delivery &rarr;
              </Link>
            </div>
          </div>

          {/* CTA banner */}
          <div className="bg-secondary rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/10" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Not sure what you need?</h2>
              <p className="text-gray-400 font-light mb-8 max-w-lg mx-auto">
                Share your VIN or chassis number and our specialists will identify the exact genuine part for your Honda.
              </p>
              <Link
                to="/quote"
                className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50"
              >
                Send an Inquiry <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
