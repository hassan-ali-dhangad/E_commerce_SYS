import { customerReviews } from '@/data/reviews';

/**
 * Community testimonials section on the Home page.
 */
export default function Reviews() {
  return (
    <section className="mt-7 rounded-xl bg-[#f5f7f0] p-6 lg:p-8">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold tracking-widest text-green-800">
          OUR COMMUNITY
        </p>
        <h2 className="mt-2 font-heading text-2xl font-semibold">
          A little love from our customers
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {customerReviews.map(({ name, text }) => (
          <div
            key={name}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <p className="my-3 text-sm leading-6 text-gray-600">“{text}”</p>
            <strong className="text-sm">{name}</strong>
            <span className="ml-3 text-xs text-green-800">
              ✓ Verified customer
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
