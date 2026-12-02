import Icon from '@/components/ui/Icon';
import Modal from '@/components/ui/Modal';
import { cn } from '@/utils/cn';
import { money } from '@/utils/formatPrice';
import { sizesFor } from '@/utils/productHelpers';

export const FILTER_CONTROL_CLASS =
  'min-h-11 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 hover:border-green-700 focus-visible:ring-2 focus-visible:ring-green-700';

const PRICE_OPTIONS = [5, 25, 50, 100, 300, 600, 1000];
const SORT_OPTIONS = ['Featured', 'Price: low to high', 'Price: high to low', 'Top rated'];

export const createEmptyFilters = () => ({
  facets: {},
  price: '',
  rating: '',
  sale: false,
});

export default function ProductFilters({
  category,
  query,
  department,
  source,
  resultCount,
  filters,
  setFilters,
  draft,
  setDraft,
  drawerOpen,
  setDrawerOpen,
  sort,
  setSort,
  list,
  setList,
  onNavigateCategory,
}) {
  const fields =
    department?.name === 'Clothes'
      ? ['Brand', 'Size', 'Color']
      : department?.name === 'Electronics'
        ? ['Brand', 'RAM', 'Storage']
        : department?.name === 'Furniture'
          ? ['Material', 'Color']
          : ['Brand'];

  const getFieldValues = (field) =>
    field === 'Size'
      ? [...new Set(source.flatMap(sizesFor))]
      : [
          ...new Set(
            source
              .map(
                (p) =>
                  p.attributes?.[field] ||
                  (field === 'Brand' ? p.brand || 'Madino Select' : ''),
              )
              .filter(Boolean),
          ),
        ];

  const chips = [
    ...Object.entries(filters.facets)
      .filter(([, value]) => value)
      .map(([key, value]) => ({ key, text: `${key}: ${value}` })),
    ...(filters.price ? [{ key: 'price', text: `Under ${money(Number(filters.price))}` }] : []),
    ...(filters.rating ? [{ key: 'rating', text: `${filters.rating}+ stars` }] : []),
    ...(filters.sale ? [{ key: 'sale', text: 'On sale' }] : []),
  ];

  const removeChip = (key) =>
    setFilters((f) =>
      key === 'price' || key === 'rating'
        ? { ...f, [key]: '' }
        : key === 'sale'
          ? { ...f, sale: false }
          : { ...f, facets: { ...f.facets, [key]: '' } },
    );

  const renderFieldSelect = (field, state, setState) => (
    <select
      aria-label={`Filter by ${field}`}
      value={state.facets[field] || ''}
      onChange={(e) =>
        setState({ ...state, facets: { ...state.facets, [field]: e.target.value } })
      }
      className={cn(FILTER_CONTROL_CLASS, 'min-w-0 max-w-full font-body')}
    >
      <option value="">{field}</option>
      {getFieldValues(field).map((value) => (
        <option key={value}>{value}</option>
      ))}
    </select>
  );

  const renderPriceSelect = (state, setState) => (
    <select
      aria-label="Maximum price"
      value={state.price}
      onChange={(e) => setState({ ...state, price: e.target.value })}
      className={FILTER_CONTROL_CLASS}
    >
      <option value="">Price</option>
      {PRICE_OPTIONS.map((n) => (
        <option key={n} value={n}>
          Under {money(n)}
        </option>
      ))}
    </select>
  );

  const heading = query
    ? `Results for “${query}”`
    : category === 'All categories'
      ? 'Discover everything'
      : category;

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-600"
      >
        <button type="button" onClick={() => onNavigateCategory('All categories')}>
          Shop
        </button>
        <Icon name="chevron" className="h-3 w-3 -rotate-90" />
        {department && category !== department.name && (
          <>
            <button type="button" onClick={() => onNavigateCategory(department.name)}>
              {department.name}
            </button>
            <Icon name="chevron" className="h-3 w-3 -rotate-90" />
          </>
        )}
        <span aria-current="page" className="text-green-900">
          {category === 'All categories' ? 'All products' : category}
        </span>
      </nav>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-800">
            The Madino collection
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-green-950">{heading}</h1>
          <p className="mt-2 text-sm text-gray-600">
            {resultCount} products <span className="mx-2 text-gray-600">·</span> Thoughtfully
            selected. Everyday value.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-600">
            Sort by
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className={FILTER_CONTROL_CLASS}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <div className="flex rounded-lg border border-gray-200 bg-white p-1">
            {[false, true].map((value) => (
              <button
                key={String(value)}
                type="button"
                aria-label={value ? 'List view' : 'Grid view'}
                aria-pressed={list === value}
                onClick={() => setList(value)}
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded',
                  list === value ? 'bg-green-50 text-green-900' : 'text-gray-600',
                )}
              >
                <Icon name={value ? 'list' : 'grid'} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {department && (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[...new Set([department.name, ...department.subs])].map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => onNavigateCategory(name === 'All deals' ? 'Deals' : name)}
              className={cn(
                'min-h-11 shrink-0 rounded-full border px-5 text-sm',
                category === name
                  ? 'border-green-900 bg-green-900 text-white'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-green-800',
              )}
            >
              {i === 0 ? 'All' : name}
            </button>
          ))}
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white p-3">
        {fields.map((field) => (
          <span key={field}>{renderFieldSelect(field, filters, setFilters)}</span>
        ))}
        {renderPriceSelect(filters, setFilters)}
        <select
          aria-label="Minimum rating"
          value={filters.rating}
          onChange={(e) => setFilters((f) => ({ ...f, rating: e.target.value }))}
          className={FILTER_CONTROL_CLASS}
        >
          <option value="">Rating</option>
          <option value="4">4+ stars</option>
          <option value="4.7">4.7+ stars</option>
        </select>
        <button
          type="button"
          aria-pressed={filters.sale}
          onClick={() => setFilters((f) => ({ ...f, sale: !f.sale }))}
          className={cn(
            FILTER_CONTROL_CLASS,
            filters.sale && 'border-green-800 bg-green-50 text-green-900',
          )}
        >
          On sale
        </button>
        <button
          type="button"
          className={cn(FILTER_CONTROL_CLASS, 'ml-auto flex items-center gap-2 font-semibold text-green-900')}
          onClick={() => {
            setDraft(structuredClone(filters));
            setDrawerOpen(true);
          }}
        >
          <Icon name="sliders" className="h-4 w-4" />
          All filters{chips.length ? ` (${chips.length})` : ''}
        </button>
      </div>

      {chips.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              aria-label={`Remove ${chip.text} filter`}
              onClick={() => removeChip(chip.key)}
              className="flex min-h-11 items-center gap-2 rounded-full bg-green-100 px-4 text-sm text-green-950"
            >
              {chip.text}
              <Icon name="close" className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            className="min-h-11 px-3 text-sm font-semibold text-green-800 underline"
            onClick={() => setFilters(createEmptyFilters())}
          >
            Clear all
          </button>
        </div>
      )}

      {drawerOpen && (
        <Modal
          title="Refine your collection"
          titleId="listing-dialog-title"
          maxWidth="max-w-lg"
          zIndex="z-[80]"
          backdropClass="bg-black/35"
          lockScroll
          animated
          headerClassName="mb-6 border-b border-gray-100 pb-4"
          titleClassName="text-xl font-bold"
          closeButtonClassName="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100"
          onClose={() => setDrawerOpen(false)}
        >
          <p className="mb-6 text-sm text-gray-600">Find exactly what you’re looking for.</p>
          <div className="flex flex-col gap-5">
            {fields.map((field) => (
              <label key={field} className="flex flex-col gap-2 text-sm font-semibold">
                {field}
                {renderFieldSelect(field, draft, setDraft)}
              </label>
            ))}
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Budget
              {renderPriceSelect(draft, setDraft)}
            </label>
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={draft.sale}
                onChange={(e) => setDraft((f) => ({ ...f, sale: e.target.checked }))}
                className="h-4 w-4 accent-green-700"
              />
              On sale only
            </label>
            <label className="text-sm">
              Minimum rating
              <select
                aria-label="Filter drawer minimum rating"
                className={cn(FILTER_CONTROL_CLASS, 'mt-2 w-full')}
                value={draft.rating}
                onChange={(e) => setDraft((f) => ({ ...f, rating: e.target.value }))}
              >
                <option value="">All ratings</option>
                <option value="4.7">4.7+ stars</option>
              </select>
            </label>
          </div>
          <div className="mt-auto flex gap-3 border-t border-gray-200 pt-6">
            <button
              type="button"
              className={cn(FILTER_CONTROL_CLASS, 'flex-1')}
              onClick={() => setDraft(createEmptyFilters())}
            >
              Clear all
            </button>
            <button
              type="button"
              className={cn(FILTER_CONTROL_CLASS, 'flex-1 bg-green-900! text-white!')}
              onClick={() => {
                setFilters(draft);
                setDrawerOpen(false);
              }}
            >
              Apply filters
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
