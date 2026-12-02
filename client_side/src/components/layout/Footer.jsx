import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { FOOTER_PAYMENT_BADGES } from '@/constants/config';
import { ROUTES } from '@/constants/routes';
import { useUI } from '@/hooks/useUI';

const FOOTER_COLUMNS = [
  ['Get to know us', 'About Madino', 'Our promise', 'Careers', 'Community'],
  ['Shop with us', 'Fresh groceries', 'Today’s deals', 'Best sellers', 'New arrivals'],
  ['Let us help you', 'Contact us', 'Delivery information', 'Returns & refunds', 'FAQs'],
];

export default function Footer() {
  const { openDrawer, closeDrawer } = useUI();
  const navigate = useNavigate();

  return (
    <>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="min-h-12 w-full bg-[#2b6245] text-sm text-white"
      >
        Back to top ↑
      </button>

      <footer className="bg-[#123e29] px-6 pb-24 pt-10 text-white md:pb-6">
        <div className="mx-auto max-w-[1472px]">
          <div className="grid grid-cols-2 gap-8 border-b border-white/20 pb-8 lg:grid-cols-4">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2">
                <Icon name="basket" className="h-8 w-8 text-green-200" />
                <strong className="font-heading text-3xl">madino.</strong>
              </div>
              <p className="mt-4 text-sm text-green-100">Fresh. Affordable. Delivered.</p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-green-100">
                Your everyday online mall,
                <br />
                all the things you love in one place.
              </p>
            </div>

            {FOOTER_COLUMNS.map(([title, ...links]) => (
              <div key={title}>
                <h3 className="mb-3 text-sm font-semibold">{title}</h3>
                {links.map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (title === 'Shop with us') {
                        closeDrawer();
                        navigate(ROUTES.PRODUCTS);
                      } else {
                        openDrawer('support');
                      }
                    }}
                    className="block min-h-11 text-left font-body! text-sm text-green-100 hover:underline"
                  >
                    {label}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 py-6">
            <p className="text-xs text-green-100">
              © {new Date().getFullYear()} Madino Supermarket. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-2">
              {FOOTER_PAYMENT_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded bg-white px-2 py-1 text-xs font-bold text-green-950"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <select
                aria-label="Language"
                className="min-h-11 rounded border border-green-700 bg-[#123e29] px-3 text-sm"
              >
                <option>English</option>
                <option>Soomaali</option>
              </select>
              <span className="flex min-h-11 items-center rounded border border-green-700 px-3 text-sm">
                USD – $
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
