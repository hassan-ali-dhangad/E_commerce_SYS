import { useParams } from 'react-router-dom';
import NotFoundPage from '@/pages/NotFoundPage';
import ProductListPage from '@/pages/ProductListPage';
import { resolveCategoryFromSlug } from '@/utils/slugify';

/**
 * Category route wrapper that maps `:slug` to a canonical department or subcategory.
 */
export default function CategoryPage() {
  const { slug } = useParams();
  const category = resolveCategoryFromSlug(slug);

  if (!category) {
    return <NotFoundPage />;
  }

  return <ProductListPage initialCategory={category} />;
}
