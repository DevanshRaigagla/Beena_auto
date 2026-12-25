import { Link } from 'react-router-dom';
import { Globe, MessageCircle, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <p className="text-white text-xl font-bold mb-6">Beena Auto <span className="text-primary italic font-normal text-sm">Accessories</span></p>
            <p className="text-sm leading-relaxed">
              Premium multi-brand 4-Wheeler spare parts specialist. Providing genuine quality and precision engineering for all your automotive needs.
            </p>
            <div className="flex space-x-4 mt-6">
              <Link to="/" aria-label="Beena Auto Home" className="hover:text-primary transition-colors"><Globe size={20} /></Link>
              <a href="https://wa.me/918779732651" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Support" className="hover:text-primary transition-colors"><MessageCircle size={20} /></a>
              <a href="https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004" target="_blank" rel="noopener noreferrer" aria-label="View Store Location on Google Maps" className="hover:text-primary transition-colors"><ExternalLink size={20} /></a>
            </div>
          </div>

          <div>
            <p className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</p>
            <ul className="space-y-4 text-sm mt-2">
              <li><Link to="/categories" className="hover:text-white transition-colors">Spare Parts Categories</Link></li>
              <li><Link to="/models" className="hover:text-white transition-colors">Car Models</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Story</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Spare Parts FAQs</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Categories</p>
            <ul className="space-y-4 text-sm mt-2">
              <li><Link to="/spare-parts/engine-parts" className="hover:text-white transition-colors">Engine Parts</Link></li>
              <li><Link to="/spare-parts/brake-parts" className="hover:text-white transition-colors">Brake Parts</Link></li>
              <li><Link to="/spare-parts/suspension-parts" className="hover:text-white transition-colors">Suspension</Link></li>
              <li><Link to="/spare-parts/electrical-parts" className="hover:text-white transition-colors">Electricals</Link></li>
              <li><Link to="/spare-parts/body-parts" className="hover:text-white transition-colors">Body Parts</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Info</p>
            <ul className="space-y-4 text-sm mt-2">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-primary shrink-0" />
                <a href="https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  428, Lamington Rd, Opera House, Mumbai, Maharashtra 400004
                </a>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-primary shrink-0" />
                <a href="tel:+918779732651" className="hover:text-white transition-colors">+91 8779732651</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-primary shrink-0" />
                <a href="mailto:mjr6142@gmail.com" className="hover:text-white transition-colors">mjr6142@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Beena Auto Accessories. All Rights Reserved. Premium OEM Parts.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/policies#privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/policies#terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/policies#shipping" className="hover:text-white">Shipping info</Link>
            <Link to="/policies#returns" className="hover:text-white">Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
