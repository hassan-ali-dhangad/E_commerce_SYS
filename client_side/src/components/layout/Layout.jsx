import { useNavigate } from 'react-router-dom';
import CartDrawer from '@/components/cart/CartDrawer';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import Modal from '@/components/ui/Modal';
import Toast from '@/components/ui/Toast';
import { getCategoryRoute } from '@/constants/routes';
import { departments } from '@/data/categories';
import { useUI } from '@/hooks/useUI';
import { getImageUrl } from '@/utils/formatPrice';

/**
 * Main storefront shell containing header, page content, footer, mobile navigation, toast, and global drawers.
 * @param {{ children: import('react').ReactNode }} props
 */
export default function Layout({ children }) {
  const navigate = useNavigate();
  const {
    drawer,
    closeDrawer,
    location,
    setLocation,
    showToast,
    resetFilters,
  } = useUI();

  const handleBrowseCategory = (name) => {
    resetFilters();
    closeDrawer();
    navigate(getCategoryRoute(name));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#EAEDED] font-body text-[#111827] [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h4]:font-heading [&_button]:cursor-pointer [&_button]:font-heading [&_button]:transition-[filter,box-shadow] [&_button]:duration-150 [&_button:hover]:brightness-95 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-green-600 [&_button:disabled]:cursor-not-allowed [&_a]:cursor-pointer [&_a:hover]:underline [&_a:focus-visible]:outline-2 [&_select]:cursor-pointer [&_select:focus-visible]:outline-2 [&_select:focus-visible]:outline-green-600 [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-green-600 [&_input[type=checkbox]]:cursor-pointer [&_input[type=radio]]:cursor-pointer [&_input[type=range]]:cursor-pointer [&_nav_button]:font-body! [&_header_button]:font-body! [&_header_button_strong]:font-heading [&_select:hover]:brightness-95 [&_input[type=checkbox]:hover]:brightness-90 [&_input[type=radio]:hover]:brightness-90 [&_label:has(input[type=checkbox])]:cursor-pointer [&_label:has(input[type=radio])]:cursor-pointer [&_input]:font-body [&_select]:font-body [&_article_button]:min-h-11">
      <Header />

      <main className="mx-auto max-w-[1536px] px-4 pb-10 pt-5 lg:px-8">
        {children}
      </main>

      <Footer />
      <MobileBottomNav />
      <Toast />
      <CartDrawer />

      <Modal
        open={drawer === 'categories'}
        title="Shop all categories"
        side="left"
        onClose={closeDrawer}
      >
        {departments.map((d) => (
          <div key={d.name} className="border-b border-gray-200 py-3">
            <button
              type="button"
              className="flex min-h-14 w-full items-center gap-4 text-left text-base font-bold"
              onClick={() => handleBrowseCategory(d.name)}
            >
              <ImageWithFallback
                src={getImageUrl(d.image, 150)}
                alt=""
                lazy
                className="h-12 w-12 rounded-lg object-cover"
              />
              {d.name}
              <Icon name="arrow" className="ml-auto h-4 w-4" />
            </button>
            <div className="ml-16 grid grid-cols-2 gap-x-2">
              {d.subs.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() =>
                    handleBrowseCategory(sub === 'All deals' ? 'Deals' : sub)
                  }
                  className="min-h-11 text-left text-sm text-gray-600 hover:text-green-800"
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        ))}
      </Modal>

      <Modal
        open={drawer === 'location'}
        title="Choose delivery location"
        side="right"
        onClose={closeDrawer}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            closeDrawer();
            showToast('Delivery location updated');
          }}
        >
          <p className="mb-5 text-sm text-gray-600">
            Fresh groceries, delivered to your neighborhood.
          </p>
          <label className="text-sm">
            City or neighborhood
            <input
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="my-3 min-h-11 w-full rounded-lg border border-gray-300 px-3"
            />
          </label>
          <Button type="submit" variant="softYellow">
            Use this location
          </Button>
        </form>
      </Modal>

      <Modal
        open={drawer === 'support'}
        title="How can we help?"
        side="right"
        onClose={closeDrawer}
      >
        <div className="space-y-5 text-sm leading-7">
          <p>We’re here to make your everyday shopping easier.</p>
          <div className="rounded-lg bg-green-50 p-5">
            <strong>Madino customer care</strong>
            <p>support@madino.example</p>
            <p>Live support: 24 hours a day</p>
          </div>
          <h3 className="font-semibold">Our freshness promise</h3>
          <p>
            If something isn’t right, we’ll help make it right. Contact our team
            with your order number.
          </p>
          <p className="text-gray-600">
            This is an interactive storefront preview. Customer support and real
            transactions are not connected.
          </p>
        </div>
      </Modal>
    </div>
  );
}
