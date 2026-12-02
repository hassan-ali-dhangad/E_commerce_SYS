import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-2xl rounded-xl bg-white p-10 text-center lg:p-14">
      <Icon name="basket" className="mx-auto mb-5 h-14 w-14 text-green-800" />
      <h1 className="font-heading text-3xl font-semibold text-green-950">
        Page not found
      </h1>
      <p className="my-4 text-sm leading-6 text-gray-600">
        The aisle you’re looking for isn’t here. Head back home or explore all products.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button
          className="bg-[#14532D] text-white"
          onClick={() => navigate(ROUTES.HOME)}
        >
          Go to home
        </Button>
        <Button
          className="bg-[#FFD814] text-green-950"
          onClick={() => navigate(ROUTES.PRODUCTS)}
        >
          Browse products
        </Button>
      </div>
    </section>
  );
}
