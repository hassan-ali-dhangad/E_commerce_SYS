import { useNavigate } from 'react-router-dom';
import ProductCarousel from '@/components/product/ProductCarousel';
import Icon from '@/components/ui/Icon';
import Image from '@/components/ui/Image';
import { getCategoryPath } from '@/constants/routes';
import { departments } from '@/data/categories';
import { photo } from '@/utils/productHelpers';

const ROW_TITLES = {
  Clothes: 'Fashion & Clothes',
  Furniture: 'Furniture & Home',
  Groceries: 'Fresh Groceries',
};

export default function FeatureSection({ name, title, copy }) {
  const navigate = useNavigate();
  const department = departments.find((d) => d.name === name);
  if (!department) return null;

  return (
    <section className="mt-8">
      <button
        type="button"
        onClick={() => navigate(getCategoryPath(name))}
        className="group relative flex min-h-56 w-full items-center overflow-hidden rounded-2xl bg-green-950 p-7 text-left text-white md:p-10"
      >
        <Image
          lazy
          src={photo(department.image, 1400)}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        <span className="relative max-w-lg">
          <span className="text-sm font-semibold tracking-widest">
            {name.toUpperCase()}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mt-3 text-sm">{copy}</p>
          <span className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-lg bg-white px-5 text-sm font-bold text-green-950">
            Explore collection <Icon name="arrow" />
          </span>
        </span>
      </button>
      <ProductCarousel title={ROW_TITLES[name] || name} group={name} />
    </section>
  );
}
