import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle, HelpCircle, Building2, User, ChevronDown } from 'lucide-react';
import axios from 'axios';
import { useSEO } from '../seo/useSEO';

const QUOTE_FAQS = [
  {
    q: 'How do I find the right spare part for my Honda?',
    a: 'Share your car model, year and VIN or chassis number via our inquiry form. Our specialists will identify the exact compatible part and confirm availability.',
  },
  {
    q: 'Are the parts 100% genuine and original?',
    a: 'Yes. All parts supplied by Beena Auto Accessories are 100% genuine OEM parts sourced directly from authorized Honda, BMW and Mercedes supply chains.',
  },
  {
    q: 'What is the WhatsApp number for quick inquiry?',
    a: 'You can WhatsApp us directly at +91 8779732651 for instant availability checks and pricing. We respond within business hours (Mon-Sat 10AM-8PM).',
  },
  {
    q: 'Do you supply Honda CVT belt and timing chain kits?',
    a: 'Yes, we stock Honda CVT Drive Belt (BANDO HMMF), Timing Chain Kits, Timing Chain Tensioners and all related engine components for Honda City, Amaze, Jazz, CR-V and other models.',
  },
  {
    q: 'What Honda models do you support?',
    a: 'We support all major Honda models including Honda City, Amaze, Civic, Jazz, WR-V, CR-V, BR-V, Accord and Elevate. We also carry BMW and Mercedes-Benz spare parts.',
  },
];

const QUOTE_SEO = {
  title: 'Request a Quote | Genuine Honda, BMW & Mercedes Parts Inquiry | Beena Auto Mumbai',
  description:
    'Request a price quote for genuine Honda, BMW or Mercedes spare parts. Share your car model, VIN or OEM number. Our experts will get you the exact part at the best price. WhatsApp: +91 8779732651.',
  keywords:
    'Honda parts price inquiry Mumbai, request Honda spare parts quote, Honda City parts price, Honda Amaze spare parts cost, genuine Honda parts quotation, BMW parts price inquiry Mumbai, Mercedes parts quote India, VIN based parts identification, OEM number parts search, Honda parts availability check, spare parts inquiry form Mumbai',
  canonical: '/quote',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://beena-auto.vercel.app/quote#webpage',
        url: 'https://beena-auto.vercel.app/quote',
        name: 'Request Parts Quote – Beena Auto Accessories',
        description: 'Submit an inquiry to get a price quote for genuine Honda, BMW or Mercedes spare parts.',
        isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
            { '@type': 'ListItem', position: 2, name: 'Request Quote', item: 'https://beena-auto.vercel.app/quote' },
          ],
        },
      },
      {
        '@type': 'Service',
        name: 'Genuine Auto Parts Identification & Supply',
        provider: { '@id': 'https://beena-auto.vercel.app/#business' },
        serviceType: 'Auto Parts Supplier',
        description: 'Share your vehicle model, VIN or OEM number and our specialists will identify and supply the exact genuine spare part for your Honda, BMW or Mercedes vehicle.',
        areaServed: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Genuine OEM Spare Parts' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: QUOTE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  },
};

const Quote = () => {
  useSEO(QUOTE_SEO);
  const [searchParams] = useSearchParams();
  const isWorkshopUrl = searchParams.get('type') === 'workshop';
  const [inquiryType, setInquiryType] = useState(isWorkshopUrl ? 'Workshop Bulk' : 'Individual');
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    carModel: '',
    partName: '',
    vinNumber: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      axios.post('/api/inquiries', { ...formData, type: inquiryType }).catch(() => {});

      const message = `*New ${inquiryType} Parts Inquiry (Beena Auto)*\n\n` +
        `*Name:* ${formData.name}\n` +
        `*Mobile:* ${formData.mobile}\n` +
        `*Email:* ${formData.email || 'N/A'}\n` +
        `*Vehicle Model:* ${formData.carModel}\n` +
        `*Requested Part:* ${formData.partName}\n` +
        `*VIN/Chassis:* ${formData.vinNumber || 'N/A'}\n` +
        `*Additional Notes:* ${formData.notes || 'None'}`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/918779732651?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
      
      setSubmitted(true);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Submission failed', error);
      alert('Failed to launch WhatsApp. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <CheckCircle size={80} className="text-secondary mx-auto mb-8" />
        <h1 className="text-4xl font-extrabold text-secondary mb-4 italic">Quote Request Received!</h1>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed font-light">
          Thank you for choosing Beena Auto Accessories. Our specialists are already looking for your parts. We will contact you shortly on {formData.mobile} with the best pricing.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-primary-dark transition-all"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 pt-28">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100">
           <div className="bg-secondary p-12 text-white text-center relative overflow-hidden">
              <div className="relative z-10">
                <h1 className="text-4xl font-bold mb-4 italic">Parts Inquiry</h1>
                <p className="text-gray-400 font-light text-lg">Detailed request for specific premium OEM components.</p>
              </div>
              <div className="absolute top-0 right-0 p-10 opacity-10">
                <HelpCircle size={150} />
              </div>
           </div>

           <form onSubmit={handleSubmit} className="p-10 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="col-span-1 md:col-span-2">
                <span className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">Buyer Type</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setInquiryType('Individual')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                      inquiryType === 'Individual'
                        ? 'bg-secondary text-white border-secondary'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary'
                    }`}
                  >
                    <User size={16} /> Individual Car Owner
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryType('Workshop Bulk')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                      inquiryType === 'Workshop Bulk'
                        ? 'bg-primary text-white border-primary'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary'
                    }`}
                  >
                    <Building2 size={16} /> Workshop / Garage Bulk
                  </button>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">Vehicle Model & Year *</label>
                <input 
                  required 
                  name="carModel"
                  value={formData.carModel}
                  onChange={handleChange}
                  placeholder="e.g., BMW 3 Series 2022" 
                  className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
                />
              </div>

              <div>
                <label className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">Full Name *</label>
                <input 
                  required 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
                />
              </div>

              <div>
                <label className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">Mobile Number *</label>
                <input 
                  required 
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="+91 98765 44321" 
                  className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">Part Name or OEM Number *</label>
                <textarea 
                  required 
                  name="partName"
                  value={formData.partName}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe the part or enter known OEM codes..." 
                  className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
                ></textarea>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">VIN / Chassis Number (Optional)</label>
                <input 
                  name="vinNumber"
                  value={formData.vinNumber}
                  onChange={handleChange}
                  placeholder="17-Digit VIN helps ensure perfect compatibility" 
                  className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                 <button 
                  disabled={loading}
                  type="submit" 
                  className="w-full bg-primary text-white py-5 rounded-2xl font-extrabold text-lg flex items-center justify-center hover:bg-primary-dark transition-all shadow-xl shadow-primary/20"
                 >
                   {loading ? 'Processing...' : 'Submit Inquiry'} <Send size={20} className="ml-3" />
                 </button>
              </div>
           </form>
        </div>

        {/* Visible FAQ Accordion (matches FAQPage Schema) */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-secondary mb-6 text-center italic">Parts Quote &amp; Sourcing FAQs</h2>
          <div className="space-y-3">
            {QUOTE_FAQS.map((item, idx) => (
              <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-secondary text-sm hover:bg-gray-50 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-primary shrink-0 ml-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 pt-1 text-gray-600 text-sm font-light leading-relaxed border-t border-gray-100">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;
