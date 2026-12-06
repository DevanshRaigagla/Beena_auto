import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import { useSEO } from '../seo/useSEO';

const CONTACT_SEO = {
  title: 'Contact Beena Auto Accessories | Honda Parts Mumbai | +91 8779732651 | Lamington Road',
  description:
    'Contact Beena Auto Accessories at 428 Lamington Road, Opera House, Mumbai 400004. Call +91 8779732651 or WhatsApp for genuine Honda, BMW & Mercedes spare parts. Open Mon-Sat 10AM-8PM.',
  keywords:
    'Beena Auto Accessories contact, Honda parts shop Mumbai phone number, auto parts shop Lamington Road Mumbai, Honda spare parts near me Mumbai, Honda parts Opera House Mumbai, call Honda parts dealer Mumbai, WhatsApp auto parts Mumbai, genuine parts shop Mumbai contact, Beena Auto phone number, spare parts dealer Mumbai 400004',
  canonical: '/contact',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': 'https://beena-auto.vercel.app/contact#webpage',
        url: 'https://beena-auto.vercel.app/contact',
        name: 'Contact Beena Auto Accessories',
        description: 'Get in touch with Beena Auto Accessories for genuine Honda, BMW and Mercedes spare parts in Mumbai.',
        isPartOf: { '@id': 'https://beena-auto.vercel.app/#website' },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://beena-auto.vercel.app/' },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://beena-auto.vercel.app/contact' },
          ],
        },
      },
      {
        '@type': ['AutoPartsStore', 'LocalBusiness'],
        '@id': 'https://beena-auto.vercel.app/#business',
        name: 'Beena Auto Accessories',
        url: 'https://beena-auto.vercel.app/',
        image: 'https://beena-auto.vercel.app/logo.png',
        telephone: '+918779732651',
        email: 'mjr6142@gmail.com',
        priceRange: '₹₹',
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '10:00', closes: '20:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: '00:00', closes: '00:00' },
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
        hasMap: 'https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004',
        contactPoint: [
          { '@type': 'ContactPoint', telephone: '+918779732651', contactType: 'customer support', areaServed: 'IN', availableLanguage: ['English', 'Hindi', 'Marathi'] },
          { '@type': 'ContactPoint', telephone: '+918779732651', contactType: 'sales' },
        ],
      },
    ],
  },
};

const Contact = () => {
   useSEO(CONTACT_SEO);
   return (
      <div className="bg-white min-h-screen pt-20">
         <section className="bg-gray-50 py-20 border-b border-gray-100 text-center">
            <h1 className="text-4xl font-extrabold text-secondary mb-4 italic uppercase tracking-wider">Connect With Us</h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">Direct support for all your automotive spare parts requirements.</p>
         </section>

         <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               <div className="space-y-10">
                  <div className="flex items-start">
                     <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0 mr-6">
                        <Phone size={24} />
                     </div>
                     <div>
                        <h2 className="text-xl font-bold text-secondary mb-1 italic">Call Our Experts</h2>
                        <p className="text-gray-500 font-light">Direct ordering.</p>
                        <a href="tel:+91 8779732651" className="text-primary font-bold text-lg mt-2 inline-block">+91 8779732651</a>
                     </div>
                  </div>

                  <div className="flex items-start">
                     <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0 mr-6">
                        <MessageSquare size={24} />
                     </div>
                     <div>
                        <h2 className="text-xl font-bold text-secondary mb-1 italic">Quick WhatsApp</h2>
                        <p className="text-gray-500 font-light">Instant availability checks.</p>
                        <a href="https://wa.me/918779732651" target="_blank" rel="noreferrer" className="text-primary font-bold text-lg mt-2 inline-block">Message Support</a>
                     </div>
                  </div>

                  <div className="flex items-start">
                     <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0 mr-6">
                        <Mail size={24} />
                     </div>
                     <div>
                        <h2 className="text-xl font-bold text-secondary mb-1 italic">Email Support</h2>
                        <p className="text-gray-500 font-light">Bulk orders & dealership inquiries.</p>
                        <a href="mailto:mjr6142@gmail.com" className="text-primary font-bold text-lg mt-2 inline-block">mjr6142@gmail.com</a>
                     </div>
                  </div>

                  <div className="bg-secondary rounded-[2rem] p-10 text-white relative overflow-hidden">
                     <h2 className="text-2xl font-bold mb-6 italic flex items-center">
                        <Clock size={24} className="mr-3 text-primary" /> Working Hours
                     </h2>
                     <div className="space-y-4 font-light text-sm text-gray-400">
                        <div className="flex justify-between border-b border-white/5 pb-4">
                           <span>Monday - Saturday</span> <span>10:00 AM - 8:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                           <span>Sunday</span> <span className="text-primary font-bold">Closed</span>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="space-y-8">
                  <div className="bg-gray-50 p-10 rounded-[2rem] border border-gray-100">
                     <h2 className="text-2xl font-bold mb-6 italic text-secondary flex items-center">
                        <MapPin size={24} className="mr-3 text-primary" /> Our Location
                     </h2>
                     <p className="text-gray-500 font-light mb-8">
                        428, Lamington Rd, Opera House, Mumbai, Maharashtra 400004
                     </p>
                     <div className="rounded-2xl overflow-hidden h-72 border border-gray-200">
                        {/* Embedded Google Map Placeholder */}
                        <iframe
                           title="Beena Auto Location"
                           src="https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004&t=&z=15&ie=UTF8&iwloc=&output=embed"
                           className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                           frameBorder="0"
                           allowFullScreen=""
                           aria-hidden="false"
                           tabIndex="0"
                        ></iframe>
                     </div>
                     <a
                        href="https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004"
                        target="_blank"
                        rel="noreferrer"
                        className="w-full mt-8 block text-center py-4 bg-secondary text-white font-bold rounded-xl hover:bg-primary transition-all"
                     >
                        Get Directions
                     </a>
                  </div>
               </div>
            </div>
         </section>
      </div>
   );
};

export default Contact;
