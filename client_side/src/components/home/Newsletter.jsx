import Button from '@/components/ui/Button';
import { useUI } from '@/hooks/useUI';

/**
 * Newsletter signup bar at the bottom of the Home page.
 */
export default function Newsletter() {
  const { showToast } = useUI();

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('You’re on the list! Newsletter preview saved locally.');
  };

  return (
    <section className="mt-7 flex flex-col items-center justify-between gap-6 rounded-xl bg-[#dfebdf] p-7 md:flex-row">
      <div>
        <h2 className="font-heading text-xl font-semibold text-green-950">
          Fresh finds. Great deals. In your inbox.
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Get fresh offers, new arrivals and a little everyday inspiration.
        </p>
      </div>
      <form className="flex w-full gap-2 md:w-auto" onSubmit={handleSubmit}>
        <input
          required
          type="email"
          aria-label="Newsletter email"
          placeholder="Enter your email address"
          className="min-h-11 w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 text-sm md:w-64"
        />
        <Button type="submit" variant="primary">
          Subscribe
        </Button>
      </form>
    </section>
  );
}
