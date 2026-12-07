import React, { Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ErrorBoundary from './components/common/ErrorBoundary';
import MainLayout from './layouts/MainLayout';

const HomePage = React.lazy(() => import('./pages/Home/HomePage'));
const ShopPage = React.lazy(() => import('./pages/Shop/ShopPage'));
const ProductDetailsPage = React.lazy(() =>
  import('./pages/ProductDetails/ProductDetailsPage')
);
const CartPage = React.lazy(() => import('./pages/Cart/CartPage'));
const CheckoutPage = React.lazy(() => import('./pages/Checkout/CheckoutPage'));
const LoginPage = React.lazy(() => import('./pages/Auth/LoginPage'));
const RegisterPage = React.lazy(() => import('./pages/Auth/RegisterPage'));
const ForgotPasswordPage = React.lazy(() =>
  import('./pages/Auth/ForgotPasswordPage')
);
const AccountPage = React.lazy(() => import('./pages/Account/AccountPage'));
const WishlistPage = React.lazy(() => import('./pages/Wishlist/WishlistPage'));
const AboutPage = React.lazy(() => import('./pages/About/AboutPage'));
const ContactPage = React.lazy(() => import('./pages/Contact/ContactPage'));
const FaqPage = React.lazy(() => import('./pages/FAQ/FaqPage'));
const ShippingReturnsPage = React.lazy(() =>
  import('./pages/Legal/ShippingReturnsPage')
);
const PrivacyPolicyPage = React.lazy(() =>
  import('./pages/Legal/PrivacyPolicyPage')
);
const TermsPage = React.lazy(() => import('./pages/Legal/TermsPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFound/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-2">
        <p className="font-serif text-2xl tracking-[0.2em] uppercase text-[#171717]">
          MAISON NOIR
        </p>
        <p className="text-xs tracking-[0.16em] uppercase text-[#77736D]">
          Loading Atelier...
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <ErrorBoundary>
      <MainLayout>
        <Suspense fallback={<RouteLoadingFallback />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:id" element={<ProductDetailsPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route
                  path="/shipping-returns"
                  element={<ShippingReturnsPage />}
                />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </MainLayout>
    </ErrorBoundary>
  );
}
