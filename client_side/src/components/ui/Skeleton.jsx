export default function Skeleton({ count = 8 }) {
  return Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      aria-label="Loading product"
      className="animate-pulse rounded-xl border border-gray-200 bg-white p-3"
    >
      <div className="aspect-[4/5] rounded bg-gray-200" />
      <div className="mt-4 h-4 w-4/5 rounded bg-gray-200" />
      <div className="mt-3 h-4 w-3/5 rounded bg-gray-200" />
      <div className="mt-6 h-11 rounded-full bg-gray-200" />
    </div>
  ));
}
