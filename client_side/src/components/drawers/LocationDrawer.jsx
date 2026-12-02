import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { useUI } from '@/hooks/useUI';

export default function LocationDrawer() {
  const { location, setLocation, closeDrawer, showToast } = useUI();

  const handleSubmit = (e) => {
    e.preventDefault();
    closeDrawer();
    showToast('Delivery location updated');
  };

  return (
    <Modal title="Choose delivery location" titleId="drawer-title" onClose={closeDrawer}>
      <form onSubmit={handleSubmit}>
        <p className="mb-5 text-sm text-gray-600">
          Fresh groceries, delivered to your neighborhood.
        </p>
        <label className="text-sm">
          City or neighborhood
          <input
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="my-3 min-h-11 w-full rounded-lg border border-gray-300 px-3"
          />
        </label>
        <Button type="submit" className="bg-yellow-300">
          Use this location
        </Button>
      </form>
    </Modal>
  );
}
