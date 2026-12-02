import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export default function FreeDeliveryBanner() {
  const navigate = useNavigate();

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#e0ebd6] px-7 py-6">
      <div>
        <h2 className="text-2xl font-bold text-green-950">
          Your favorites. Delivered free.
        </h2>
        <p className="mt-2 text-sm text-green-900">
          Enjoy FREE delivery on every order over $30.
        </p>
      </div>
      <Button
        onClick={() => navigate(ROUTES.PRODUCTS)}
        className="bg-green-900 text-white"
      >
        Start exploring →
      </Button>
    </div>
  );
}
