import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../seo/useSEO';

const MODELS_SEO = {
  title: 'Honda, BMW & Mercedes Car Models | Genuine Spare Parts for Every Model | Beena Auto Mumbai',
  description:
    'Find genuine spare parts for Honda City, Amaze, Civic, Jazz, WR-V, CR-V, Elevate, BR-V, BMW 3 Series, X5, 5 Series, Mercedes C-Class, E-Class & GLE. OEM quality parts at Beena Auto Accessories Mumbai.',
  keywords:
    'Honda City spare parts, Honda Amaze spare parts, Honda Civic spare parts, Honda Jazz spare parts, Honda WR-V spare parts, Honda CR-V spare parts, Honda Elevate spare parts, Honda BR-V spare parts, Honda i-VTEC spare parts, Honda i-DTEC parts, BMW 3 Series spare parts, BMW X5 spare parts, BMW 5 Series spare parts, BMW spare parts Opera House Mumbai, Mercedes C-Class spare parts, Mercedes E-Class spare parts, Mercedes GLE spare parts, Mercedes spare parts Opera House Mumbai, 4 wheeler spare parts Lamington Road, car spare parts wholesale Mumbai, genuine parts for Honda models, OEM parts BMW Mumbai, Mercedes parts dealer Mumbai, compatible Honda parts by model',
  canonical: '/models',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://beena-auto.vercel.app/models#webpage',
        url: 'https://beena-auto.vercel.app/models',
        name: 'Vehicle Models – Beena Auto Accessories',
        description: 'Select your Honda, BMW or Mercedes model to browse compatible genuine spare parts.',
        isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
            { '@type': 'ListItem', position: 2, name: 'Models', item: 'https://beena-auto.vercel.app/models' },
          ],
        },
      },
      {
        '@type': 'ItemList',
        name: 'Supported Car Models',
        description: 'All Honda, BMW and Mercedes models supported by Beena Auto Accessories.',
        numberOfItems: 13,
        itemListElement: [
          { '@type': 'ListItem', position: 1,  name: 'Honda City', url: 'https://beena-auto.vercel.app/models/honda-city' },
          { '@type': 'ListItem', position: 2,  name: 'Honda Amaze', url: 'https://beena-auto.vercel.app/models/honda-amaze' },
          { '@type': 'ListItem', position: 3,  name: 'Honda Civic', url: 'https://beena-auto.vercel.app/models/honda-civic' },
          { '@type': 'ListItem', position: 4,  name: 'Honda Jazz', url: 'https://beena-auto.vercel.app/models/honda-jazz' },
          { '@type': 'ListItem', position: 5,  name: 'Honda WR-V', url: 'https://beena-auto.vercel.app/models/honda-wr-v' },
          { '@type': 'ListItem', position: 6,  name: 'Honda CR-V', url: 'https://beena-auto.vercel.app/models/honda-cr-v' },
          { '@type': 'ListItem', position: 7,  name: 'Honda Elevate', url: 'https://beena-auto.vercel.app/models/honda-elevate' },
          { '@type': 'ListItem', position: 8,  name: 'BMW 3 Series', url: 'https://beena-auto.vercel.app/models/bmw-3' },
          { '@type': 'ListItem', position: 9,  name: 'BMW X5', url: 'https://beena-auto.vercel.app/models/bmw-x5' },
          { '@type': 'ListItem', position: 10, name: 'BMW 5 Series', url: 'https://beena-auto.vercel.app/models/bmw-5' },
          { '@type': 'ListItem', position: 11, name: 'Mercedes C-Class', url: 'https://beena-auto.vercel.app/models/mercedes-c' },
          { '@type': 'ListItem', position: 12, name: 'Mercedes E-Class', url: 'https://beena-auto.vercel.app/models/mercedes-e' },
          { '@type': 'ListItem', position: 13, name: 'Mercedes GLE', url: 'https://beena-auto.vercel.app/models/mercedes-gle' },
        ],
      },
    ],
  },
};

