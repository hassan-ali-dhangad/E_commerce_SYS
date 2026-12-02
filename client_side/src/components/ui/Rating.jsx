export default function Rating({ rating, reviews, compact = false }) {
  if (compact) {
    return (
      <p className="mt-1 text-xs text-gray-600">
        <span className="text-amber-800">★</span> {rating} ({reviews})
      </p>
    );
  }

  return (
    <p className="mt-2 text-xs">
      <span className="text-[#956000]" aria-label={`${rating} out of 5 stars`}>
        ★★★★★
      </span>{' '}
      <span className="text-gray-600">
        {rating} ({reviews})
      </span>
    </p>
  );
}
