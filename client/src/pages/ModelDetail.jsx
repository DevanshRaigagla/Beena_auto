import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useSEO } from '../seo/useSEO';
import NotFound from './NotFound';

const MODELS_DATA = {
  'honda-city':    { name: 'Honda City',    yearRange: '1998 - 2024', img: '/images/honda-city-gen.png'    },
  'honda-amaze':   { name: 'Honda Amaze',   yearRange: '2013 - 2024', img: '/images/honda-amaze.png'   },
  'honda-civic':   { name: 'Honda Civic',   yearRange: '2006 - 2024', img: '/images/honda-civic.png'   },
  'honda-jazz':    { name: 'Honda Jazz',    yearRange: '2004 - 2022', img: '/images/honda-jazz.png'    },
  'honda-wr-v':    { name: 'Honda WR-V',    yearRange: '2017 - 2024', img: '/images/honda-wrv.png'     },
  'honda-cr-v':    { name: 'Honda CR-V',    yearRange: '2007 - 2024', img: '/images/honda-crv.png'     },
  'honda-elevate': { name: 'Honda Elevate', yearRange: '2023 - 2024', img: '/images/honda-elevate.png' },
  'bmw-3':         { name: 'BMW 3 Series',  yearRange: '1975 - 2024', img: '/images/3series.png' },
  'bmw-x5':        { name: 'BMW X5',        yearRange: '1999 - 2024', img: '/images/bmw-x5.webp' },
  'bmw-5':         { name: 'BMW 5 Series',  yearRange: '1972 - 2024', img: 'https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?auto=format&fit=crop&w=800&q=80' },
  'mercedes-c':    { name: 'Mercedes C-Class', yearRange: '1993 - 2024', img: '/images/c-class.png' },
  'mercedes-e':    { name: 'Mercedes E-Class', yearRange: '1993 - 2024', img: '/images/E-class.png' },
  'mercedes-gle':  { name: 'Mercedes GLE',     yearRange: '2015 - 2024', img: '/images/GLE.png' },
};

function getCompatibleProducts(modelName) {
  const brand = modelName.split(' ')[0].toLowerCase();
  const subName = modelName.toLowerCase().replace(brand, '').trim();

  return ALL_PRODUCTS.filter(p => {
    const carsLower = p.cars.toLowerCase();
    if (!carsLower.includes(brand)) return false;

    if (subName === '3 series') return carsLower.includes('3 series') || carsLower.includes('3er');
    if (subName === '5 series') return carsLower.includes('5 series') || carsLower.includes('5er');
    if (subName === 'x5') return carsLower.includes('x5');
    if (subName === 'c-class') return carsLower.includes('c-class');
    if (subName === 'e-class') return carsLower.includes('e-class');
    if (subName === 'gle') return carsLower.includes('gle');
    if (subName === 'city') return carsLower.includes('city');
    if (subName === 'amaze') return carsLower.includes('amaze');
    if (subName === 'civic') return carsLower.includes('civic');
    if (subName === 'jazz') return carsLower.includes('jazz');
    if (subName === 'wr-v') return carsLower.includes('wr-v') || carsLower.includes('wrv');
    if (subName === 'cr-v') return carsLower.includes('cr-v') || carsLower.includes('crv');
    if (subName === 'elevate') return carsLower.includes('elevate');

    return true;
  });
}

