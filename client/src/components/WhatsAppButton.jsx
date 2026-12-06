import { MessageCircle, Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/products';
import { CATEGORY_BY_SLUG } from '../data/categories';
import { useSavedVehicle, formatVehicleLabel } from '../data/vehicles';

const MODEL_NAMES_BY_ID = {
  'honda-city': 'Honda City',
  'honda-amaze': 'Honda Amaze',
  'honda-civic': 'Honda Civic',
  'honda-jazz': 'Honda Jazz',
  'honda-wr-v': 'Honda WR-V',
  'honda-cr-v': 'Honda CR-V',
  'honda-elevate': 'Honda Elevate',
  'bmw-3': 'BMW 3 Series',
  'bmw-x5': 'BMW X5',
  'bmw-5': 'BMW 5 Series',
  'mercedes-c': 'Mercedes C-Class',
  'mercedes-e': 'Mercedes E-Class',
  'mercedes-gle': 'Mercedes GLE',
};

const WhatsAppButton = ({ productName }) => {
  const { pathname } = useLocation();
  const savedVehicle = useSavedVehicle();
  const vehicleNote = savedVehicle ? ` for my ${formatVehicleLabel(savedVehicle)}` : '';

  let message = `Hi Beena Auto, I need pricing & stock for genuine Honda, BMW or Mercedes spare parts${vehicleNote}.`;
  let contextLabel = 'Contact Beena Auto Accessories on WhatsApp';

  if (productName) {
    message = `Hi Beena Auto, I need pricing & stock for ${productName}${vehicleNote}.`;
    contextLabel = `Ask on WhatsApp about ${productName}`;
  } else if (pathname.startsWith('/products/')) {
    const productId = pathname.replace('/products/', '').split('/')[0];
    const product = ALL_PRODUCTS.find((p) => p.id === productId);
    if (product) {
      message = `Hi Beena Auto, I need pricing & stock for ${product.name} (Fits: ${product.cars})${vehicleNote}.`;
      contextLabel = `Ask on WhatsApp about ${product.name}`;
    }
  } else if (pathname.startsWith('/models/')) {
    const modelId = pathname.replace('/models/', '').split('/')[0];
    const modelName = MODEL_NAMES_BY_ID[modelId] || modelId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    message = `Hi Beena Auto, I need pricing & stock for ${modelName} genuine spare parts.`;
    contextLabel = `Ask on WhatsApp about ${modelName} spare parts`;
  } else if (pathname.startsWith('/spare-parts/')) {
    const slug = pathname.replace('/spare-parts/', '').split('/')[0].toLowerCase();
    const category = CATEGORY_BY_SLUG[slug];
    const catName = category ? category.name : slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    message = `Hi Beena Auto, I need pricing & stock for ${catName}${vehicleNote || ' (Honda, BMW & Mercedes)'}.`;
    contextLabel = `Ask on WhatsApp about ${catName}`;
  } else if (pathname === '/products' && savedVehicle) {
    message = `Hi Beena Auto, I need pricing & stock for ${formatVehicleLabel(savedVehicle)} spare parts.`;
    contextLabel = `Ask on WhatsApp about ${savedVehicle.brand} spare parts`;
  } else if (pathname === '/quote') {
    message = `Hi Beena Auto, I would like a spare parts quote${vehicleNote}. I can share my VIN/RC photo here.`;
  }

  const whatsappUrl = `https://wa.me/918779732651?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col space-y-3">
      <a
        href="tel:+918779732651"
        className="bg-secondary text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border border-white/10"
        aria-label="Call Beena Auto Accessories"
      >
        <Phone size={24} aria-hidden="true" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        aria-label={contextLabel}
      >
        <MessageCircle size={28} fill="currentColor" aria-hidden="true" />
      </a>
    </div>
  );
};

export default WhatsAppButton;
