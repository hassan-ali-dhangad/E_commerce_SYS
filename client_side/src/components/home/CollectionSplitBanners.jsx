import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { getCategoryPath } from '@/constants/routes';
import { splitPromoBanners } from '@/data/deals';

export default function CollectionSplitBanners() {
  const navigate = useNavigate();

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {splitPromoBanners.map(({ title, text, category }) => (
        <button
          key={category}
          type="button"
          onClick={() => navigate(getCategoryPath(category))}
          className="rounded-2xl border border-green-200 bg-[#f3f0e6] p-7 text-left"
        >
          <h2 className="text-2xl font-bold text-green-950">{title}</h2>
          <p className="mt-2 text-sm text-gray-700">{text}</p>
          <span className="mt-4 inline-flex items-center gap-3 text-sm font-bold text-green-900">
            Shop the collection <Icon name="arrow" />
          </span>
        </button>
      ))}
    </div>
  );
}