const Models = () => {
  useSEO(MODELS_SEO);
  const [selectedBrand, setSelectedBrand] = useState('All');

  const allModels = [
    { id: 'honda-city',    name: 'Honda City',    type: 'Premium Sedan',    brand: 'Honda',    img: '/images/honda-city-gen.png'    },
    { id: 'honda-amaze',   name: 'Honda Amaze',   type: 'Compact Sedan',    brand: 'Honda',    img: '/images/honda-amaze.png'   },
    { id: 'honda-civic',   name: 'Honda Civic',   type: 'Sport Sedan',      brand: 'Honda',    img: '/images/honda-civic.png'   },
    { id: 'honda-jazz',    name: 'Honda Jazz',    type: 'Premium Hatchback',brand: 'Honda',    img: '/images/honda-jazz.png'   },
    { id: 'honda-wr-v',    name: 'Honda WR-V',    type: 'Crossover',        brand: 'Honda',    img: '/images/honda-wrv.png'     },
    { id: 'honda-cr-v',    name: 'Honda CR-V',    type: 'Premium SUV',      brand: 'Honda',    img: '/images/honda-crv.png'     },
    { id: 'honda-elevate', name: 'Honda Elevate', type: 'Compact SUV',      brand: 'Honda',    img: '/images/honda-elevate.png' },
    
    { id: 'bmw-3',         name: 'BMW 3 Series',  type: 'Luxury Sedan',     brand: 'BMW',      img: '/images/3series.png' },
    { id: 'bmw-x5',        name: 'BMW X5',        type: 'Luxury SUV',       brand: 'BMW',      img: '/images/bmw-x5.webp' },
    { id: 'bmw-5',         name: 'BMW 5 Series',  type: 'Executive Sedan',  brand: 'BMW',      img: 'https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?auto=format&fit=crop&w=800&q=80' },
    
    { id: 'mercedes-c',    name: 'Mercedes C-Class', type: 'Luxury Sedan',   brand: 'Mercedes', img: '/images/c-class.png' },
    { id: 'mercedes-e',    name: 'Mercedes E-Class', type: 'Executive Sedan',brand: 'Mercedes', img: '/images/E-class.png' },
    { id: 'mercedes-gle',  name: 'Mercedes GLE',     type: 'Luxury SUV',     brand: 'Mercedes', img: '/images/GLE.png' },
  ];

  const filteredModels = selectedBrand === 'All' 
    ? allModels 
    : allModels.filter(m => m.brand === selectedBrand);

  return (
    <div className="bg-gray-50 min-h-screen pt-20">
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-4 italic">Our Premium Brands</h1>
           <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
             Select your vehicle model to explore specialized parts engineered for your driving experience.
           </p>
           
           <div className="flex overflow-x-auto md:flex-wrap md:justify-center gap-3 mt-10 pb-2 scrollbar-hide">
              {['All', 'Honda', 'BMW', 'Mercedes'].map(brand => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  aria-pressed={selectedBrand === brand}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                    selectedBrand === brand 
                      ? 'bg-secondary text-white shadow-lg' 
                      : 'bg-white text-gray-500 border border-gray-200 hover:border-primary hover:text-primary'
                  }`}
                >
                  {brand}
                </button>
              ))}
           </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Supported Vehicle Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           {filteredModels.map((model, idx) => (
              <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 key={model.id} 
                 className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-500"
              >
                 {/* Image area */}
                 <div className="h-56 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden px-6 pt-6">
                   <img 
                      src={model.img} 
                      alt={model.name} 
                      width="640"
                      height="420"
                      decoding="async"
                      className={`w-full h-full group-hover:scale-105 transition-transform duration-700 ${model.brand === 'Honda' ? 'object-contain drop-shadow-lg' : 'object-cover'}`}
                   />
                   <span className="absolute top-4 right-4 bg-white text-[9px] font-bold uppercase tracking-widest text-gray-500 px-2.5 py-1 rounded-full border border-gray-200 shadow-sm">
                     {model.type}
                   </span>
                 </div>
                 {/* Info */}
                 <div className="p-6 border-t border-gray-100">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary mb-1">Genuine {model.brand}</p>
                    <h3 className="text-xl font-bold text-secondary mb-5 italic">{model.name}</h3>
                    <Link 
                      to={`/models/${model.id}`} 
                      className="flex items-center justify-center gap-2 text-sm font-bold bg-secondary text-white px-5 py-3 rounded-xl hover:bg-primary transition-all duration-300"
                    >
                      View Parts Ecosystem <ChevronRight size={16} />
                    </Link>
                 </div>
              </motion.div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Models;
