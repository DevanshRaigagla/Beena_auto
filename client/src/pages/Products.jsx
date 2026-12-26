import { useState, useMemo } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { Search, Car, X } from 'lucide-react';
import { useSEO } from '../seo/useSEO';
import NotFound from './NotFound';
import { CATEGORIES, CATEGORY_BY_SLUG } from '../data/categories';
import VehicleSelectorBar from '../components/VehicleSelectorBar';
import {
  useSavedVehicle,
  clearSavedVehicle,
  doesProductMatchVehicle,
  formatVehicleLabel,
} from '../data/vehicles';

import { ALL_PRODUCTS } from '../data/products';

const Products = () => {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const queryParam = searchParams.get('q') || '';
  const brandParam = searchParams.get('brand') || 'All';

  const normalizedSlug = (categorySlug || categoryParam || '').toLowerCase().trim();
  const activeCategory = CATEGORY_BY_SLUG[normalizedSlug] || null;

  const categoryProducts = useMemo(() => {
    if (activeCategory) {
      return ALL_PRODUCTS.filter((p) => p.category.toLowerCase() === activeCategory.name.toLowerCase());
    }
    if (normalizedSlug) {
      const normalizedName = normalizedSlug.replace(/-/g, ' ');
      return ALL_PRODUCTS.filter((p) => p.category.toLowerCase() === normalizedName);
    }
    return ALL_PRODUCTS;
  }, [activeCategory, normalizedSlug]);

  const seoConfig = useMemo(() => {
    if (categorySlug && !activeCategory) {
      return {
        title: 'Category Not Found | Beena Auto Accessories',
        description: 'This spare parts category is not listed in the Beena Auto Accessories catalog.',
        canonical: `/spare-parts/${categorySlug}`,
        noindex: true,
      };
    }

    const canonicalPath = activeCategory ? `/spare-parts/${activeCategory.slug}` : '/products';
    const pageUrl = `https://beena-auto.vercel.app${canonicalPath}`;
    const listProducts = activeCategory ? categoryProducts : ALL_PRODUCTS.slice(0, 20);

    const breadcrumbs = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
      ...(activeCategory
        ? [
            { '@type': 'ListItem', position: 2, name: 'Spare Parts Categories', item: 'https://beena-auto.vercel.app/categories' },
            { '@type': 'ListItem', position: 3, name: activeCategory.name, item: pageUrl },
          ]
        : [{ '@type': 'ListItem', position: 2, name: 'Products', item: pageUrl }]),
    ];

    return {
      title: activeCategory
        ? activeCategory.title
        : 'Genuine Honda, BMW & Mercedes Spare Parts Catalog | 100+ OEM Parts | Beena Auto Mumbai',
      description: activeCategory
        ? activeCategory.description
        : 'Shop 100+ genuine OEM spare parts for Honda City, Amaze, Civic, CR-V, Jazz, Elevate, BMW 3 Series, X5, 5 Series, Mercedes C-Class, E-Class & GLE. Engine, brake, suspension, filters, electrical & more. Mumbai.',
      keywords: activeCategory
        ? activeCategory.keywords
        : 'buy Honda spare parts online India, Honda City brake pads price Mumbai, Honda Amaze engine parts, Honda i-VTEC engine parts, Honda i-DTEC diesel parts, genuine Honda oil filter, Honda CVT belt price, Honda timing chain kit, Honda suspension parts price, BMW M-Sport brake pads, BMW engine oil filter, Mercedes AirMatic shock absorber, Mercedes ceramic brake pads, OEM auto parts India, genuine replacement parts India, spare parts catalog online Mumbai, 4 wheeler spare parts Lamington Road',
      canonical: canonicalPath,
      ogImage: activeCategory ? `https://beena-auto.vercel.app${activeCategory.img}` : undefined,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: activeCategory
              ? `${activeCategory.name} – Beena Auto Accessories`
              : 'Spare Parts Catalog – Beena Auto Accessories',
            description: activeCategory
              ? activeCategory.description
              : 'Complete catalog of 100+ genuine OEM spare parts for Honda, BMW and Mercedes vehicles.',
            isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: breadcrumbs,
            },
          },
          {
            '@type': 'ItemList',
            name: activeCategory
              ? `Genuine ${activeCategory.name}`
              : 'Genuine OEM Auto Spare Parts',
            description: activeCategory
              ? activeCategory.intro
              : 'All available genuine Honda, BMW and Mercedes spare parts.',
            numberOfItems: categoryProducts.length,
            itemListElement: listProducts.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: `https://beena-auto.vercel.app/products/${p.id}`,
              item: {
                '@type': 'Product',
                name: p.name,
                description: `Genuine ${p.name} compatible with ${p.cars}. Available at Beena Auto Accessories Mumbai.`,
                sku: `BA-${p.id}`,
                category: p.category,
                brand: { '@type': 'Brand', name: p.cars.split(',')[0].trim().split(' ')[0] },
              },
            })),
          },
        ],
      },
    };
  }, [activeCategory, categoryProducts, categorySlug]);

  useSEO(seoConfig);

  const [prevQueryParam, setPrevQueryParam] = useState(queryParam);
  const [prevBrandParam, setPrevBrandParam] = useState(brandParam);
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedBrand, setSelectedBrand] = useState(brandParam);
  const savedVehicle = useSavedVehicle();

  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam);
    setSearchTerm(queryParam);
  }

  if (brandParam !== prevBrandParam) {
    setPrevBrandParam(brandParam);
    setSelectedBrand(brandParam);
  }

  const filteredProducts = useMemo(() => {
    let filtered = categoryProducts;

    if (savedVehicle) {
      filtered = filtered.filter(p => doesProductMatchVehicle(p, savedVehicle));
    }

    if (searchTerm.trim()) {
      const tokens = searchTerm.toLowerCase().trim().split(/\s+/);
      filtered = filtered.filter(p => {
        const haystack = `${p.name} ${p.category} ${p.cars}`.toLowerCase();
        return tokens.every(token => haystack.includes(token));
      });
    }

    if (selectedBrand !== 'All') {
      filtered = filtered.filter(p => p.cars.includes(selectedBrand));
    }

    return filtered;
  }, [categoryProducts, savedVehicle, searchTerm, selectedBrand]);

  if (categorySlug && !activeCategory) return <NotFound />;

  return (
    <div className="bg-gray-50 min-h-screen pt-20">
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <nav aria-label="Breadcrumb" className="mb-6">
             <ol className="flex flex-wrap justify-center items-center gap-2 text-sm text-gray-500">
               <li><Link className="hover:text-primary underline underline-offset-2" to="/">Home</Link></li>
               <li aria-hidden="true">/</li>
               {activeCategory ? (
                 <>
                   <li><Link className="hover:text-primary underline underline-offset-2" to="/products">Parts catalog</Link></li>
                   <li aria-hidden="true">/</li>
                   <li aria-current="page" className="text-secondary">{activeCategory.name}</li>
                 </>
               ) : <li aria-current="page" className="text-secondary">Parts catalog</li>}
             </ol>
           </nav>
           <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-4 italic">
             {activeCategory
               ? activeCategory.h1
               : normalizedSlug
                 ? normalizedSlug.replace(/-/g, ' ')
                 : 'Genuine Honda, BMW & Mercedes Spare Parts Catalog'}
           </h1>
           <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed mb-8">
             {activeCategory
               ? activeCategory.intro
               : 'Browse our comprehensive catalog of authentic OEM components. Guaranteed fit and performance for your vehicle.'}
           </p>

           {/* Brand Filter Tabs */}
           <div className="flex flex-wrap justify-center items-center gap-2 mb-6">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Brand:</span>
             {['All', 'Honda', 'BMW', 'Mercedes'].map(brand => (
               <button
                 key={brand}
                type="button"
                 onClick={() => setSelectedBrand(brand)}
                aria-pressed={selectedBrand === brand}
                 className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                   selectedBrand === brand 
                     ? 'bg-secondary text-white shadow-md' 
                     : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100'
                 }`}
               >
                 {brand}
               </button>
             ))}
           </div>

           {/* Clean Crawlable Category Landing Links */}
           <div className="flex flex-wrap justify-center items-center gap-2 max-w-4xl mx-auto">
             <Link
               to="/products"
               className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                 !activeCategory
                   ? 'bg-primary text-white shadow-sm'
                   : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
               }`}
             >
               All Parts
             </Link>
             {CATEGORIES.map((cat) => (
               <Link
                 key={cat.slug}
                 to={`/spare-parts/${cat.slug}`}
                 className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                   activeCategory?.slug === cat.slug
                     ? 'bg-primary text-white shadow-sm'
                     : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                 }`}
               >
                 {cat.name}
               </Link>
             ))}
           </div>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Available Spare Parts</h2>

        {/* Vehicle Garage Filter */}
        <div className="mb-8 space-y-3">
          {savedVehicle && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-secondary text-white px-5 py-3 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2.5 text-sm">
                <Car size={18} className="text-[#e32636] shrink-0" aria-hidden="true" />
                <span>
                  Showing compatible parts for{' '}
                  <strong className="font-bold">{formatVehicleLabel(savedVehicle)}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => clearSavedVehicle()}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full transition-colors"
              >
                <X size={14} aria-hidden="true" />
                Clear Vehicle
              </button>
            </div>
          )}
          <VehicleSelectorBar
            variant="light"
            targetPath={activeCategory ? `/spare-parts/${activeCategory.slug}` : '/products'}
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="relative w-full md:w-1/2">
             <input 
               type="search"
               aria-label="Search spare parts by name"
               placeholder="Search by part name..." 
               className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
          <div aria-live="polite" className="text-gray-500 text-sm font-bold uppercase tracking-widest">
             {filteredProducts.length} Parts Found
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           {filteredProducts.map((part) => (
              <div key={part.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group flex flex-col">
                 <div className="h-48 bg-gray-50 flex items-center justify-center p-6 relative">
                    <img src={part.img} alt={part.name} loading="lazy" decoding="async" className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                 </div>
                 <div className="p-6 flex flex-col flex-grow">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">{part.category}</p>
                    <h3 className="text-lg font-bold text-secondary mb-2 italic leading-tight">{part.name}</h3>
                    
                    <div className="mt-auto">
                       <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-4 border-t border-gray-100 pt-4">
                          <span className="font-bold">Fits:</span> {part.cars}
                       </p>
                       <Link to={`/products/${part.id}`} className="block w-full bg-secondary text-white py-3 rounded-lg text-center font-bold text-xs hover:bg-primary transition-colors uppercase tracking-widest">
                          View Details
                       </Link>
                    </div>
                 </div>
              </div>
           ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 font-light text-lg italic">No genuine parts found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Products;
