import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, Truck, RotateCcw, ArrowLeft } from 'lucide-react';
import { useSEO } from '../seo/useSEO';

const Policies = () => {
  useSEO({
    title: 'Policies & Information | Privacy, Terms, Shipping & Returns | Beena Auto Accessories',
    description: 'Privacy policy, terms of service, shipping information, and returns policy for Beena Auto Accessories Mumbai.',
    canonical: '/policies',
  });

  return (
    <div className="bg-white min-h-screen pt-20 pb-20">
      <section className="bg-gray-50 py-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary mb-6 text-sm">
            <ArrowLeft size={16} className="mr-2" /> Back to Home
          </Link>
          <h1 className="text-4xl font-extrabold text-secondary italic mb-3">Policies &amp; Customer Information</h1>
          <p className="text-gray-500 font-light">Beena Auto Accessories — 428, Lamington Rd, Opera House, Mumbai 400004</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section id="privacy" className="scroll-mt-24 bg-gray-50 rounded-3xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-secondary mb-4 flex items-center">
            <ShieldCheck size={24} className="text-primary mr-3" /> Privacy Policy
          </h2>
          <p className="text-gray-600 leading-relaxed font-light">
            Beena Auto Accessories respects your privacy. Contact details, vehicle model information, and VIN/chassis numbers submitted through our inquiry forms or WhatsApp are used solely to verify part compatibility, provide accurate quotations, and fulfill your spare parts orders. We never sell or share customer information with third parties.
          </p>
        </section>

        <section id="terms" className="scroll-mt-24 bg-gray-50 rounded-3xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-secondary mb-4 flex items-center">
            <FileText size={24} className="text-primary mr-3" /> Terms of Service
          </h2>
          <p className="text-gray-600 leading-relaxed font-light">
            All spare parts are supplied as genuine OEM or manufacturer-authorized replacement components. Part availability and pricing are confirmed at the time of quotation based on OEM part numbers and vehicle chassis verification. Special-order electrical and body components are procured specifically against confirmed orders.
          </p>
        </section>

        <section id="shipping" className="scroll-mt-24 bg-gray-50 rounded-3xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-secondary mb-4 flex items-center">
            <Truck size={24} className="text-primary mr-3" /> Shipping Information
          </h2>
          <p className="text-gray-600 leading-relaxed font-light">
            Same-day dispatch is available across Mumbai for in-stock items ordered before 4:00 PM (Mon–Sat). Pan-India courier and transport shipping is available for workshops, garages, and individual car owners with tracking details shared via WhatsApp.
          </p>
        </section>

        <section id="returns" className="scroll-mt-24 bg-gray-50 rounded-3xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-secondary mb-4 flex items-center">
            <RotateCcw size={24} className="text-primary mr-3" /> Returns &amp; Exchange Policy
          </h2>
          <p className="text-gray-600 leading-relaxed font-light">
            Unused parts in original unopened manufacturer packaging may be eligible for return or exchange within 7 days of delivery with the original invoice. Installed parts, opened electrical components, and special-order items are non-returnable unless defective on arrival. For assistance, call <a href="tel:+918779732651" className="text-primary font-bold">+91 8779732651</a> or email <a href="mailto:mjr6142@gmail.com" className="text-primary font-bold">mjr6142@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Policies;
