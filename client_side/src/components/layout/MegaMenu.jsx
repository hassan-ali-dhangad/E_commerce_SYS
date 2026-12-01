import Icon from '@/components/ui/Icon';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { shortDepartmentNames } from '@/data/categories';
import { getImageUrl } from '@/utils/formatPrice';

/**
 * Dropdown mega-menu panel displaying department subcategories and featured promo card.
 * @param {{
 *   department: { name: string, subtitle: string, image: string, subs: string[] },
 *   onClose: () => void,
 *   onBrowse: (categoryName: string) => void
 * }} props
 */
export default function MegaMenu({ department, onClose, onBrowse }) {
  if (!department) return null;

  return (
    <div
      id="department-panel"
      aria-labelledby={`department-${department.name.replace(/[^a-z]/gi, '')}`}
      className="absolute inset-x-3 top-full z-50 mx-auto max-h-[min(60vh,360px)] max-w-[760px] overflow-y-auto rounded-b-2xl border border-t-0 border-gray-200 bg-white text-gray-900 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] lg:inset-x-6"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-1.5 lg:px-5">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-lg font-bold tracking-tight text-green-950">
            {department.name}
          </h2>
          <p className="text-sm text-gray-600">{department.subtitle}</p>
        </div>
        <button
          type="button"
          aria-label="Close department menu"
          onClick={onClose}
          className="ml-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
        >
          <Icon name="close" className="h-[18px] w-[18px]" />
        </button>
      </div>

      <div className="grid items-start gap-4 p-4 md:grid-cols-[1.35fr_1fr] lg:p-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-gray-600">
            Shop by category
          </p>
          <div className="grid grid-cols-2 gap-x-2">
            {department.subs.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => onBrowse(sub === 'All deals' ? 'Deals' : sub)}
                className="group flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 text-left text-sm text-gray-700 hover:bg-green-50 hover:text-green-900"
              >
                <span>{sub}</span>
                <Icon name="arrow" className="h-4 w-4 text-green-800" />
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onBrowse(department.name)}
          className="group relative hidden h-48 w-full overflow-hidden rounded-xl bg-green-950 text-left md:block"
        >
          <ImageWithFallback
            src={getImageUrl(department.image, 500)}
            alt={department.name}
            lazy
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <span className="absolute bottom-3 left-3 right-3 text-white">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[.14em]">
              The Madino edit
            </span>
            <strong className="block font-heading text-lg font-bold leading-tight">
              {department.subtitle}
            </strong>
            <span className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-green-950">
              Explore {shortDepartmentNames[department.name] || department.name}
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 bg-[#f7f9f6] px-4 py-1 lg:px-5">
        <span className="flex items-center gap-2 text-xs text-gray-600">
          <Icon name="shield" className="h-4 w-4 text-green-800" />
          Quality picks. Trusted delivery.
        </span>
        <button
          type="button"
          onClick={() => onBrowse(department.name)}
          className="flex min-h-11 items-center gap-3 text-sm font-semibold text-green-800"
        >
          Shop all {department.name}
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
