import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CartDrawer from '../components/cart/CartDrawer';
import SearchOverlay from '../components/navigation/SearchOverlay';
import QuickViewModal from '../components/product/QuickViewModal';
import ToastContainer from '../components/common/ToastContainer';
import ScrollProgressBar from '../components/animations/ScrollProgressBar';
import CustomCursor from '../components/animations/CustomCursor';
import PageLoader from '../components/animations/PageLoader';
import { useLenisScroll } from '../hooks/useLenisScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function MainLayout({ children }) {
  const { pathname, search } = useLocation();
  const reducedMotion = useReducedMotion();

  useLenisScroll(reducedMotion);

  useEffect(() => {
    if (window.__maisonLenis) {
      window.__maisonLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#171717]">
      <PageLoader />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
}
