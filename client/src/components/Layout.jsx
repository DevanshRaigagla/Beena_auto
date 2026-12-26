import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import PartsAssistant from './PartsAssistant';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-secondary focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      {/* Pages that have a full-viewport hero manage their own top spacing.
          Pages without a hero get the pt-20 from the section/div inside them.
          We don't apply global pt-20 here so the hero can bleed behind the navbar. */}
      <main id="main-content" className="flex-grow" tabIndex="-1">
        {children}
      </main>
      <Footer />
      <PartsAssistant />
      <WhatsAppButton />
    </div>
  );
};

export default Layout;
