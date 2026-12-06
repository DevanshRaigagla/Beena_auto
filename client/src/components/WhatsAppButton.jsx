import { MessageCircle, Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const WhatsAppButton = ({ productName }) => {
  const { pathname } = useLocation();

  let contextLabel = productName;
  if (!contextLabel && pathname.startsWith('/models/')) {
    const slug = pathname.replace('/models/', '').replace(/-/g, ' ');
    contextLabel = `${slug.replace(/\b\w/g, (c) => c.toUpperCase())} spare parts`;
  } else if (!contextLabel && pathname.startsWith('/products/')) {
    const titlePart = typeof document !== 'undefined' ? document.title.split('|')[0].trim() : '';
    contextLabel = titlePart || `part #${pathname.replace('/products/', '')}`;
  }

  const message = contextLabel
    ? `Hello Beena Auto Accessories. I am interested in ${contextLabel}. Please share availability and pricing.`
    : 'Hello Beena Auto Accessories. I am interested in genuine spare parts. Please assist me.';
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/918779732651?text=${encodedMessage}`;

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
        aria-label="Contact Beena Auto Accessories on WhatsApp"
      >
        <MessageCircle size={28} fill="currentColor" aria-hidden="true" />
      </a>
    </div>
  );
};

export default WhatsAppButton;
