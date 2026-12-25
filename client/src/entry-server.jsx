import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { SeoContext } from './seo/SeoContext';
import Home from './pages/Home';
import About from './pages/About';
import Categories from './pages/Categories';
import Models from './pages/Models';
import ModelDetail from './pages/ModelDetail';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Quote from './pages/Quote';
import Contact from './pages/Contact';
import Policies from './pages/Policies';
import FAQ from './pages/FAQ';
import NotFound from './pages/NotFound';

export function render(url) {
  let capturedSeo = null;

  const html = renderToString(
    <SeoContext.Provider value={(cfg) => { capturedSeo = cfg; }}>
      <StaticRouter location={url}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/models" element={<Models />} />
            <Route path="/models/:modelId" element={<ModelDetail />} />
            <Route path="/spare-parts/:categorySlug" element={<Products />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </StaticRouter>
    </SeoContext.Provider>
  );

  return { html, seo: capturedSeo };
}
