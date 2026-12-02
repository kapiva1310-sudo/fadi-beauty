import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ProfileProvider } from './context/ProfileContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ShadeFinderPage } from './pages/ShadeFinderPage';
import { VirtualTryOnPage } from './pages/VirtualTryOnPage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { HelpPage } from './pages/HelpPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.dispatchEvent(new Event('fadi:stop-smooth-scroll'));
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ProfileProvider>
        <CartProvider>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/descubra-seu-tom" element={<ShadeFinderPage />} />
              <Route path="/teste-virtual" element={<VirtualTryOnPage />} />
              <Route path="/loja" element={<ShopPage />} />
              <Route path="/produto/:id" element={<ProductDetailPage />} />
              <Route path="/colecoes" element={<CollectionsPage />} />
              <Route path="/colecoes/:slug" element={<CollectionsPage />} />
              <Route path="/carrinho" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/conta" element={<AccountPage />} />
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/privacidade" element={<PrivacyPage />} />
              <Route path="/ajuda" element={<HelpPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Layout>
        </CartProvider>
      </ProfileProvider>
    </BrowserRouter>
  );
};

export default App;
