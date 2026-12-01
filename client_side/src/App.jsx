import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { ROUTES } from '@/constants/routes';
import { CartProvider } from '@/context/CartContext';
import { UIProvider } from '@/context/UIContext';

const HomePage = lazy(() => import('@/pages/HomePage'));
const CategoryPage = lazy(() => import('@/pages/CategoryPage'));
const ProductListPage = lazy(() => import('@/pages/ProductListPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'));
const CartPage = lazy(() => import('@/pages/CartPage'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'));
const OrderConfirmationPage = lazy(
  () => import('@/pages/OrderConfirmationPage'),
);
const AccountPage = lazy(() => import('@/pages/AccountPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="rounded-xl bg-white p-12 text-center text-sm text-gray-600">
      Loading...
    </div>
  );
}

/**
 * Root application shell wiring global providers, layout, scroll restoration, and lazy routes.
 */
export default function App() {
  return (
    <CartProvider>
      <UIProvider>
        <ScrollToTop />
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.CATEGORY} element={<CategoryPage />} />
              <Route path={ROUTES.PRODUCTS} element={<ProductListPage />} />
              <Route
                path={ROUTES.PRODUCT_DETAIL}
                element={<ProductDetailPage />}
              />
              <Route path={ROUTES.CART} element={<CartPage />} />
              <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
              <Route
                path={ROUTES.ORDER_CONFIRMATION}
                element={<OrderConfirmationPage />}
              />
              <Route path={ROUTES.ACCOUNT} element={<AccountPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </UIProvider>
    </CartProvider>
  );
}
