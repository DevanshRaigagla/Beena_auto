import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Users, TrendingUp } from 'lucide-react';
import { useSEO } from '../seo/useSEO';

const ABOUT_SEO = {
  title: 'About Beena Auto Accessories | Genuine Honda Parts Supplier Since 1980 | Mumbai',
  description:
    'Beena Auto Accessories supplies Honda, BMW and Mercedes-Benz spare parts from 428 Lamington Road, Opera House, Mumbai. Serving local car owners and workshops since 1980.',
  canonical: '/about',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://beena-auto.vercel.app/about#webpage',
        url: 'https://beena-auto.vercel.app/about',
        name: 'About Beena Auto Accessories',
        description: 'Learn about Beena Auto Accessories, Mumbai\'s trusted genuine Honda, BMW & Mercedes spare parts supplier since 1980.',
        isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
            { '@type': 'ListItem', position: 2, name: 'About', item: 'https://beena-auto.vercel.app/about' },
          ],
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://beena-auto.vercel.app/#organization',
        name: 'Beena Auto Accessories',
        url: 'https://beena-auto.vercel.app/',
        logo: { '@type': 'ImageObject', url: 'https://beena-auto.vercel.app/logo.png' },
        foundingDate: '1980',
        description: 'Supplier of genuine OEM and manufacturer-authorized replacement components for Honda, BMW and Mercedes-Benz vehicles in Mumbai.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '428, Lamington Rd, Opera House',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400004',
          addressCountry: 'IN',
        },
        contactPoint: [
          { '@type': 'ContactPoint', telephone: '+918779732651', contactType: 'customer service', availableLanguage: ['English', 'Hindi', 'Marathi'] },
          { '@type': 'ContactPoint', email: 'mjr6142@gmail.com', contactType: 'sales', availableLanguage: ['English', 'Hindi'] },
        ],
        knowsAbout: ['Honda spare parts', 'BMW spare parts', 'Mercedes spare parts', 'OEM auto parts', 'Automotive components'],
      },
    ],
  },
};

const About = () => {
  useSEO(ABOUT_SEO);
  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Engineering Excellence Since 1980
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Beena Auto Accessories has been the trusted name for genuine Honda 4-wheeler parts, serving car owners and workshops with dedication.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-secondary mb-6">Our Story</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Beena Auto Accessories has supplied vehicle spare parts from Mumbai's automotive district since 1980. Our team helps car owners and workshops find parts for Honda, BMW and Mercedes-Benz vehicles.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Share your vehicle model, year and part reference so our team can confirm the part source and fitment before you request a quote.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-primary font-bold text-3xl mb-1">Since 1980</p>
              </div>
              <div>
                <p className="text-primary font-bold text-3xl mb-1">Parts</p>
                <p className="text-gray-500 text-sm">Browse the catalog</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Automotive Warehouse"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-white p-8 rounded-2xl hidden lg:block">
              <ShieldCheck size={40} className="mb-4" />
              <p className="font-bold text-lg">Official <br />Dealer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 flex items-start">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 mr-8">
                <Target size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-secondary mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed">
                  To provide car owners and professional workshops with the most reliable, genuine Honda spare parts, ensuring vehicle longevity and safety on every road.
                </p>
              </div>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 flex items-start">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 mr-8">
                <Eye size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-secondary mb-4">Our Vision</h2>
                <p className="text-gray-600 leading-relaxed">
                  To become the nation's leading and most trusted online destination for authentic automotive components, set apart by our technical expertise and customer-first approach.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-secondary mb-16 text-center">Business Strengths</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { icon: <TrendingUp size={32} />, title: "Parts Catalog", desc: "Browse listed components and contact our team to confirm current stock and fitment for your vehicle." },
            { icon: <ShieldCheck size={32} />, title: "Technical Expertise", desc: "Our specialists help you identify the precise OEM number for your specific vehicle trim." },
            { icon: <Users size={32} />, title: "Fleet Solutions", desc: "Specialized support and priority fulfillment for fleet owners and large scale workshops." }
          ].map((strength, idx) => (
            <div key={idx}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl text-primary mb-6">
                {strength.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">{strength.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{strength.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
