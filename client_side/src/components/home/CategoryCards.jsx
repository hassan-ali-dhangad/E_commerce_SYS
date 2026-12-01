import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { getCategoryRoute } from '@/constants/routes';
import { departments } from '@/data/categories';
import { useUI } from '@/hooks/useUI';
import { getImageUrl } from '@/utils/formatPrice';

/**
 * Eight-card "Shop by category" grid with "Explore all" drawer trigger.
 */
export default function CategoryCards() {
  const navigate = useNavigate();
  const { openDrawer, resetFilters } = useUI();

  return (
    <section className="mt-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-green-800">
            ONE STORE. ENDLESS POSSIBILITIES.
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold">
            Shop by category
          </h2>
        </div>
        <button
          type="button"
          onClick={() => openDrawer('categories')}
          className="flex min-h-11 items-center gap-2 text-sm font-semibold text-green-800"
        >
          Explore all <Icon name="arrow" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {departments.slice(0, 8).map((dept) => (
          <button
            key={dept.name}
            type="button"
            onClick={() => {
              resetFilters();
              navigate(getCategoryRoute(dept.name));
            }}
            className="group relative min-h-52 overflow-hidden rounded-2xl text-left shadow-sm transition-transform duration-200 hover:-translate-y-1 md:min-h-60"
          >
            <ImageWithFallback
              src={getImageUrl(dept.image, 600)}
              alt={dept.name}
              lazy
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <span className="absolute bottom-5 left-5 right-3 text-white">
              <h3 className="text-xl font-bold">
                {dept.name === 'Beauty & Personal Care' ? 'Beauty' : dept.name}
              </h3>
              <span className="mt-2 flex items-center gap-2 text-sm">
                Shop now <Icon name="arrow" className="h-4 w-4" />
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
