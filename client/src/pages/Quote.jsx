import { useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle, HelpCircle, Building2, User, ChevronDown, Camera, Upload, FileText, X } from 'lucide-react';
import axios from 'axios';
import { useSEO } from '../seo/useSEO';
import { useSavedVehicle, formatVehicleLabel } from '../data/vehicles';

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 1280;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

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
  const savedVehicle = useSavedVehicle();
  const savedVehicleText = savedVehicle ? formatVehicleLabel(savedVehicle) : '';
  const [inquiryType, setInquiryType] = useState(isWorkshopUrl ? 'Workshop Bulk' : 'Individual');
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    carModel: '',
    partName: '',
    vinNumber: '',
    notes: ''
  });
  const [carModelTouched, setCarModelTouched] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const displayedCarModel = carModelTouched ? formData.carModel : (formData.carModel || savedVehicleText);

  const handleChange = (e) => {
    if (e.target.name === 'carModel') setCarModelTouched(true);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAttachmentSelect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File is too large (max 10 MB).');
      return;
    }

    try {
      if (file.type === 'application/pdf') {
        if (file.size > 2 * 1024 * 1024) {
          setUploadError('PDF files must be under 2 MB.');
          return;
        }
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not read PDF.'));
          reader.readAsDataURL(file);
        });
        setAttachment({ name: file.name, type: 'pdf', dataUrl });
      } else if (file.type.startsWith('image/')) {
        const dataUrl = await compressImageFile(file);
        setAttachment({ name: file.name || 'part-rc-photo.jpg', type: 'image', dataUrl });
      } else {
        setUploadError('Please upload an image (JPG/PNG/WebP) or PDF of your RC/part.');
      }
    } catch (err) {
      setUploadError(err.message || 'Failed to process file.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const effectiveCarModel = displayedCarModel;
    
    try {
      axios.post('/api/inquiries', {
        ...formData,
        carModel: effectiveCarModel,
        type: inquiryType,
        attachmentName: attachment?.name || '',
        attachmentData: attachment?.dataUrl || '',
      }).catch(() => {});

      const attachmentLine = attachment
        ? `\n*Photo / RC Attached:* ${attachment.name} _(Please attach this photo in this WhatsApp chat so our team sees it right away)_`
        : '';

      const message = `*New ${inquiryType} Parts Inquiry (Beena Auto)*\n\n` +
        `*Name:* ${formData.name}\n` +
        `*Mobile:* ${formData.mobile}\n` +
        `*Email:* ${formData.email || 'N/A'}\n` +
        `*Vehicle Model:* ${effectiveCarModel}\n` +
        `*Requested Part:* ${formData.partName}\n` +
        `*VIN/Chassis:* ${formData.vinNumber || 'N/A'}\n` +
        `*Additional Notes:* ${formData.notes || 'None'}` +
        attachmentLine;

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
      <div className="max-w-3xl mx-auto py-20 pt-32 px-4 text-center">
        <CheckCircle size={80} className="text-secondary mx-auto mb-8" />
        <h1 className="text-4xl font-extrabold text-secondary mb-4 italic">Quote Request Received!</h1>
        <p className="text-gray-500 text-lg mb-8 leading-relaxed font-light">
          Thank you for choosing Beena Auto Accessories. Our specialists are already looking for your parts. We will contact you shortly on {formData.mobile} with the best pricing.
        </p>
        {attachment && (
          <div className="max-w-sm mx-auto mb-8 p-4 rounded-2xl bg-gray-50 border border-gray-200 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">
              Attached Photo / RC ({attachment.name})
            </p>
            {attachment.type === 'image' ? (
              <img src={attachment.dataUrl} alt="Uploaded part or RC preview" className="w-full h-36 object-cover rounded-xl mb-2" />
            ) : (
              <div className="flex items-center gap-2 text-sm text-gray-600 py-2">
                <FileText size={18} className="text-primary" />
                <span className="truncate">{attachment.name}</span>
              </div>
            )}
            <p className="text-[11px] text-gray-500">
              Tip: If WhatsApp opened, attach this image in the chat for instant visual verification.
            </p>
          </div>
        )}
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
                <label className="block text-secondary font-bold mb-3 uppercase tracking-wider text-[10px]">Vehicle Model &amp; Year *</label>
                <input 
                  required 
                  name="carModel"
                  value={displayedCarModel}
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

              {/* Photo / RC Book / Part Label Upload */}
              <div className="col-span-1 md:col-span-2">
                <span className="block text-secondary font-bold mb-2 uppercase tracking-wider text-[10px]">
                  Snap or Upload Part Photo / RC Card / Part Sticker (Optional)
                </span>
                <p className="text-xs text-gray-500 font-light mb-3">
                  Don&apos;t type a 17-digit VIN on your phone — snap a quick photo of your RC book, old part sticker, or damaged part.
                </p>

                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleAttachmentSelect}
                  className="hidden"
                  aria-label="Take photo with camera"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleAttachmentSelect}
                  className="hidden"
                  aria-label="Upload part photo or RC card"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-secondary text-white font-bold text-xs uppercase tracking-wider hover:bg-black transition-colors"
                  >
                    <Camera size={16} aria-hidden="true" />
                    Snap Photo (Camera)
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gray-50 text-secondary border border-gray-200 font-bold text-xs uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
                  >
                    <Upload size={16} aria-hidden="true" />
                    Upload Photo / RC PDF
                  </button>
                </div>

                {uploadError && (
                  <p className="mt-2 text-xs text-red-600 font-medium">{uploadError}</p>
                )}

                {attachment && (
                  <div className="mt-4 flex items-center justify-between gap-4 p-3 rounded-xl bg-gray-50 border border-gray-200">
                    <div className="flex items-center gap-3 min-w-0">
                      {attachment.type === 'image' ? (
                        <img
                          src={attachment.dataUrl}
                          alt="Selected part or RC preview"
                          className="w-14 h-14 object-cover rounded-lg border border-gray-200 shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <FileText size={22} aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-secondary truncate">{attachment.name}</p>
                        <p className="text-[11px] text-green-600 font-medium">Ready to attach</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAttachment(null)}
                      aria-label="Remove attached photo"
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-white transition-colors shrink-0"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                )}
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
              <details
                key={idx}
                open={idx === 0}
                className="group border border-gray-200 rounded-2xl overflow-hidden bg-white"
              >
                <summary className="list-none cursor-pointer w-full px-6 py-4 text-left flex items-center justify-between font-bold text-secondary text-sm hover:bg-gray-50 transition-colors [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className="text-primary shrink-0 ml-4 transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="px-6 pb-4 pt-1 text-gray-600 text-sm font-light leading-relaxed border-t border-gray-100">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;