const ModelDetail = () => {
  const { modelId } = useParams();
  const [searchTerm, setSearchTerm] = useState('');

  const model = useMemo(
    () => MODELS_DATA[modelId] || null,
    [modelId]
  );

  const compatibleProducts = useMemo(
    () => model ? getCompatibleProducts(model.name) : [],
    [model]
  );

  const modelFaqs = useMemo(
    () => model ? [
      {
        q: `How much do ${model.name} spare parts cost?`,
        a: `Prices depend on the specific part and vehicle variant. Request a quote with your ${model.name} model year, fuel type, transmission, part name and quantity. Add a delivery PIN code for shipping costs.`,
      },
      {
        q: `Are all ${model.name} spare parts at Beena Auto genuine?`,
        a: `Yes. All ${model.name} (${model.yearRange}) components supplied by Beena Auto Accessories are 100% genuine OEM and manufacturer-authorized replacement parts.`,
      },
      {
        q: `How do I verify exact fitment for my ${model.name} variant?`,
        a: `Share your ${model.name} model year, fuel type, or 17-digit VIN/chassis number via WhatsApp (+91 8779732651) or our Quote form and our team will confirm compatibility before dispatch.`,
      },
      {
        q: `How quickly can ${model.name} spare parts be delivered?`,
        a: `In-stock ${model.name} service, brake, suspension, and cooling parts ship same-day across Mumbai from our Lamington Road store, with pan-India courier dispatch.`,
      },
      {
        q: `Do workshops get bulk rates on ${model.name} parts?`,
        a: `Yes. Garages and workshops ordering ${model.name} maintenance kits or multiple assemblies receive dedicated B2B trade quotes.`,
      },
    ] : [],
    [model]
  );

  const seoConfig = useMemo(() => {
    if (!model) {
      return {
        title: 'Vehicle Model Not Found | Beena Auto Accessories',
        description: 'This vehicle model is not listed in the Beena Auto Accessories catalog.',
        canonical: `/models/${modelId}`,
        noindex: true,
      };
    }

    const ogImage = model.img.startsWith('http')
      ? model.img
      : `https://beena-auto.vercel.app${model.img}`;

    return {
      title: `${model.name} Genuine Spare Parts (${model.yearRange}) | Beena Auto Mumbai`,
      description: `Shop ${compatibleProducts.length}+ genuine OEM spare parts for ${model.name} (${model.yearRange}). Engine, brake, suspension, filters & electrical components in Mumbai.`,
      keywords: `${model.name} spare parts, ${model.name} OEM parts, ${model.name} brake pads, ${model.name} engine parts, ${model.name} suspension parts Mumbai, Beena Auto Accessories`,
      canonical: `/models/${modelId}`,
      ogImage,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `https://beena-auto.vercel.app/models/${modelId}#webpage`,
            url: `https://beena-auto.vercel.app/models/${modelId}`,
            name: `${model.name} Spare Parts – Beena Auto Accessories`,
            description: `Genuine OEM spare parts compatible with ${model.name} (${model.yearRange}).`,
            isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
                { '@type': 'ListItem', position: 2, name: 'Models', item: 'https://beena-auto.vercel.app/models' },
                { '@type': 'ListItem', position: 3, name: model.name, item: `https://beena-auto.vercel.app/models/${modelId}` },
              ],
            },
          },
          {
            '@type': 'ItemList',
            name: `${model.name} Compatible Spare Parts`,
            numberOfItems: compatibleProducts.length,
            itemListElement: compatibleProducts.slice(0, 20).map((part, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: part.name,
              url: `https://beena-auto.vercel.app/products/${part.id}`,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: modelFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ],
      },
    };
  }, [model, modelId, compatibleProducts, modelFaqs]);

  useSEO(seoConfig);

  if (!model) return <NotFound />;

  const displayedProducts = compatibleProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.oem.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Hero */}
      <section className="relative min-h-[24rem] h-[60vh] overflow-hidden flex items-end bg-white">
         <img src={model.img} alt={`${model.name} parts catalog`} fetchPriority="high" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center" />
         <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent"></div>
         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-white">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/80">
                <li><Link className="hover:text-white underline underline-offset-2" to="/">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link className="hover:text-white underline underline-offset-2" to="/models">Car models</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">{model.name}</li>
              </ol>
            </nav>
            <h1 className="text-6xl font-extrabold italic uppercase tracking-tighter mb-2">{model.name}</h1>
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-sm">Ecosystem & Components • {model.yearRange}</p>
         </div>
      </section>

      {/* Parts Search in Model */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 px-8 py-6 bg-gray-50 rounded-[2rem] border border-gray-100">
            <h2 className="text-2xl font-bold text-secondary italic">Find Precise Parts for {model.name}</h2>
            <div className="relative max-w-md w-full">
               <input 
                 type="search"
                 aria-label={`Search parts for ${model.name}`}
                 placeholder={`Search ${model.name} parts...`} 
                 className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProducts.map((part) => (
              <div key={part.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group flex flex-col">
                 <div className="h-56 bg-gray-50 flex items-center justify-center p-8 relative">
                    <img src={part.img} alt={part.name} loading="lazy" className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                 </div>
                 <div className="p-8 flex flex-col flex-grow">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{part.category}</p>
                    <h3 className="text-xl font-bold text-secondary mb-4 italic leading-tight">{part.name}</h3>
                    <div className="flex gap-4 mt-auto">
                       <Link to={`/products/${part.id}`} className="flex-grow bg-gray-100 text-gray-600 py-3 rounded-lg text-center font-bold text-xs hover:bg-gray-200 transition-colors uppercase tracking-widest font-bold">Details</Link>
                       <a href={`https://wa.me/918779732651?text=Hi,%20I'm%20interested%20in%20the%20${encodeURIComponent(part.name)}%20(Ref%20%23${part.id})%20for%20my%20${encodeURIComponent(model.name)}.`} target="_blank" rel="noopener noreferrer" aria-label={`Ask on WhatsApp about ${part.name}`} className="bg-primary text-white p-3 rounded-lg hover:bg-primary-dark transition-colors"><MessageCircle size={18} /></a>
                    </div>
                 </div>
              </div>
            ))}
         </div>

         {displayedProducts.length === 0 && (
           <div className="text-center py-20">
             <p className="text-gray-400 font-light text-lg italic">No parts found matching your criteria for {model.name}.</p>
           </div>
         )}

         <div className="mt-16 border-t border-gray-100 pt-14">
            <h2 className="text-2xl font-bold text-secondary mb-6 text-center italic">{model.name} Spare Parts FAQs</h2>
            <div className="space-y-3 max-w-3xl mx-auto mb-16">
              {modelFaqs.map((item, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="group border border-gray-200 rounded-2xl overflow-hidden bg-gray-50"
                >
                  <summary className="list-none cursor-pointer w-full px-6 py-4 text-left flex items-center justify-between font-bold text-secondary text-sm hover:bg-white transition-colors [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className="text-primary shrink-0 ml-4 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-6 pb-4 pt-1 text-gray-600 text-sm font-light leading-relaxed bg-white border-t border-gray-100">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
         </div>

         <div className="py-14 text-center border-t border-gray-100">
            <h2 className="text-3xl font-bold text-secondary mb-6 italic">Don't see your specific component?</h2>
            <p className="text-gray-500 max-w-xl mx-auto font-light mb-10 leading-relaxed">
               We have over 50,000 components for the {model.name} ecosystem. Our procurement team can source rare and localized parts directly from Honda manufacturers.
            </p>
            <Link to="/quote" className="inline-flex items-center bg-secondary text-white px-10 py-4 rounded-xl font-bold hover:bg-primary transition-all uppercase tracking-widest text-sm italic">
               Send Custom Inquiry <ArrowRight size={18} className="ml-3" />
            </Link>
         </div>
      </section>
    </div>
  );
};

export default ModelDetail;
